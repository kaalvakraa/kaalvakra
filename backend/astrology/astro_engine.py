"""
KaalVakra Astrology Engine
Pure Python implementation - no external AI calls.
Uses pyswisseph for all planetary/astronomical calculations.
All geocoding done via public APIs with fallback to a bundled city database.
"""

import math
import swisseph as swe
from datetime import datetime, timezone, timedelta
from typing import Optional
import json

# ──────────────────────────────────────────────
# CONSTANTS & LOOKUP TABLES
# ──────────────────────────────────────────────

PLANETS = {
    "Sun": swe.SUN,
    "Moon": swe.MOON,
    "Mars": swe.MARS,
    "Mercury": swe.MERCURY,
    "Jupiter": swe.JUPITER,
    "Venus": swe.VENUS,
    "Saturn": swe.SATURN,
    "Rahu": swe.MEAN_NODE,   # Ascending node
    "Uranus": swe.URANUS,
    "Neptune": swe.NEPTUNE,
    "Pluto": swe.PLUTO,
}
# Ketu = Rahu + 180°

SIGNS = [
    "Aries", "Taurus", "Gemini", "Cancer",
    "Leo", "Virgo", "Libra", "Scorpio",
    "Sagittarius", "Capricorn", "Aquarius", "Pisces"
]
SIGN_LORDS = {
    "Aries": "Mars", "Taurus": "Venus", "Gemini": "Mercury",
    "Cancer": "Moon", "Leo": "Sun", "Virgo": "Mercury",
    "Libra": "Venus", "Scorpio": "Mars", "Sagittarius": "Jupiter",
    "Capricorn": "Saturn", "Aquarius": "Saturn", "Pisces": "Jupiter"
}

NAKSHATRAS = [
    {"name": "Ashwini",     "lord": "Ketu",    "deity": "Ashwini Kumars", "symbol": "Horse Head",      "gana": "Deva",    "nadi": "Vata",  "element": "Earth", "nature": "Laghu"},
    {"name": "Bharani",     "lord": "Venus",   "deity": "Yama",           "symbol": "Yoni",             "gana": "Manushya","nadi": "Pitta", "element": "Earth", "nature": "Ugra"},
    {"name": "Krittika",    "lord": "Sun",     "deity": "Agni",           "symbol": "Razor/Flame",      "gana": "Rakshasa","nadi": "Kapha", "element": "Earth", "nature": "Mishra"},
    {"name": "Rohini",      "lord": "Moon",    "deity": "Brahma",         "symbol": "Cart/Chariot",     "gana": "Manushya","nadi": "Kapha", "element": "Earth", "nature": "Sthira"},
    {"name": "Mrigashira",  "lord": "Mars",    "deity": "Soma",           "symbol": "Deer Head",        "gana": "Deva",    "nadi": "Pitta", "element": "Earth", "nature": "Mridu"},
    {"name": "Ardra",       "lord": "Rahu",    "deity": "Rudra",          "symbol": "Teardrop/Diamond", "gana": "Manushya","nadi": "Vata",  "element": "Earth", "nature": "Tikshna"},
    {"name": "Punarvasu",   "lord": "Jupiter", "deity": "Aditi",          "symbol": "Quiver of Arrows", "gana": "Deva",    "nadi": "Vata",  "element": "Air",   "nature": "Chara"},
    {"name": "Pushya",      "lord": "Saturn",  "deity": "Brihaspati",     "symbol": "Flower/Circle",    "gana": "Deva",    "nadi": "Pitta", "element": "Water", "nature": "Laghu"},
    {"name": "Ashlesha",    "lord": "Mercury", "deity": "Naga",           "symbol": "Coiled Serpent",   "gana": "Rakshasa","nadi": "Kapha", "element": "Water", "nature": "Tikshna"},
    {"name": "Magha",       "lord": "Ketu",    "deity": "Pitras",         "symbol": "Throne/Palanquin", "gana": "Rakshasa","nadi": "Kapha", "element": "Water", "nature": "Ugra"},
    {"name": "Purva Phalguni","lord":"Venus",  "deity": "Bhaga",          "symbol": "Front Legs of Bed","gana": "Manushya","nadi": "Pitta", "element": "Water", "nature": "Ugra"},
    {"name": "Uttara Phalguni","lord":"Sun",   "deity": "Aryaman",        "symbol": "Back Legs of Bed", "gana": "Manushya","nadi": "Vata",  "element": "Water", "nature": "Sthira"},
    {"name": "Hasta",       "lord": "Moon",    "deity": "Savitar",        "symbol": "Hand/Fist",        "gana": "Deva",    "nadi": "Vata",  "element": "Fire",  "nature": "Laghu"},
    {"name": "Chitra",      "lord": "Mars",    "deity": "Vishwakarma",    "symbol": "Bright Pearl/Gem", "gana": "Rakshasa","nadi": "Pitta", "element": "Fire",  "nature": "Mridu"},
    {"name": "Swati",       "lord": "Rahu",    "deity": "Vayu",           "symbol": "Coral/Sword",      "gana": "Deva",    "nadi": "Kapha", "element": "Fire",  "nature": "Chara"},
    {"name": "Vishakha",    "lord": "Jupiter", "deity": "Indra-Agni",     "symbol": "Triumphal Arch",   "gana": "Rakshasa","nadi": "Kapha", "element": "Fire",  "nature": "Mishra"},
    {"name": "Anuradha",    "lord": "Saturn",  "deity": "Mitra",          "symbol": "Lotus/Umbrella",   "gana": "Deva",    "nadi": "Pitta", "element": "Fire",  "nature": "Mridu"},
    {"name": "Jyeshtha",    "lord": "Mercury", "deity": "Indra",          "symbol": "Umbrella/Earring", "gana": "Rakshasa","nadi": "Vata",  "element": "Air",   "nature": "Tikshna"},
    {"name": "Mula",        "lord": "Ketu",    "deity": "Nirriti",        "symbol": "Bundle of Roots",  "gana": "Rakshasa","nadi": "Vata",  "element": "Air",   "nature": "Tikshna"},
    {"name": "Purva Ashadha","lord":"Venus",   "deity": "Apas",           "symbol": "Elephant Tusk",    "gana": "Manushya","nadi": "Pitta", "element": "Air",   "nature": "Ugra"},
    {"name": "Uttara Ashadha","lord":"Sun",    "deity": "Vishvadevas",    "symbol": "Elephant Tusk",    "gana": "Manushya","nadi": "Kapha", "element": "Air",   "nature": "Dhruva"},
    {"name": "Shravana",    "lord": "Moon",    "deity": "Vishnu",         "symbol": "Ear/Three Footprints","gana":"Deva", "nadi": "Kapha", "element": "Air",   "nature": "Chara"},
    {"name": "Dhanishtha",  "lord": "Mars",    "deity": "Eight Vasus",    "symbol": "Drum/Flute",       "gana": "Rakshasa","nadi": "Pitta", "element": "Ether", "nature": "Chara"},
    {"name": "Shatabhisha", "lord": "Rahu",    "deity": "Varuna",         "symbol": "Empty Circle",     "gana": "Rakshasa","nadi": "Vata",  "element": "Ether", "nature": "Chara"},
    {"name": "Purva Bhadrapada","lord":"Jupiter","deity":"Aja Ekapada",   "symbol": "Swords/Front Legs","gana": "Manushya","nadi": "Vata",  "element": "Ether", "nature": "Ugra"},
    {"name": "Uttara Bhadrapada","lord":"Saturn","deity":"Ahir Budhnya",  "symbol": "Twins/Back Legs",  "gana": "Manushya","nadi": "Pitta", "element": "Ether", "nature": "Dhruva"},
    {"name": "Revati",      "lord": "Mercury", "deity": "Pushan",         "symbol": "Fish/Drum",        "gana": "Deva",    "nadi": "Kapha", "element": "Ether", "nature": "Mridu"},
]

VIMSHOTTARI_SEQUENCE = [
    ("Ketu", 7), ("Venus", 20), ("Sun", 6), ("Moon", 10), ("Mars", 7),
    ("Rahu", 18), ("Jupiter", 16), ("Saturn", 19), ("Mercury", 17)
]
VIMSHOTTARI_TOTAL = 120  # years

# Exaltation degrees (sign_index * 30 + degree)
EXALTATION = {
    "Sun": 10,      # 10° Aries
    "Moon": 33,     # 3° Taurus
    "Mars": 298,    # 28° Capricorn
    "Mercury": 165, # 15° Virgo
    "Jupiter": 95,  # 5° Cancer
    "Venus": 357,   # 27° Pisces
    "Saturn": 200,  # 20° Libra
    "Rahu": 60,     # 0° Gemini (varies by tradition)
    "Ketu": 240,    # 0° Sagittarius
}
DEBILITATION = {p: (v + 180) % 360 for p, v in EXALTATION.items()}

MOOLATRIKONA = {
    "Sun": (120, 140),      # 0°-20° Leo
    "Moon": (33, 63),       # 3°-33° Taurus
    "Mars": (0, 12),        # 0°-12° Aries
    "Mercury": (150, 165),  # 15°-20° Virgo (varies)
    "Jupiter": (240, 270),  # 0°-10° Sagittarius
    "Venus": (180, 210),    # 0°-15° Libra
    "Saturn": (300, 320),   # 0°-20° Aquarius
}
OWN_SIGNS = {
    "Sun": [120], "Moon": [90], "Mars": [0, 210],
    "Mercury": [60, 150], "Jupiter": [240, 330],
    "Venus": [30, 180], "Saturn": [270, 300]
}

DIGBALA = {
    "Sun": 270, "Mars": 270, "Saturn": 180,
    "Moon": 90, "Venus": 90, "Jupiter": 0, "Mercury": 0
}

# KP Sub-lord table (simplified, full 249-division table)
# Each nakshatra (13°20') is divided into 9 sub-lords per Vimshottari ratios
def build_kp_sublord_table():
    table = []
    lords_order = [p for p, _ in VIMSHOTTARI_SEQUENCE]
    total_years = sum(y for _, y in VIMSHOTTARI_SEQUENCE)
    nak_span = 13.333333  # degrees per nakshatra
    
    for nak_idx, nak in enumerate(NAKSHATRAS):
        star_lord = nak["lord"]
        # Find starting sub-lord (same as nakshatra lord)
        sl_start = lords_order.index(star_lord)
        
        nak_start = nak_idx * nak_span
        sub_start = nak_start
        
        for i in range(9):
            sl_idx = (sl_start + i) % 9
            sl_name, sl_years = VIMSHOTTARI_SEQUENCE[sl_idx]
            sub_span = nak_span * sl_years / total_years
            sub_end = sub_start + sub_span
            
            # Sub-sub lords
            ssl_start_idx = sl_idx
            sub_sub_start = sub_start
            sub_sub_entries = []
            for j in range(9):
                ssl_idx = (ssl_start_idx + j) % 9
                ssl_name, ssl_years = VIMSHOTTARI_SEQUENCE[ssl_idx]
                ssl_span = sub_span * ssl_years / total_years
                ssl_end = sub_sub_start + ssl_span
                sub_sub_entries.append({
                    "from": round(sub_sub_start, 6),
                    "to": round(ssl_end, 6),
                    "sub_sub_lord": ssl_name
                })
                sub_sub_start = ssl_end
                if sub_sub_start >= sub_end:
                    break
            
            table.append({
                "from": round(sub_start, 6),
                "to": round(sub_end, 6),
                "nakshatra": nak["name"],
                "star_lord": star_lord,
                "sub_lord": sl_name,
                "sub_sub_lords": sub_sub_entries
            })
            sub_start = sub_end
    return table

KP_TABLE = build_kp_sublord_table()


# ──────────────────────────────────────────────
# AYANAMSA
# ──────────────────────────────────────────────

AYANAMSA_MAP = {
    "lahiri":       swe.SIDM_LAHIRI,
    "raman":        swe.SIDM_RAMAN,
    "krishnamurti": swe.SIDM_KRISHNAMURTI,
    "yukteswar":    swe.SIDM_YUKTESHWAR,
    "fagan_bradley":swe.SIDM_FAGAN_BRADLEY,
}

def set_ayanamsa(mode: str, custom_value: float = 0.0):
    mode = mode.lower()
    if mode == "custom":
        swe.set_sid_mode(swe.SIDM_USER, custom_value, 0)
    else:
        swe.set_sid_mode(AYANAMSA_MAP.get(mode, swe.SIDM_LAHIRI))


# ──────────────────────────────────────────────
# JULIAN DAY
# ──────────────────────────────────────────────

def to_julian_day(year: int, month: int, day: int,
                  hour: float, minute: float, second: float,
                  tz_offset: float) -> float:
    """Convert local birth time to Julian Day (UT)."""
    ut_hour = hour - tz_offset + minute / 60.0 + second / 3600.0
    # Handle day rollover
    day_offset = 0
    while ut_hour < 0:
        ut_hour += 24
        day_offset -= 1
    while ut_hour >= 24:
        ut_hour -= 24
        day_offset += 1
    
    # Adjust date if needed
    from datetime import date, timedelta as td
    dt = date(year, month, day) + td(days=day_offset)
    jd = swe.julday(dt.year, dt.month, dt.day, ut_hour, swe.GREG_CAL)
    return jd


# ──────────────────────────────────────────────
# HOUSE CUSPS (Placidus / Equal for sidereal)
# ──────────────────────────────────────────────

def calculate_houses(jd: float, lat: float, lon: float, house_system: str = "P") -> dict:
    """
    Calculate house cusps.
    Returns dict with cusps list (1-12) and ascmc (asc, mc, etc.)
    """
    cusps, ascmc = swe.houses(jd, lat, lon, house_system.encode())
    return {
        "cusps": list(cusps),       # 1-indexed, cusps[0]=H1
        "asc": ascmc[0],
        "mc": ascmc[1],
        "armc": ascmc[2],
        "vertex": ascmc[3],
        "equatorial_asc": ascmc[4],
        "co_asc_koch": ascmc[5],
        "co_asc_munkasey": ascmc[6],
        "polar_asc": ascmc[7],
    }


def get_house_number(longitude: float, cusps: list) -> int:
    """Determine which house a planet is in given house cusps."""
    lon = longitude % 360
    for i in range(12):
        next_i = (i + 1) % 12
        c1 = cusps[i] % 360
        c2 = cusps[next_i] % 360
        if c1 <= c2:
            if c1 <= lon < c2:
                return i + 1
        else:  # wraps around 0°
            if lon >= c1 or lon < c2:
                return i + 1
    return 1


# ──────────────────────────────────────────────
# NAKSHATRA
# ──────────────────────────────────────────────

def get_nakshatra(sidereal_lon: float) -> dict:
    lon = sidereal_lon % 360
    nak_idx = int(lon / (360 / 27))
    nak_idx = min(nak_idx, 26)
    nak_degree = lon - nak_idx * (360 / 27)
    pada = int(nak_degree / (360 / 108)) + 1
    pada = min(pada, 4)
    nak = NAKSHATRAS[nak_idx].copy()
    nak["index"] = nak_idx
    nak["pada"] = pada
    nak["degree_in_nakshatra"] = round(nak_degree, 4)
    return nak


# ──────────────────────────────────────────────
# PLANET STATUS
# ──────────────────────────────────────────────

def get_planet_status(name: str, tropical_lon: float, sidereal_lon: float) -> dict:
    sid = sidereal_lon % 360
    sign_idx = int(sid / 30)
    sign = SIGNS[sign_idx]
    sign_lord = SIGN_LORDS[sign]
    degree_in_sign = sid % 30

    # Exaltation/Debilitation
    exalt_deg = EXALTATION.get(name)
    debil_deg = DEBILITATION.get(name)
    is_exalted = exalt_deg is not None and abs(sid - exalt_deg) < 3
    is_debilitated = debil_deg is not None and abs(sid - debil_deg) < 3

    # Moolatrikona
    mt = MOOLATRIKONA.get(name, (0, 0))
    is_moolatrikona = mt[0] <= sid <= mt[1]

    # Own sign
    own = OWN_SIGNS.get(name, [])
    is_own_sign = sign_idx * 30 in own

    return {
        "sign": sign,
        "sign_lord": sign_lord,
        "degree_in_sign": round(degree_in_sign, 4),
        "is_exalted": is_exalted,
        "is_debilitated": is_debilitated,
        "is_moolatrikona": is_moolatrikona,
        "is_own_sign": is_own_sign,
    }


def check_combustion(planet_name: str, planet_lon: float, sun_lon: float) -> bool:
    """Check if planet is combust (too close to Sun)."""
    COMBUSTION_ORB = {
        "Moon": 12, "Mars": 17, "Mercury": 14,
        "Jupiter": 11, "Venus": 10, "Saturn": 15
    }
    orb = COMBUSTION_ORB.get(planet_name, 0)
    if orb == 0:
        return False
    diff = abs(planet_lon - sun_lon) % 360
    if diff > 180:
        diff = 360 - diff
    return diff < orb


def get_digbala(planet_name: str, house: int) -> float:
    """Calculate Dig Bala (directional strength) 0-60."""
    best_house = {
        "Sun": 10, "Mars": 10, "Saturn": 7,
        "Moon": 4, "Venus": 4, "Jupiter": 1, "Mercury": 1
    }.get(planet_name, 0)
    if best_house == 0:
        return 0.0
    # Distance from best house
    dist = abs(house - best_house)
    if dist > 6:
        dist = 12 - dist
    return round(60 * (1 - dist / 6), 2)


# ──────────────────────────────────────────────
# CALCULATE ALL PLANETS
# ──────────────────────────────────────────────

def calculate_planets(jd: float, cusps: list, include_outer: bool = True) -> dict:
    swe.set_ephe_path("")  # use built-in ephemeris
    results = {}
    sun_lon = None

    planet_list = list(PLANETS.items())

    for pname, pid in planet_list:
        if pname in ("Uranus", "Neptune", "Pluto") and not include_outer:
            continue
        try:
            flags = swe.FLG_SWIEPH | swe.FLG_SIDEREAL | swe.FLG_SPEED
            xx, ret = swe.calc_ut(jd, pid, flags)
            sid_lon = xx[0] % 360
            lat_val = xx[1]
            dist = xx[2]
            speed = xx[3]  # lon speed deg/day
            is_retro = speed < 0

            # Tropical for combustion check
            flags_trop = swe.FLG_SWIEPH | swe.FLG_SPEED
            xx_t, _ = swe.calc_ut(jd, pid, flags_trop)
            trop_lon = xx_t[0] % 360

            if pname == "Sun":
                sun_lon = trop_lon

            nak = get_nakshatra(sid_lon)
            status = get_planet_status(pname, trop_lon, sid_lon)
            house = get_house_number(sid_lon, cusps)

            deg = int(sid_lon % 30)
            mins = int((sid_lon % 30 - deg) * 60)
            secs = int(((sid_lon % 30 - deg) * 60 - mins) * 60)
            sign_idx = int(sid_lon / 30)

            results[pname] = {
                "longitude": round(sid_lon, 6),
                "tropical_longitude": round(trop_lon, 6),
                "latitude": round(lat_val, 6),
                "distance": round(dist, 6),
                "speed": round(speed, 6),
                "sign": status["sign"],
                "sign_index": sign_idx,
                "sign_lord": status["sign_lord"],
                "house": house,
                "degree": deg,
                "minute": mins,
                "second": secs,
                "full_degree": round(sid_lon % 30, 4),
                "nakshatra": nak["name"],
                "nakshatra_lord": nak["lord"],
                "nakshatra_pada": nak["pada"],
                "nakshatra_deity": nak["deity"],
                "nakshatra_symbol": nak["symbol"],
                "is_retrograde": is_retro,
                "is_combust": False,  # filled below
                "is_exalted": status["is_exalted"],
                "is_debilitated": status["is_debilitated"],
                "is_moolatrikona": status["is_moolatrikona"],
                "is_own_sign": status["is_own_sign"],
                "digbala": get_digbala(pname, house),
            }
        except Exception as e:
            results[pname] = {"error": str(e)}

    # Add Ketu (180° from Rahu)
    if "Rahu" in results and "error" not in results["Rahu"]:
        rahu = results["Rahu"]
        ketu_lon = (rahu["longitude"] + 180) % 360
        ketu_trop = (rahu["tropical_longitude"] + 180) % 360
        nak = get_nakshatra(ketu_lon)
        status = get_planet_status("Ketu", ketu_trop, ketu_lon)
        house = get_house_number(ketu_lon, cusps)
        deg = int(ketu_lon % 30)
        mins = int((ketu_lon % 30 - deg) * 60)
        secs = int(((ketu_lon % 30 - deg) * 60 - mins) * 60)
        results["Ketu"] = {
            "longitude": round(ketu_lon, 6),
            "tropical_longitude": round(ketu_trop, 6),
            "latitude": rahu["latitude"],
            "distance": rahu["distance"],
            "speed": -rahu["speed"],
            "sign": status["sign"],
            "sign_index": int(ketu_lon / 30),
            "sign_lord": status["sign_lord"],
            "house": house,
            "degree": deg,
            "minute": mins,
            "second": secs,
            "full_degree": round(ketu_lon % 30, 4),
            "nakshatra": nak["name"],
            "nakshatra_lord": nak["lord"],
            "nakshatra_pada": nak["pada"],
            "nakshatra_deity": nak["deity"],
            "nakshatra_symbol": nak["symbol"],
            "is_retrograde": True,  # Rahu/Ketu always retrograde
            "is_combust": False,
            "is_exalted": status["is_exalted"],
            "is_debilitated": status["is_debilitated"],
            "is_moolatrikona": status["is_moolatrikona"],
            "is_own_sign": status["is_own_sign"],
            "digbala": 0,
        }

    # Combustion pass
    if sun_lon is not None:
        for pname, pdata in results.items():
            if "error" not in pdata and pname not in ("Sun", "Rahu", "Ketu"):
                pdata["is_combust"] = check_combustion(pname, pdata["tropical_longitude"], sun_lon)

    return results


# ──────────────────────────────────────────────
# SHADBALA (simplified)
# ──────────────────────────────────────────────

def calculate_shadbala(planets: dict) -> dict:
    """
    Simplified Shadbala calculation.
    Returns total strength for each planet (0–100 scale).
    """
    shadbala = {}
    for pname, p in planets.items():
        if "error" in p:
            continue
        score = 0
        # Positional strength
        if p.get("is_exalted"):    score += 30
        elif p.get("is_own_sign"): score += 20
        elif p.get("is_moolatrikona"): score += 25
        elif p.get("is_debilitated"): score -= 20
        # Directional strength (digbala)
        score += p.get("digbala", 0) * 0.4
        # Temporal (day/night) - simplified
        score += 10
        # Motion strength
        if not p.get("is_retrograde"): score += 10
        # Natural strength
        natural = {"Sun": 60, "Moon": 51.4, "Venus": 45.7, "Jupiter": 34.3,
                   "Mercury": 25.7, "Mars": 17.1, "Saturn": 8.6, "Rahu": 5, "Ketu": 5}
        score += natural.get(pname, 15) * 0.2
        # House strength
        favorable_houses = [1, 4, 5, 7, 9, 10, 11]
        if p.get("house") in favorable_houses:
            score += 10
        shadbala[pname] = round(min(100, max(0, score)), 2)
    return shadbala


# ──────────────────────────────────────────────
# DIVISIONAL CHARTS (Vargas)
# ──────────────────────────────────────────────

def get_varga_sign(tropical_lon: float, division: int) -> dict:
    """
    Calculate varga (divisional) sign for a given division number.
    Returns sign index and lord.
    """
    lon = tropical_lon % 360
    sign_idx = int(lon / 30)
    deg_in_sign = lon % 30
    
    if division == 1:  # D1 Rasi
        varga_sign = sign_idx
    elif division == 2:  # D2 Hora
        if sign_idx % 2 == 0:  # Odd signs (Aries, Gemini...)
            varga_sign = 4 if deg_in_sign < 15 else 3
        else:
            varga_sign = 3 if deg_in_sign < 15 else 4
    elif division == 3:  # D3 Drekkana
        third = int(deg_in_sign / 10)
        varga_sign = (sign_idx + third * 4) % 12
    elif division == 4:  # D4 Chaturthamsha
        quarter = int(deg_in_sign / 7.5)
        varga_sign = (sign_idx + quarter * 3) % 12
    elif division == 7:  # D7 Saptamsha
        seventh = int(deg_in_sign / (30/7))
        if sign_idx % 2 == 0:
            varga_sign = (sign_idx + seventh) % 12
        else:
            varga_sign = (sign_idx + 6 + seventh) % 12
    elif division == 9:  # D9 Navamsa
        nak_num = int((tropical_lon % 360) / (360/108))
        varga_sign = nak_num % 12
    elif division == 10:  # D10 Dasamsa
        tenth = int(deg_in_sign / 3)
        if sign_idx % 2 == 0:
            varga_sign = (sign_idx + tenth) % 12
        else:
            varga_sign = (sign_idx + 9 + tenth) % 12
    elif division == 12:  # D12 Dwadasamsa
        twelfth = int(deg_in_sign / 2.5)
        varga_sign = (sign_idx + twelfth) % 12
    elif division == 16:  # D16 Shodasamsa
        sixteenth = int(deg_in_sign / 1.875)
        if sign_idx % 4 in [0, 1]:
            varga_sign = (sign_idx + sixteenth) % 12
        else:
            varga_sign = (sign_idx + 4 + sixteenth) % 12
    elif division == 20:  # D20 Vimsamsa
        twentieth = int(deg_in_sign / 1.5)
        if sign_idx % 4 == 0:
            varga_sign = (0 + twentieth) % 12
        elif sign_idx % 4 == 1:
            varga_sign = (4 + twentieth) % 12
        elif sign_idx % 4 == 2:
            varga_sign = (8 + twentieth) % 12
        else:
            varga_sign = (0 + twentieth) % 12
    elif division == 24:  # D24 Chaturvimshamsa
        twentyfourth = int(deg_in_sign / 1.25)
        if sign_idx % 2 == 0:
            varga_sign = (3 + twentyfourth) % 12
        else:
            varga_sign = (9 + twentyfourth) % 12
    elif division == 27:  # D27 Nakshatramsa
        twentyseventh = int(deg_in_sign / (30/27))
        if sign_idx % 4 == 0:
            varga_sign = (0 + twentyseventh) % 12
        elif sign_idx % 4 == 1:
            varga_sign = (3 + twentyseventh) % 12
        elif sign_idx % 4 == 2:
            varga_sign = (6 + twentyseventh) % 12
        else:
            varga_sign = (9 + twentyseventh) % 12
    elif division == 30:  # D30 Trimsamsa
        if sign_idx % 2 == 0:  # Odd signs
            if deg_in_sign < 5: varga_sign = 0   # Aries (Mars)
            elif deg_in_sign < 12: varga_sign = 10  # Aquarius (Saturn)
            elif deg_in_sign < 20: varga_sign = 8   # Sagittarius (Jupiter)
            elif deg_in_sign < 25: varga_sign = 1   # Taurus (Venus)
            else: varga_sign = 2                     # Gemini (Mercury)
        else:  # Even signs
            if deg_in_sign < 5: varga_sign = 6   # Libra (Venus)
            elif deg_in_sign < 12: varga_sign = 2  # Gemini (Mercury)
            elif deg_in_sign < 20: varga_sign = 3  # Cancer (Moon)
            elif deg_in_sign < 25: varga_sign = 10  # Aquarius (Saturn)
            else: varga_sign = 4                    # Leo (Sun)
    elif division == 40:  # D40 Khavedamsa
        fortieth = int(deg_in_sign / 0.75)
        if sign_idx % 2 == 0:
            varga_sign = (0 + fortieth) % 12
        else:
            varga_sign = (6 + fortieth) % 12
    elif division == 45:  # D45 Akshavedamsa
        fortyfifth = int(deg_in_sign / (30/45))
        if sign_idx % 3 == 0:
            varga_sign = (0 + fortyfifth) % 12
        elif sign_idx % 3 == 1:
            varga_sign = (4 + fortyfifth) % 12
        else:
            varga_sign = (8 + fortyfifth) % 12
    elif division == 60:  # D60 Shastiamsa
        sixtieth = int(deg_in_sign / 0.5)
        varga_sign = sixtieth % 12
    else:
        varga_sign = sign_idx

    varga_sign = varga_sign % 12
    return {
        "sign_index": varga_sign,
        "sign": SIGNS[varga_sign],
        "sign_lord": SIGN_LORDS[SIGNS[varga_sign]]
    }


VARGA_DEFINITIONS = {
    "D1": (1, "Rasi", "Body, overall life"),
    "D2": (2, "Hora", "Wealth, finances"),
    "D3": (3, "Drekkana", "Siblings, courage"),
    "D4": (4, "Chaturthamsha", "Property, home"),
    "D7": (7, "Saptamsha", "Children, progeny"),
    "D9": (9, "Navamsa", "Marriage, dharma, soul"),
    "D10": (10, "Dasamsa", "Career, profession"),
    "D12": (12, "Dwadasamsa", "Parents, ancestry"),
    "D16": (16, "Shodasamsa", "Vehicles, comforts"),
    "D20": (20, "Vimsamsa", "Spiritual progress"),
    "D24": (24, "Chaturvimshamsa", "Education, learning"),
    "D27": (27, "Nakshatramsa", "Strengths, vitality"),
    "D30": (30, "Trimsamsa", "Evils, misfortunes"),
    "D40": (40, "Khavedamsa", "Maternal legacy"),
    "D45": (45, "Akshavedamsa", "Paternal legacy"),
    "D60": (60, "Shastiamsa", "Past life karma"),
}


def calculate_shodashavarga(planets: dict) -> dict:
    """Generate all 16 divisional charts."""
    charts = {}
    for varga_code, (div, name, meaning) in VARGA_DEFINITIONS.items():
        chart = {
            "division": div,
            "name": name,
            "meaning": meaning,
            "planets": {}
        }
        for pname, pdata in planets.items():
            if "error" in pdata:
                continue
            # Use tropical longitude for varga calcs
            trop_lon = pdata.get("tropical_longitude", pdata.get("longitude", 0))
            varga = get_varga_sign(trop_lon, div)
            chart["planets"][pname] = {
                "sign": varga["sign"],
                "sign_index": varga["sign_index"],
                "sign_lord": varga["sign_lord"],
            }
        charts[varga_code] = chart
    return charts


# ──────────────────────────────────────────────
# ASHTAKAVARGA
# ──────────────────────────────────────────────

# Standard Ashtakavarga benefic points from each planet
# Format: {planet: [points contributed to each house from Aries (0-indexed)]}
# This is a simplified table; full table has 8 planets contributing to 7
ASHTAK_BENEFIC_POSITIONS = {
    "Sun": {
        "Sun":     [1,2,4,7,8,9,10,11],
        "Moon":    [3,6,10,11],
        "Mars":    [1,2,4,7,8,9,10,11],
        "Mercury": [3,5,6,9,10,11,12],
        "Jupiter": [5,6,9,11],
        "Venus":   [6,7,12],
        "Saturn":  [1,2,4,7,8,9,10,11],
        "Lagna":   [3,4,6,10,11,12],
    },
    "Moon": {
        "Sun":     [3,6,7,8,10,11],
        "Moon":    [1,3,6,7,10,11],
        "Mars":    [2,3,5,6,9,10,11],
        "Mercury": [1,3,4,5,7,8,10,11],
        "Jupiter": [1,4,7,8,10,11,12],
        "Venus":   [3,4,5,7,9,10,11],
        "Saturn":  [3,5,6,11],
        "Lagna":   [3,6,10,11],
    },
    "Mars": {
        "Sun":     [3,5,6,10,11],
        "Moon":    [3,6,11],
        "Mars":    [1,2,4,7,8,10,11],
        "Mercury": [3,5,6,11],
        "Jupiter": [6,10,11,12],
        "Venus":   [6,8,11,12],
        "Saturn":  [1,4,7,8,9,10,11],
        "Lagna":   [1,2,4,7,8,9,10,11],
    },
    "Mercury": {
        "Sun":     [5,6,9,11,12],
        "Moon":    [2,4,6,8,10,11],
        "Mars":    [1,2,4,7,8,9,10,11],
        "Mercury": [1,3,5,6,9,10,11,12],
        "Jupiter": [6,8,11,12],
        "Venus":   [1,2,3,4,5,8,9,11],
        "Saturn":  [1,2,4,7,8,9,10,11],
        "Lagna":   [1,2,4,6,8,10,11],
    },
    "Jupiter": {
        "Sun":     [1,2,3,4,7,8,9,10,11],
        "Moon":    [2,5,7,9,11],
        "Mars":    [1,2,4,7,8,9,10,11],
        "Mercury": [1,2,4,5,6,9,10,11],
        "Jupiter": [1,2,3,4,7,8,10,11],
        "Venus":   [2,5,6,9,10,11],
        "Saturn":  [3,5,6,12],
        "Lagna":   [1,2,4,5,6,7,9,10,11],
    },
    "Venus": {
        "Sun":     [8,11,12],
        "Moon":    [1,2,3,4,5,8,9,11,12],
        "Mars":    [3,4,6,9,11,12],
        "Mercury": [3,5,6,9,11],
        "Jupiter": [5,8,9,10,11],
        "Venus":   [1,2,3,4,5,8,9,10,11],
        "Saturn":  [3,4,5,8,9,10,11],
        "Lagna":   [1,2,3,4,5,8,9,11],
    },
    "Saturn": {
        "Sun":     [1,2,4,7,8,10,11],
        "Moon":    [3,6,11],
        "Mars":    [3,5,6,10,11,12],
        "Mercury": [6,8,9,10,11,12],
        "Jupiter": [5,6,11,12],
        "Venus":   [6,11,12],
        "Saturn":  [3,5,6,11],
        "Lagna":   [1,3,4,6,10,11],
    },
}


def calculate_ashtakavarga(planets: dict, cusps: list) -> dict:
    """Calculate Bhinna (individual) and Sarva (total) Ashtakavarga."""
    # Get sign index for each planet and lagna
    lagna_sign = int(cusps[0] / 30) % 12  # ascendant sign

    planet_signs = {}
    for pname in ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"]:
        if pname in planets and "error" not in planets[pname]:
            planet_signs[pname] = planets[pname]["sign_index"] % 12
    planet_signs["Lagna"] = lagna_sign

    bhinna = {}
    sarva = [0] * 12

    for planet in ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"]:
        if planet not in planet_signs:
            continue
        benefic_table = ASHTAK_BENEFIC_POSITIONS.get(planet, {})
        scores = [0] * 12
        
        for source_planet, positions in benefic_table.items():
            source_sign = planet_signs.get(source_planet)
            if source_sign is None:
                continue
            for pos in positions:
                target_sign = (source_sign + pos - 1) % 12
                scores[target_sign] += 1
        
        bhinna[planet] = {
            "scores": scores,
            "total": sum(scores),
            "benefic_count": sum(1 for s in scores if s >= 4),
        }
        for i in range(12):
            sarva[i] += scores[i]

    # Identify zones
    sarva_total = sum(sarva)
    avg = sarva_total / 12

    return {
        "bhinna": bhinna,
        "sarva": {
            "scores": sarva,
            "total": sarva_total,
            "average": round(avg, 2),
            "benefic_zones": [SIGNS[i] for i, s in enumerate(sarva) if s >= avg * 1.2],
            "weak_zones": [SIGNS[i] for i, s in enumerate(sarva) if s < avg * 0.8],
            "wealth_zone": SIGNS[sarva.index(max(sarva))],
            "career_zone": SIGNS[sarva[9]],  # 10th house
        }
    }


# ──────────────────────────────────────────────
# KP ASTROLOGY
# ──────────────────────────────────────────────

def get_kp_details(longitude: float) -> dict:
    """Get KP star lord, sub lord, sub-sub lord for a longitude."""
    lon = longitude % 360
    for entry in KP_TABLE:
        if entry["from"] <= lon < entry["to"]:
            # Find sub-sub lord
            ssl = entry["sub_sub_lords"][0]["sub_sub_lord"] if entry["sub_sub_lords"] else "unknown"
            for ssle in entry["sub_sub_lords"]:
                if ssle["from"] <= lon < ssle["to"]:
                    ssl = ssle["sub_sub_lord"]
                    break
            return {
                "star_lord": entry["star_lord"],
                "sub_lord": entry["sub_lord"],
                "sub_sub_lord": ssl,
                "nakshatra": entry["nakshatra"],
            }
    return {"star_lord": "unknown", "sub_lord": "unknown", "sub_sub_lord": "unknown"}


def calculate_kp_astrology(cusps: list, planets: dict) -> dict:
    """Calculate KP system for all 12 house cusps and planets."""
    house_kp = {}
    for i, cusp in enumerate(cusps, 1):
        kp = get_kp_details(cusp)
        house_lord = SIGN_LORDS[SIGNS[int(cusp / 30) % 12]]
        house_kp[f"H{i}"] = {
            "cusp_longitude": round(cusp, 4),
            "sign": SIGNS[int(cusp / 30) % 12],
            "house_lord": house_lord,
            "star_lord": kp["star_lord"],
            "sub_lord": kp["sub_lord"],
            "sub_sub_lord": kp["sub_sub_lord"],
            "nakshatra": kp["nakshatra"],
        }
    
    # KP Significators for each planet
    significators = {}
    for pname, pdata in planets.items():
        if "error" in pdata:
            continue
        lon = pdata.get("longitude", 0)
        kp = get_kp_details(lon)
        # Houses signified: house occupied, houses owned by star lord, sub lord
        house_occupied = pdata.get("house", 1)
        significators[pname] = {
            "longitude": lon,
            "star_lord": kp["star_lord"],
            "sub_lord": kp["sub_lord"],
            "sub_sub_lord": kp["sub_sub_lord"],
            "house_occupied": house_occupied,
        }

    # Ruling planets (KP): planets of asc, moon, current star/sub lords
    ruling_planets = list(set([
        house_kp["H1"]["star_lord"],
        house_kp["H1"]["sub_lord"],
        SIGNS[int(cusps[0] / 30) % 12],  # asc sign lord
    ]))

    return {
        "house_cusps": house_kp,
        "significators": significators,
        "ruling_planets": [r for r in ruling_planets if r in SIGN_LORDS.values()],
    }


# ──────────────────────────────────────────────
# JAIMINI ASTROLOGY
# ──────────────────────────────────────────────

JAIMINI_KARAKA_NAMES = ["Atmakaraka", "Amatyakaraka", "Bhratrukaraka",
                         "Matrukaraka", "Putrakaraka", "Gnatikaraka", "Darakaraka"]


def calculate_jaimini(planets: dict) -> dict:
    """Calculate Jaimini Karakas and Chara Dasha basics."""
    # Karakas are based on degree within sign (descending order)
    relevant = {}
    for pname in ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"]:
        if pname in planets and "error" not in planets[pname]:
            relevant[pname] = planets[pname]["full_degree"]
    
    # Sort by degree descending
    sorted_planets = sorted(relevant.items(), key=lambda x: x[1], reverse=True)
    
    karakas = {}
    for i, (pname, deg) in enumerate(sorted_planets):
        if i < len(JAIMINI_KARAKA_NAMES):
            karakas[JAIMINI_KARAKA_NAMES[i]] = {
                "planet": pname,
                "degree": round(deg, 4),
                "sign": planets[pname]["sign"],
            }

    atmakaraka_planet = karakas.get("Atmakaraka", {}).get("planet", "Sun")
    atmakaraka_sign = karakas.get("Atmakaraka", {}).get("sign", "Aries")

    # Karakamsha (Atmakaraka's Navamsa sign)
    if atmakaraka_planet in planets and "error" not in planets[atmakaraka_planet]:
        atma_trop = planets[atmakaraka_planet].get("tropical_longitude", 0)
        karakamsha = get_varga_sign(atma_trop, 9)
    else:
        karakamsha = {"sign": "Aries", "sign_index": 0, "sign_lord": "Mars"}

    # Jaimini aspects: all cardinal signs aspect cardinal signs (except adjacent)
    JAIMINI_ASPECT_MAP = {
        "Aries": ["Cancer", "Libra", "Capricorn"],
        "Taurus": ["Leo", "Scorpio", "Aquarius"],
        "Gemini": ["Virgo", "Sagittarius", "Pisces"],
        "Cancer": ["Aries", "Libra", "Capricorn"],
        "Leo": ["Taurus", "Scorpio", "Aquarius"],
        "Virgo": ["Gemini", "Sagittarius", "Pisces"],
        "Libra": ["Aries", "Cancer", "Capricorn"],
        "Scorpio": ["Taurus", "Leo", "Aquarius"],
        "Sagittarius": ["Gemini", "Virgo", "Pisces"],
        "Capricorn": ["Aries", "Cancer", "Libra"],
        "Aquarius": ["Taurus", "Leo", "Scorpio"],
        "Pisces": ["Gemini", "Virgo", "Sagittarius"],
    }

    # Chara Dasha (simplified - sign-based, starting from lagna sign)
    # Duration = years based on planets in sign + special rules
    chara_dasha = []
    for i, sign in enumerate(SIGNS):
        # Count planets in this sign
        planets_in_sign = [p for p, d in planets.items()
                          if "error" not in d and d.get("sign") == sign]
        # Duration rule: if sign has planets use 12 - count else use count
        # Simplified: Odd signs go forward from Aries, even go backward
        duration = len(planets_in_sign) if planets_in_sign else 9
        duration = max(1, min(12, duration))
        chara_dasha.append({
            "sign": sign,
            "duration_years": duration,
            "planets": planets_in_sign,
        })

    return {
        "karakas": karakas,
        "atmakaraka": atmakaraka_planet,
        "atmakaraka_sign": atmakaraka_sign,
        "karakamsha": karakamsha["sign"],
        "karakamsha_lord": karakamsha["sign_lord"],
        "jaimini_aspects": JAIMINI_ASPECT_MAP,
        "chara_dasha": chara_dasha,
    }


# ──────────────────────────────────────────────
# VIMSHOTTARI DASHA
# ──────────────────────────────────────────────

def calculate_vimshottari_dasha(moon_lon: float, birth_date: datetime) -> dict:
    """Calculate Vimshottari Dasha from Moon's nakshatra."""
    nak = get_nakshatra(moon_lon)
    nak_lord = nak["lord"]
    nak_degree = nak["degree_in_nakshatra"]
    nak_span = 360 / 27  # 13.333...°
    
    # Find starting dasha lord
    lords = [p for p, _ in VIMSHOTTARI_SEQUENCE]
    start_idx = lords.index(nak_lord)
    
    # Balance of dasha at birth
    elapsed_fraction = nak_degree / nak_span
    start_years, _ = next(((y, p) for p, y in VIMSHOTTARI_SEQUENCE if p == nak_lord), (0, None))
    balance_years = start_years * (1 - elapsed_fraction)
    
    dashas = []
    current_date = birth_date
    
    for i in range(9):  # One full cycle
        dasha_idx = (start_idx + i) % 9
        dasha_lord, dasha_years = VIMSHOTTARI_SEQUENCE[dasha_idx]
        
        if i == 0:
            actual_years = balance_years
        else:
            actual_years = dasha_years
        
        dasha_end = current_date + timedelta(days=actual_years * 365.25)
        
        # Antardashas
        antardashas = []
        ad_date = current_date
        for j in range(9):
            ad_idx = (dasha_idx + j) % 9
            ad_lord, ad_base_years = VIMSHOTTARI_SEQUENCE[ad_idx]
            ad_years = dasha_years * ad_base_years / VIMSHOTTARI_TOTAL
            if i == 0 and j == 0:
                ad_years = balance_years * ad_base_years / dasha_years
            ad_end = ad_date + timedelta(days=ad_years * 365.25)
            
            # Pratyantar dashas
            pratyantars = []
            pd_date = ad_date
            for k in range(9):
                pd_idx = (ad_idx + k) % 9
                pd_lord, pd_base_years = VIMSHOTTARI_SEQUENCE[pd_idx]
                pd_years = ad_years * pd_base_years / VIMSHOTTARI_TOTAL
                pd_end = pd_date + timedelta(days=pd_years * 365.25)
                pratyantars.append({
                    "lord": pd_lord,
                    "start": pd_date.strftime("%Y-%m-%d"),
                    "end": pd_end.strftime("%Y-%m-%d"),
                    "duration_days": round(pd_years * 365.25, 1),
                })
                pd_date = pd_end
            
            antardashas.append({
                "lord": ad_lord,
                "start": ad_date.strftime("%Y-%m-%d"),
                "end": ad_end.strftime("%Y-%m-%d"),
                "duration_months": round(ad_years * 12, 1),
                "pratyantars": pratyantars,
            })
            ad_date = ad_end
        
        dashas.append({
            "lord": dasha_lord,
            "start": current_date.strftime("%Y-%m-%d"),
            "end": dasha_end.strftime("%Y-%m-%d"),
            "duration_years": round(actual_years, 2),
            "antardashas": antardashas,
        })
        current_date = dasha_end
    
    # Find current dasha
    now = datetime.now()
    current_mahadasha = None
    current_antardasha = None
    current_pratyantar = None
    
    for d in dashas:
        d_start = datetime.strptime(d["start"], "%Y-%m-%d")
        d_end = datetime.strptime(d["end"], "%Y-%m-%d")
        if d_start <= now < d_end:
            current_mahadasha = d["lord"]
            for ad in d["antardashas"]:
                ad_start = datetime.strptime(ad["start"], "%Y-%m-%d")
                ad_end = datetime.strptime(ad["end"], "%Y-%m-%d")
                if ad_start <= now < ad_end:
                    current_antardasha = ad["lord"]
                    for pd in ad["pratyantars"]:
                        pd_start = datetime.strptime(pd["start"], "%Y-%m-%d")
                        pd_end = datetime.strptime(pd["end"], "%Y-%m-%d")
                        if pd_start <= now < pd_end:
                            current_pratyantar = pd["lord"]
                            break
                    break
            break
    
    return {
        "nakshatra_at_birth": nak["name"],
        "starting_dasha": nak_lord,
        "balance_at_birth_years": round(balance_years, 2),
        "dashas": dashas,
        "current": {
            "mahadasha": current_mahadasha,
            "antardasha": current_antardasha,
            "pratyantar": current_pratyantar,
        }
    }


def calculate_yogini_dasha(moon_lon: float, birth_date: datetime) -> dict:
    """Calculate Yogini Dasha."""
    YOGINI = [
        ("Mangala", "Moon", 1), ("Pingala", "Sun", 2), ("Dhanya", "Jupiter", 3),
        ("Bhramari", "Mars", 4), ("Bhadrika", "Mercury", 5), ("Ulka", "Saturn", 6),
        ("Siddha", "Venus", 7), ("Sankata", "Rahu", 8),
    ]
    nak = get_nakshatra(moon_lon)
    nak_idx = nak["index"]
    yogini_idx = nak_idx % 8
    nak_degree = nak["degree_in_nakshatra"]
    nak_span = 360 / 27
    
    yogini_name, yogini_planet, yogini_years = YOGINI[yogini_idx]
    balance = yogini_years * (1 - nak_degree / nak_span)
    
    dashas = []
    current_date = birth_date
    for i in range(8):
        idx = (yogini_idx + i) % 8
        name, planet, years = YOGINI[idx]
        actual_years = balance if i == 0 else years
        end = current_date + timedelta(days=actual_years * 365.25)
        dashas.append({
            "name": name, "planet": planet,
            "start": current_date.strftime("%Y-%m-%d"),
            "end": end.strftime("%Y-%m-%d"),
            "duration_years": round(actual_years, 2),
        })
        current_date = end
    
    return {"dashas": dashas}


# ──────────────────────────────────────────────
# VEDIC FUSION NUMEROLOGY
# ──────────────────────────────────────────────

CHALDEAN_VALUES = {
    'A': 1, 'B': 2, 'C': 3, 'D': 4, 'E': 5, 'F': 8, 'G': 3, 'H': 5,
    'I': 1, 'J': 1, 'K': 2, 'L': 3, 'M': 4, 'N': 5, 'O': 7, 'P': 8,
    'Q': 1, 'R': 2, 'S': 3, 'T': 4, 'U': 6, 'V': 6, 'W': 6, 'X': 5,
    'Y': 1, 'Z': 7
}
PYTHAGOREAN_VALUES = {
    'A': 1, 'B': 2, 'C': 3, 'D': 4, 'E': 5, 'F': 6, 'G': 7, 'H': 8,
    'I': 9, 'J': 1, 'K': 2, 'L': 3, 'M': 4, 'N': 5, 'O': 6, 'P': 7,
    'Q': 8, 'R': 9, 'S': 1, 'T': 2, 'U': 3, 'V': 4, 'W': 5, 'X': 6,
    'Y': 7, 'Z': 8
}
VOWELS = set('AEIOU')
NUMBER_PLANET = {1: "Sun", 2: "Moon", 3: "Jupiter", 4: "Rahu",
                 5: "Mercury", 6: "Venus", 7: "Ketu", 8: "Saturn", 9: "Mars"}

KARMIC_DEBT_NUMBERS = {13, 14, 16, 19}


def reduce_number(n: int, keep_master: bool = True) -> int:
    """Reduce to single digit, keeping 11, 22, 33 as master numbers."""
    while n > 9:
        if keep_master and n in (11, 22, 33):
            break
        n = sum(int(d) for d in str(n))
    return n


def name_to_number(name: str, table: dict) -> int:
    name = name.upper().replace(' ', '')
    total = sum(table.get(c, 0) for c in name if c.isalpha())
    return reduce_number(total)


def calculate_numerology(name: str, dob: str, planets: dict, jaimini: dict, dasha: dict) -> dict:
    """
    Vedic Fusion Numerology Engine.
    dob format: YYYY-MM-DD
    """
    year, month, day = map(int, dob.split("-"))
    
    # Core numbers
    birth_number = reduce_number(day)
    
    # Destiny = reduce all digits of DOB
    destiny_raw = sum(int(d) for d in dob.replace("-", ""))
    destiny_number = reduce_number(destiny_raw)
    is_karmic_debt_destiny = destiny_raw in KARMIC_DEBT_NUMBERS
    
    # Life path (same as destiny in Pythagorean)
    life_path = reduce_number(month + day + reduce_number(year))
    
    # Expression (full name, Pythagorean)
    expression_raw = sum(PYTHAGOREAN_VALUES.get(c.upper(), 0) for c in name if c.isalpha())
    expression_number = reduce_number(expression_raw)
    
    # Soul urge (vowels only)
    soul_raw = sum(PYTHAGOREAN_VALUES.get(c.upper(), 0) for c in name if c.upper() in VOWELS)
    soul_number = reduce_number(soul_raw)
    
    # Personality (consonants only)
    personality_raw = sum(PYTHAGOREAN_VALUES.get(c.upper(), 0) for c in name if c.isalpha() and c.upper() not in VOWELS)
    personality_number = reduce_number(personality_raw)
    
    # Maturity = life path + expression
    maturity_number = reduce_number(life_path + expression_number)
    
    # Chaldean name number
    chaldean_number = name_to_number(name, CHALDEAN_VALUES)
    
    # Karmic debt
    karmic_debts = []
    for raw, label in [(destiny_raw, "Destiny"), (expression_raw, "Expression"), (soul_raw, "Soul")]:
        if raw in KARMIC_DEBT_NUMBERS:
            karmic_debts.append({"number": raw, "area": label})
    
    # Hidden passion (most frequent digit in name)
    digit_counts = {}
    for c in name.upper():
        if c.isalpha():
            v = PYTHAGOREAN_VALUES.get(c, 0)
            if v > 0:
                digit_counts[v] = digit_counts.get(v, 0) + 1
    hidden_passion = max(digit_counts, key=digit_counts.get) if digit_counts else 0
    
    # Karmic lessons (missing numbers 1-9)
    karmic_lessons = [i for i in range(1, 10) if i not in digit_counts]
    
    # Planetary mapping
    birth_planet = NUMBER_PLANET.get(birth_number, "Sun")
    destiny_planet = NUMBER_PLANET.get(destiny_number % 9 or 9, "Mars")
    
    # Horoscope correlation
    lagna_lord = None
    moon_sign_lord = None
    atmakaraka = jaimini.get("atmakaraka", "Sun")
    current_md = dasha.get("current", {}).get("mahadasha", "Sun")
    current_ad = dasha.get("current", {}).get("antardasha", "Moon")
    
    if planets.get("Moon") and "error" not in planets["Moon"]:
        moon_sign_lord = planets["Moon"]["sign_lord"]
    
    # Planetary harmony score
    active_planets = set([birth_planet, destiny_planet, atmakaraka, current_md])
    harmony_planets = set([moon_sign_lord, lagna_lord])
    harmony_score = len(active_planets.intersection(harmony_planets)) * 20
    harmony_score = min(100, harmony_score + 40)  # base
    
    # Nakshatra numerology
    moon_nak = None
    growth_number = None
    if planets.get("Moon") and "error" not in planets["Moon"]:
        moon_nak = planets["Moon"].get("nakshatra", "Ashwini")
        moon_nak_pada = planets["Moon"].get("nakshatra_pada", 1)
        nak_idx = next((i for i, n in enumerate(NAKSHATRAS) if n["name"] == moon_nak), 0)
        growth_number = reduce_number(nak_idx + 1)
        challenge_number = reduce_number(9 - (nak_idx % 9))
        spiritual_number = reduce_number(moon_nak_pada * 3)
        karmic_number = reduce_number(nak_idx * 4 + 1)
        prosperity_number = reduce_number(nak_idx + moon_nak_pada)
    else:
        growth_number = life_path
        challenge_number = reduce_number(9 - life_path)
        spiritual_number = reduce_number(life_path * 3)
        karmic_number = destiny_number
        prosperity_number = birth_number
    
    # Personal year/month/day
    current_year = datetime.now().year
    current_month = datetime.now().month
    current_day = datetime.now().day
    personal_year = reduce_number(month + day + current_year)
    personal_month = reduce_number(personal_year + current_month)
    personal_day = reduce_number(personal_month + current_day)
    
    # Fusion scores (weighted)
    # Personality: birth number + expression alignment
    personality_score = min(100, (birth_number + expression_number) * 5)
    wealth_score = min(100, (destiny_number * 8 + harmony_score * 0.2))
    leadership_score = min(100, birth_number * 10 + (10 if birth_planet in ["Sun", "Mars", "Jupiter"] else 0))
    relationship_score = min(100, soul_number * 10 + (5 if moon_sign_lord in ["Venus", "Moon"] else 0))
    career_score = min(100, expression_number * 9 + (destiny_number * 2))
    spiritual_score = min(100, spiritual_number * 10 + (5 if current_md in ["Jupiter", "Ketu"] else 0))
    
    # Lucky factors
    lucky_numbers = list(set([birth_number, destiny_number, life_path]))
    neutral_numbers = [n for n in range(1, 10) if n not in lucky_numbers and n not in karmic_lessons]
    challenging_numbers = karmic_lessons[:3]
    
    LUCKY_COLORS = {
        1: "Gold/Orange", 2: "White/Silver", 3: "Yellow/Cream", 4: "Blue/Grey",
        5: "Green", 6: "Pink/Cream", 7: "Purple/Violet", 8: "Dark Blue/Black", 9: "Red/Crimson"
    }
    LUCKY_GEMS = {
        1: "Ruby", 2: "Pearl", 3: "Yellow Sapphire", 4: "Hessonite (Gomed)",
        5: "Emerald", 6: "Diamond/White Sapphire", 7: "Cat's Eye (Lehsunia)",
        8: "Blue Sapphire (Neelam)", 9: "Red Coral (Moonga)"
    }
    LUCKY_DIRECTIONS = {
        1: "East", 2: "NW", 3: "NE", 4: "SW",
        5: "N", 6: "SE", 7: "NW", 8: "W", 9: "S"
    }
    WEEKDAYS = {1: "Sunday", 2: "Monday", 3: "Thursday", 4: "Saturday",
                5: "Wednesday", 6: "Friday", 7: "Monday", 8: "Saturday", 9: "Tuesday"}
    
    lucky_dates = []
    for n in lucky_numbers:
        lucky_dates.extend([str(n), str(n + 9), str(n + 18), str(n + 27)])
    lucky_dates = list(set(d for d in lucky_dates if 1 <= int(d) <= 31))[:9]
    
    return {
        "core_numbers": {
            "birth_number": birth_number,
            "destiny_number": destiny_number,
            "life_path": life_path,
            "expression_number": expression_number,
            "soul_number": soul_number,
            "personality_number": personality_number,
            "maturity_number": maturity_number,
            "chaldean_name_number": chaldean_number,
            "hidden_passion": hidden_passion,
        },
        "karmic": {
            "karmic_debts": karmic_debts,
            "karmic_lessons": karmic_lessons,
            "karmic_debt_present": len(karmic_debts) > 0,
        },
        "nakshatra_numerology": {
            "birth_nakshatra": moon_nak,
            "growth_number": growth_number,
            "challenge_number": challenge_number,
            "spiritual_number": spiritual_number,
            "karmic_number": karmic_number,
            "prosperity_number": prosperity_number,
        },
        "planetary_mapping": {
            "birth_planet": birth_planet,
            "destiny_planet": destiny_planet,
            "atmakaraka": atmakaraka,
            "current_mahadasha": current_md,
            "current_antardasha": current_ad,
            "moon_sign_lord": moon_sign_lord,
            "planetary_harmony_score": harmony_score,
            "planetary_conflict_score": 100 - harmony_score,
            "destiny_alignment_score": min(100, (harmony_score + career_score) // 2),
        },
        "timing": {
            "personal_year": personal_year,
            "personal_month": personal_month,
            "personal_day": personal_day,
            "personal_year_planet": NUMBER_PLANET.get(personal_year, "Sun"),
        },
        "fusion_scores": {
            "personality_score": round(personality_score),
            "wealth_score": round(wealth_score),
            "leadership_score": round(leadership_score),
            "relationship_score": round(relationship_score),
            "career_score": round(career_score),
            "spiritual_score": round(spiritual_score),
        },
        "lucky_factors": {
            "lucky_numbers": lucky_numbers,
            "neutral_numbers": neutral_numbers[:3],
            "challenging_numbers": challenging_numbers,
            "lucky_dates": sorted(lucky_dates, key=int),
            "lucky_color": LUCKY_COLORS.get(birth_number, "Gold"),
            "lucky_gem": LUCKY_GEMS.get(destiny_number, "Yellow Sapphire"),
            "lucky_direction": LUCKY_DIRECTIONS.get(birth_number, "East"),
            "lucky_weekday": WEEKDAYS.get(birth_number, "Sunday"),
        }
    }


# ──────────────────────────────────────────────
# AI INTERPRETATION ENGINE (rule-based, no external calls)
# ──────────────────────────────────────────────

def generate_interpretations(planets: dict, houses: dict, nakshatra_data: dict,
                              dasha: dict, numerology: dict, jaimini: dict) -> dict:
    """
    Rule-based interpretation engine.
    Returns human-readable analysis across life domains.
    """
    sun = planets.get("Sun", {})
    moon = planets.get("Moon", {})
    asc_sign = SIGNS[int(houses["asc"] / 30) % 12] if "asc" in houses else "Aries"
    asc_lord = SIGN_LORDS[asc_sign]
    moon_sign = moon.get("sign", "Cancer")
    moon_nak = nakshatra_data.get("name", "Rohini")
    moon_lord = nakshatra_data.get("lord", "Moon")
    
    current_md = dasha.get("current", {}).get("mahadasha", "Sun")
    current_ad = dasha.get("current", {}).get("antardasha", "Moon")
    
    atmakaraka = jaimini.get("atmakaraka", "Sun")
    
    fusion_scores = numerology.get("fusion_scores", {})
    lucky = numerology.get("lucky_factors", {})
    
    def planet_strength(pname):
        p = planets.get(pname, {})
        if "error" in p:
            return "neutral"
        if p.get("is_exalted") or p.get("is_own_sign"):
            return "strong"
        if p.get("is_debilitated") or p.get("is_combust"):
            return "weak"
        return "moderate"

    # Personality
    personality_traits = []
    personality_traits.append(f"Born with {asc_sign} ascendant ruled by {asc_lord}")
    personality_traits.append(f"Moon in {moon_sign} (nakshatra: {moon_nak})")
    if planet_strength("Sun") == "strong":
        personality_traits.append("Strong Sun indicates leadership, authority and vitality")
    if planet_strength("Moon") == "strong":
        personality_traits.append("Strong Moon blesses with emotional intelligence and intuition")
    
    # Career
    career_houses = []
    for pname, pdata in planets.items():
        if "error" not in pdata and pdata.get("house") in [10, 2, 6, 11]:
            career_houses.append(f"{pname} in H{pdata['house']}")
    
    # Wealth
    wealth_houses = []
    for pname, pdata in planets.items():
        if "error" not in pdata and pdata.get("house") in [2, 11]:
            wealth_houses.append(f"{pname} in H{pdata['house']}")
    
    # Marriage
    venus_data = planets.get("Venus", {})
    mars_data = planets.get("Mars", {})
    
    return {
        "personality_blueprint": {
            "summary": f"Your soul's journey is guided by {atmakaraka} as Atmakaraka. "
                      f"With {asc_sign} rising and Moon in {moon_nak} nakshatra, "
                      f"you possess a personality that is inherently {NAKSHATRAS[next((i for i,n in enumerate(NAKSHATRAS) if n['name']==moon_nak), 0)]['nature']} in nature.",
            "key_traits": personality_traits,
            "ascendant_analysis": f"{asc_sign} ascendant with lord {asc_lord} at {planet_strength(asc_lord)} strength",
            "moon_analysis": f"Moon in {moon_sign} — {moon_nak} nakshatra ({moon_lord} sub-lord) shapes your emotional world",
            "nakshatra_personality": f"The {moon_nak} nakshatra bestows {NAKSHATRAS[next((i for i,n in enumerate(NAKSHATRAS) if n['name']==moon_nak), 0)]['deity']}'s influence",
        },
        "career_analysis": {
            "summary": f"Career potential is indicated by planets in career-relevant houses: {', '.join(career_houses) or 'standard placement'}. "
                      f"The 10th house lord strengthens your professional standing. "
                      f"Current {current_md} mahadasha activates career themes.",
            "career_planets": career_houses,
            "best_fields": _get_career_fields(planets, asc_sign),
            "career_score": fusion_scores.get("career_score", 70),
            "dasha_influence": f"{current_md}-{current_ad} period: {_dasha_career_theme(current_md)}",
        },
        "wealth_analysis": {
            "summary": f"Wealth indicators show {', '.join(wealth_houses) or 'moderate'} 2nd/11th house activity. "
                      f"Destiny number {numerology['core_numbers']['destiny_number']} planet ({numerology['planetary_mapping']['destiny_planet']}) guides financial fortune.",
            "wealth_planets": wealth_houses,
            "wealth_score": fusion_scores.get("wealth_score", 60),
            "lucky_gem": lucky.get("lucky_gem", "Yellow Sapphire"),
            "peak_wealth_periods": [f"{d['lord']} mahadasha" for d in dasha.get("dashas", [])[:3]
                                   if d["lord"] in ["Jupiter", "Venus", "Mercury"]],
        },
        "relationship_analysis": {
            "summary": f"Venus at {planet_strength('Venus')} strength in {venus_data.get('sign','unknown')} house {venus_data.get('house','?')}. "
                      f"7th house analysis reveals partnership potential.",
            "venus_placement": f"Venus in {venus_data.get('sign', 'unknown')} — {planet_strength('Venus')} for relationships",
            "mars_placement": f"Mars in {mars_data.get('sign', 'unknown')} — passion and energy in relationships",
            "relationship_score": fusion_scores.get("relationship_score", 65),
            "best_match_signs": _get_compatible_signs(moon_sign),
        },
        "health_tendencies": {
            "summary": f"The ascendant {asc_sign} and its lord {asc_lord} determine constitution. "
                      f"6th house influences health challenges to monitor.",
            "constitution": _get_constitution(asc_sign),
            "watch_areas": _get_health_areas(asc_sign),
            "remedial": f"Strengthen {asc_lord} through its gemstone: {lucky.get('lucky_gem', 'Yellow Sapphire')}",
        },
        "spiritual_path": {
            "summary": f"Atmakaraka {atmakaraka} points to your soul's deepest desire. "
                      f"Nakshatra {moon_nak} ruled by {moon_lord} shapes your spiritual evolution.",
            "spiritual_score": fusion_scores.get("spiritual_score", 55),
            "soul_purpose": _get_soul_purpose(atmakaraka),
            "karmic_themes": jaimini.get("karakas", {}),
        },
        "life_purpose": {
            "summary": f"Life path {numerology['core_numbers']['life_path']} indicates {_life_path_meaning(numerology['core_numbers']['life_path'])}. "
                      f"Fused with {asc_sign} ascendant dharma.",
            "life_path_number": numerology["core_numbers"]["life_path"],
            "dharma": f"Ascendant {asc_sign}: {_ascendant_dharma(asc_sign)}",
            "karmic_mission": f"Soul urge {numerology['core_numbers']['soul_number']}: deeper yearning revealed",
        },
        "lucky_factors": lucky,
        "timing": {
            "current_period": f"{current_md} / {current_ad}",
            "personal_year": numerology.get("timing", {}).get("personal_year", 0),
            "opportunity_periods": [d["lord"] for d in dasha.get("dashas", [])[:3]
                                   if d["lord"] in ["Jupiter", "Venus", "Sun"]],
        }
    }


def _get_career_fields(planets: dict, asc_sign: str) -> list:
    fields = []
    if planets.get("Mercury", {}).get("is_strong"):
        fields.append("Communication, IT, Finance, Writing")
    if planets.get("Jupiter", {}).get("house") in [1, 5, 9, 10]:
        fields.append("Education, Law, Consulting, Spirituality")
    if planets.get("Mars", {}).get("is_exalted"):
        fields.append("Engineering, Military, Sports, Surgery")
    if not fields:
        fields = ["Business", "Management", "Creative Arts"]
    return fields


def _dasha_career_theme(lord: str) -> str:
    themes = {
        "Sun": "Authority, government, leadership opportunities",
        "Moon": "Public work, emotional intelligence, healthcare",
        "Mars": "Courage, new ventures, technical skills",
        "Mercury": "Communication, trade, analytics, writing",
        "Jupiter": "Expansion, teaching, wisdom-based work",
        "Venus": "Arts, beauty, luxury, partnerships",
        "Saturn": "Discipline, long-term career building",
        "Rahu": "Innovation, foreign connections, unconventional paths",
        "Ketu": "Spiritual work, research, liberation from old patterns",
    }
    return themes.get(lord, "Transformation and growth")


def _get_compatible_signs(moon_sign: str) -> list:
    ELEMENT_MAP = {
        "Fire": ["Aries", "Leo", "Sagittarius"],
        "Earth": ["Taurus", "Virgo", "Capricorn"],
        "Air": ["Gemini", "Libra", "Aquarius"],
        "Water": ["Cancer", "Scorpio", "Pisces"],
    }
    for element, signs in ELEMENT_MAP.items():
        if moon_sign in signs:
            return signs
    return ["Aries", "Leo", "Sagittarius"]


def _get_constitution(asc_sign: str) -> str:
    vata = ["Gemini", "Virgo", "Libra", "Aquarius", "Capricorn"]
    pitta = ["Aries", "Leo", "Sagittarius", "Scorpio"]
    kapha = ["Taurus", "Cancer", "Pisces"]
    if asc_sign in vata: return "Vata (Air + Space) — quick, creative, changeable"
    if asc_sign in pitta: return "Pitta (Fire + Water) — intense, focused, transformative"
    return "Kapha (Earth + Water) — stable, nurturing, enduring"


def _get_health_areas(asc_sign: str) -> list:
    HEALTH_MAP = {
        "Aries": ["Head", "Brain", "Eyes"], "Taurus": ["Throat", "Neck", "Thyroid"],
        "Gemini": ["Lungs", "Arms", "Nervous System"], "Cancer": ["Chest", "Stomach", "Breast"],
        "Leo": ["Heart", "Spine", "Back"], "Virgo": ["Intestines", "Digestion", "Pancreas"],
        "Libra": ["Kidneys", "Lower Back", "Skin"], "Scorpio": ["Reproductive System", "Bowels"],
        "Sagittarius": ["Hips", "Thighs", "Liver"], "Capricorn": ["Knees", "Bones", "Joints"],
        "Aquarius": ["Ankles", "Calves", "Circulation"], "Pisces": ["Feet", "Lymph System", "Sleep"],
    }
    return HEALTH_MAP.get(asc_sign, ["General vitality"])


def _get_soul_purpose(atmakaraka: str) -> str:
    purposes = {
        "Sun": "To develop authentic leadership and illuminate others through truth",
        "Moon": "To nurture, heal and provide emotional sanctuary to those in need",
        "Mars": "To channel courage for righteous action and protect the vulnerable",
        "Mercury": "To communicate wisdom, bridge worlds and serve through intellect",
        "Jupiter": "To expand consciousness, teach dharma and spread prosperity",
        "Venus": "To create beauty, harmony and celebrate the divine in relationships",
        "Saturn": "To master karmic lessons through discipline, service and perseverance",
        "Rahu": "To innovate, transcend limitations and forge new paths for humanity",
        "Ketu": "To seek liberation, dissolve ego and reconnect with universal consciousness",
    }
    return purposes.get(atmakaraka, "To evolve and serve the cosmic plan")


def _life_path_meaning(n: int) -> str:
    meanings = {
        1: "the path of the leader and pioneer", 2: "the path of harmony and diplomacy",
        3: "the path of creativity and expression", 4: "the path of building and stability",
        5: "the path of freedom and adventure", 6: "the path of love and responsibility",
        7: "the path of wisdom and spiritual seeking", 8: "the path of power and abundance",
        9: "the path of compassion and completion", 11: "the path of the spiritual messenger",
        22: "the path of the master builder", 33: "the path of the master teacher",
    }
    return meanings.get(n, "a unique soul journey")


def _ascendant_dharma(asc_sign: str) -> str:
    dharmas = {
        "Aries": "Lead with courage and initiate new beginnings",
        "Taurus": "Build lasting value, beauty and earthly security",
        "Gemini": "Connect, communicate and bridge diverse minds",
        "Cancer": "Nurture family, home and emotional foundations",
        "Leo": "Radiate creativity and inspire others through authentic expression",
        "Virgo": "Serve, purify and bring order through discernment",
        "Libra": "Create justice, balance and beautiful relationships",
        "Scorpio": "Transform, heal and reveal hidden truths",
        "Sagittarius": "Seek truth, expand horizons and teach wisdom",
        "Capricorn": "Achieve mastery through discipline and structured ambition",
        "Aquarius": "Innovate for humanity and serve collective evolution",
        "Pisces": "Dissolve boundaries, heal and connect with the divine",
    }
    return dharmas.get(asc_sign, "Evolve through experience")


# ──────────────────────────────────────────────
# MASTER CALCULATION FUNCTION
# ──────────────────────────────────────────────

def calculate_full_chart(
    name: str,
    year: int, month: int, day: int,
    hour: int, minute: int, second: int,
    lat: float, lon: float,
    tz_offset: float,
    ayanamsa: str = "lahiri",
    house_system: str = "P",
    gender: str = "unknown",
    include_outer_planets: bool = True,
) -> dict:
    """
    Master function — runs the entire engine and returns the full JSON payload.
    """
    set_ayanamsa(ayanamsa)
    swe.set_ephe_path("")
    
    jd = to_julian_day(year, month, day, hour, minute, second, tz_offset)
    
    # Houses
    houses = calculate_houses(jd, lat, lon, house_system)
    cusps = houses["cusps"]
    
    # Planets
    planets = calculate_planets(jd, cusps, include_outer_planets)
    
    # Shadbala
    shadbala = calculate_shadbala(planets)
    for pname in planets:
        if "error" not in planets[pname]:
            planets[pname]["shadbala"] = shadbala.get(pname, 0)
    
    # Shodashavarga
    shodashavarga = calculate_shodashavarga(planets)
    
    # Nakshatra analysis
    moon_data = planets.get("Moon", {})
    moon_lon = moon_data.get("longitude", 0)
    nakshatra_data = get_nakshatra(moon_lon)
    
    # Ashtakavarga
    ashtakavarga = calculate_ashtakavarga(planets, cusps)
    
    # KP
    kp = calculate_kp_astrology(cusps, planets)
    
    # Jaimini
    jaimini = calculate_jaimini(planets)
    
    # Dashas
    birth_date = datetime(year, month, day, hour, minute, second)
    vimshottari = calculate_vimshottari_dasha(moon_lon, birth_date)
    yogini = calculate_yogini_dasha(moon_lon, birth_date)
    
    # Numerology
    dob_str = f"{year:04d}-{month:02d}-{day:02d}"
    numerology = calculate_numerology(name, dob_str, planets, jaimini, vimshottari)
    
    # Interpretations
    interpretations = generate_interpretations(
        planets, houses, nakshatra_data, vimshottari, numerology, jaimini
    )
    
    # Lagna details
    asc_sign = SIGNS[int(houses["asc"] / 30) % 12]
    
    return {
        "birth_details": {
            "name": name,
            "date": dob_str,
            "time": f"{hour:02d}:{minute:02d}:{second:02d}",
            "latitude": lat,
            "longitude": lon,
            "timezone_offset": tz_offset,
            "gender": gender,
            "ayanamsa": ayanamsa,
            "house_system": house_system,
            "julian_day": round(jd, 6),
            "ayanamsa_value": round(swe.get_ayanamsa_ut(jd), 6),
        },
        "lagna": {
            "sign": asc_sign,
            "sign_lord": SIGN_LORDS[asc_sign],
            "degree": round(houses["asc"] % 30, 4),
            "longitude": round(houses["asc"], 4),
            "nakshatra": get_nakshatra(houses["asc"])["name"],
        },
        "planetary_positions": planets,
        "house_cusps": houses,
        "shodashavarga": shodashavarga,
        "nakshatra_analysis": {
            **nakshatra_data,
            "birth_nakshatra": nakshatra_data["name"],
            "pada": nakshatra_data["pada"],
            "lord": nakshatra_data["lord"],
            "deity": nakshatra_data.get("deity"),
            "symbol": nakshatra_data.get("symbol"),
            "gana": nakshatra_data.get("gana"),
            "nadi": nakshatra_data.get("nadi"),
            "element": nakshatra_data.get("element"),
            "nature": nakshatra_data.get("nature"),
        },
        "ashtakavarga": ashtakavarga,
        "kp_astrology": kp,
        "jaimini": jaimini,
        "dashas": {
            "vimshottari": vimshottari,
            "yogini": yogini,
        },
        "vedic_fusion_numerology": numerology,
        "reports": interpretations,
    }
