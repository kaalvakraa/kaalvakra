"""
Geocoding + Timezone resolver for KaalVakra.
Uses Nominatim (free, no key) + timezonefinder (pure Python, no external calls).
Bundled city DB as fallback.
"""

import requests
from typing import Optional, Tuple
import re

# ──────────────────────────────────────────────
# BUNDLED CITY DATABASE (fallback, major cities worldwide)
# ──────────────────────────────────────────────

CITY_DB = {
    # India
    "mumbai": (19.0760, 72.8777, "Asia/Kolkata"),
    "delhi": (28.7041, 77.1025, "Asia/Kolkata"),
    "new delhi": (28.6139, 77.2090, "Asia/Kolkata"),
    "bangalore": (12.9716, 77.5946, "Asia/Kolkata"),
    "bengaluru": (12.9716, 77.5946, "Asia/Kolkata"),
    "hyderabad": (17.3850, 78.4867, "Asia/Kolkata"),
    "chennai": (13.0827, 80.2707, "Asia/Kolkata"),
    "kolkata": (22.5726, 88.3639, "Asia/Kolkata"),
    "pune": (18.5204, 73.8567, "Asia/Kolkata"),
    "ahmedabad": (23.0225, 72.5714, "Asia/Kolkata"),
    "jaipur": (26.9124, 75.7873, "Asia/Kolkata"),
    "lucknow": (26.8467, 80.9462, "Asia/Kolkata"),
    "surat": (21.1702, 72.8311, "Asia/Kolkata"),
    "nagpur": (21.1458, 79.0882, "Asia/Kolkata"),
    "patna": (25.5941, 85.1376, "Asia/Kolkata"),
    "indore": (22.7196, 75.8577, "Asia/Kolkata"),
    "bhopal": (23.2599, 77.4126, "Asia/Kolkata"),
    "visakhapatnam": (17.6868, 83.2185, "Asia/Kolkata"),
    "kochi": (9.9312, 76.2673, "Asia/Kolkata"),
    "chandigarh": (30.7333, 76.7794, "Asia/Kolkata"),
    "guwahati": (26.1445, 91.7362, "Asia/Kolkata"),
    "thiruvananthapuram": (8.5241, 76.9366, "Asia/Kolkata"),
    "varanasi": (25.3176, 82.9739, "Asia/Kolkata"),
    "amritsar": (31.6340, 74.8723, "Asia/Kolkata"),
    "coimbatore": (11.0168, 76.9558, "Asia/Kolkata"),
    # USA
    "new york": (40.7128, -74.0060, "America/New_York"),
    "los angeles": (34.0522, -118.2437, "America/Los_Angeles"),
    "chicago": (41.8781, -87.6298, "America/Chicago"),
    "houston": (29.7604, -95.3698, "America/Chicago"),
    "phoenix": (33.4484, -112.0740, "America/Phoenix"),
    "san francisco": (37.7749, -122.4194, "America/Los_Angeles"),
    "seattle": (47.6062, -122.3321, "America/Los_Angeles"),
    "boston": (42.3601, -71.0589, "America/New_York"),
    "miami": (25.7617, -80.1918, "America/New_York"),
    "dallas": (32.7767, -96.7970, "America/Chicago"),
    "washington": (38.9072, -77.0369, "America/New_York"),
    "atlanta": (33.7490, -84.3880, "America/New_York"),
    "denver": (39.7392, -104.9903, "America/Denver"),
    "las vegas": (36.1699, -115.1398, "America/Los_Angeles"),
    # UK
    "london": (51.5074, -0.1278, "Europe/London"),
    "manchester": (53.4808, -2.2426, "Europe/London"),
    "birmingham": (52.4862, -1.8904, "Europe/London"),
    "glasgow": (55.8642, -4.2518, "Europe/London"),
    "edinburgh": (55.9533, -3.1883, "Europe/London"),
    # Europe
    "paris": (48.8566, 2.3522, "Europe/Paris"),
    "berlin": (52.5200, 13.4050, "Europe/Berlin"),
    "madrid": (40.4168, -3.7038, "Europe/Madrid"),
    "rome": (41.9028, 12.4964, "Europe/Rome"),
    "amsterdam": (52.3676, 4.9041, "Europe/Amsterdam"),
    "vienna": (48.2082, 16.3738, "Europe/Vienna"),
    "zurich": (47.3769, 8.5417, "Europe/Zurich"),
    "stockholm": (59.3293, 18.0686, "Europe/Stockholm"),
    "oslo": (59.9139, 10.7522, "Europe/Oslo"),
    "copenhagen": (55.6761, 12.5683, "Europe/Copenhagen"),
    "athens": (37.9838, 23.7275, "Europe/Athens"),
    "lisbon": (38.7223, -9.1393, "Europe/Lisbon"),
    "brussels": (50.8503, 4.3517, "Europe/Brussels"),
    "warsaw": (52.2297, 21.0122, "Europe/Warsaw"),
    "prague": (50.0755, 14.4378, "Europe/Prague"),
    "budapest": (47.4979, 19.0402, "Europe/Budapest"),
    "milan": (45.4654, 9.1859, "Europe/Rome"),
    # Asia
    "tokyo": (35.6762, 139.6503, "Asia/Tokyo"),
    "beijing": (39.9042, 116.4074, "Asia/Shanghai"),
    "shanghai": (31.2304, 121.4737, "Asia/Shanghai"),
    "hong kong": (22.3193, 114.1694, "Asia/Hong_Kong"),
    "singapore": (1.3521, 103.8198, "Asia/Singapore"),
    "seoul": (37.5665, 126.9780, "Asia/Seoul"),
    "bangkok": (13.7563, 100.5018, "Asia/Bangkok"),
    "jakarta": (-6.2088, 106.8456, "Asia/Jakarta"),
    "kuala lumpur": (3.1390, 101.6869, "Asia/Kuala_Lumpur"),
    "dubai": (25.2048, 55.2708, "Asia/Dubai"),
    "abu dhabi": (24.4539, 54.3773, "Asia/Dubai"),
    "riyadh": (24.7136, 46.6753, "Asia/Riyadh"),
    "tehran": (35.6892, 51.3890, "Asia/Tehran"),
    "istanbul": (41.0082, 28.9784, "Europe/Istanbul"),
    "karachi": (24.8607, 67.0011, "Asia/Karachi"),
    "lahore": (31.5204, 74.3587, "Asia/Karachi"),
    "dhaka": (23.8103, 90.4125, "Asia/Dhaka"),
    "colombo": (6.9271, 79.8612, "Asia/Colombo"),
    "kathmandu": (27.7172, 85.3240, "Asia/Kathmandu"),
    "kabul": (34.5553, 69.2075, "Asia/Kabul"),
    "islamabad": (33.6844, 73.0479, "Asia/Karachi"),
    "manila": (14.5995, 120.9842, "Asia/Manila"),
    "taipei": (25.0330, 121.5654, "Asia/Taipei"),
    # Australia
    "sydney": (-33.8688, 151.2093, "Australia/Sydney"),
    "melbourne": (-37.8136, 144.9631, "Australia/Melbourne"),
    "brisbane": (-27.4698, 153.0251, "Australia/Brisbane"),
    "perth": (-31.9505, 115.8605, "Australia/Perth"),
    "adelaide": (-34.9285, 138.6007, "Australia/Adelaide"),
    # Canada
    "toronto": (43.6532, -79.3832, "America/Toronto"),
    "montreal": (45.5017, -73.5673, "America/Montreal"),
    "vancouver": (49.2827, -123.1207, "America/Vancouver"),
    "calgary": (51.0447, -114.0719, "America/Edmonton"),
    # South America
    "sao paulo": (-23.5558, -46.6396, "America/Sao_Paulo"),
    "rio de janeiro": (-22.9068, -43.1729, "America/Sao_Paulo"),
    "buenos aires": (-34.6037, -58.3816, "America/Argentina/Buenos_Aires"),
    "santiago": (-33.4489, -70.6693, "America/Santiago"),
    "bogota": (4.7110, -74.0721, "America/Bogota"),
    "lima": (-12.0464, -77.0428, "America/Lima"),
    # Africa
    "cairo": (30.0444, 31.2357, "Africa/Cairo"),
    "lagos": (6.5244, 3.3792, "Africa/Lagos"),
    "johannesburg": (-26.2041, 28.0473, "Africa/Johannesburg"),
    "nairobi": (-1.2921, 36.8219, "Africa/Nairobi"),
    "casablanca": (33.5731, -7.5898, "Africa/Casablanca"),
    "accra": (5.6037, -0.1870, "Africa/Accra"),
    # Russia
    "moscow": (55.7558, 37.6173, "Europe/Moscow"),
    "st. petersburg": (59.9343, 30.3351, "Europe/Moscow"),
}

# UTC offset map for major timezones
TIMEZONE_OFFSETS = {
    "Asia/Kolkata": 5.5,
    "Asia/Tokyo": 9.0,
    "Asia/Shanghai": 8.0,
    "Asia/Hong_Kong": 8.0,
    "Asia/Singapore": 8.0,
    "Asia/Seoul": 9.0,
    "Asia/Bangkok": 7.0,
    "Asia/Jakarta": 7.0,
    "Asia/Kuala_Lumpur": 8.0,
    "Asia/Dubai": 4.0,
    "Asia/Riyadh": 3.0,
    "Asia/Tehran": 3.5,
    "Asia/Karachi": 5.0,
    "Asia/Dhaka": 6.0,
    "Asia/Colombo": 5.5,
    "Asia/Kathmandu": 5.75,
    "Asia/Kabul": 4.5,
    "Asia/Manila": 8.0,
    "Asia/Taipei": 8.0,
    "Europe/London": 0.0,
    "Europe/Paris": 1.0,
    "Europe/Berlin": 1.0,
    "Europe/Madrid": 1.0,
    "Europe/Rome": 1.0,
    "Europe/Amsterdam": 1.0,
    "Europe/Vienna": 1.0,
    "Europe/Zurich": 1.0,
    "Europe/Stockholm": 1.0,
    "Europe/Oslo": 1.0,
    "Europe/Copenhagen": 1.0,
    "Europe/Athens": 2.0,
    "Europe/Lisbon": 0.0,
    "Europe/Brussels": 1.0,
    "Europe/Warsaw": 1.0,
    "Europe/Prague": 1.0,
    "Europe/Budapest": 1.0,
    "Europe/Istanbul": 3.0,
    "Europe/Moscow": 3.0,
    "America/New_York": -5.0,
    "America/Chicago": -6.0,
    "America/Denver": -7.0,
    "America/Los_Angeles": -8.0,
    "America/Phoenix": -7.0,
    "America/Toronto": -5.0,
    "America/Montreal": -5.0,
    "America/Vancouver": -8.0,
    "America/Edmonton": -7.0,
    "America/Sao_Paulo": -3.0,
    "America/Argentina/Buenos_Aires": -3.0,
    "America/Santiago": -4.0,
    "America/Bogota": -5.0,
    "America/Lima": -5.0,
    "Australia/Sydney": 10.0,
    "Australia/Melbourne": 10.0,
    "Australia/Brisbane": 10.0,
    "Australia/Perth": 8.0,
    "Australia/Adelaide": 9.5,
    "Africa/Cairo": 2.0,
    "Africa/Lagos": 1.0,
    "Africa/Johannesburg": 2.0,
    "Africa/Nairobi": 3.0,
    "Africa/Casablanca": 0.0,
    "Africa/Accra": 0.0,
    "UTC": 0.0,
}


def get_timezone_offset(timezone_name: str, year: int = 2000, month: int = 6, day: int = 15) -> float:
    """Get UTC offset for a timezone name. Attempts pytz first, falls back to table."""
    try:
        import pytz
        from datetime import datetime
        tz = pytz.timezone(timezone_name)
        dt = datetime(year, month, day, 12, 0, 0)
        aware = tz.localize(dt)
        offset_seconds = aware.utcoffset().total_seconds()
        return offset_seconds / 3600
    except Exception:
        return TIMEZONE_OFFSETS.get(timezone_name, 5.5)


def geocode_place(place_name: str, birth_year: int = 2000, birth_month: int = 6) -> dict:
    """
    Resolve a place name to lat/lon/timezone/UTC offset.
    
    Strategy:
    1. Try bundled city DB (instant, offline)
    2. Try Nominatim (free, no key required)
    3. Return error with suggestion
    """
    # Normalize
    normalized = place_name.lower().strip()
    # Remove country suffix for lookup
    search_key = re.sub(r',.*$', '', normalized).strip()
    
    # 1. Bundled DB
    if search_key in CITY_DB:
        lat, lon, tz_name = CITY_DB[search_key]
        offset = get_timezone_offset(tz_name, birth_year, birth_month)
        return {
            "success": True,
            "source": "bundled_db",
            "place": place_name,
            "latitude": lat,
            "longitude": lon,
            "timezone": tz_name,
            "utc_offset": offset,
            "display_name": place_name,
        }
    
    # 2. Nominatim
    try:
        url = "https://nominatim.openstreetmap.org/search"
        params = {
            "q": place_name,
            "format": "json",
            "limit": 1,
            "addressdetails": 1,
        }
        headers = {"User-Agent": "KaalVakra/1.0 astrology-engine"}
        resp = requests.get(url, params=params, headers=headers, timeout=5)
        if resp.status_code == 200:
            data = resp.json()
            if data:
                result = data[0]
                lat = float(result["lat"])
                lon = float(result["lon"])
                
                # Get timezone using timezonefinder
                tz_name = _get_timezone_from_coords(lat, lon)
                offset = get_timezone_offset(tz_name, birth_year, birth_month)
                
                return {
                    "success": True,
                    "source": "nominatim",
                    "place": place_name,
                    "latitude": round(lat, 6),
                    "longitude": round(lon, 6),
                    "timezone": tz_name,
                    "utc_offset": offset,
                    "display_name": result.get("display_name", place_name),
                }
    except Exception:
        pass
    
    # 3. Fallback: estimate from name if contains country
    tz_guess = _guess_timezone_from_name(place_name)
    if tz_guess:
        offset = get_timezone_offset(tz_guess, birth_year, birth_month)
        return {
            "success": False,
            "source": "estimated",
            "place": place_name,
            "latitude": None,
            "longitude": None,
            "timezone": tz_guess,
            "utc_offset": offset,
            "error": f"Could not precisely locate '{place_name}'. Please provide lat/lon manually or check spelling.",
            "display_name": place_name,
        }
    
    return {
        "success": False,
        "source": "failed",
        "place": place_name,
        "latitude": None,
        "longitude": None,
        "timezone": "UTC",
        "utc_offset": 0.0,
        "error": f"Could not locate '{place_name}'. Please provide latitude and longitude manually.",
    }


def _get_timezone_from_coords(lat: float, lon: float) -> str:
    """Get timezone string from coordinates using timezonefinder."""
    try:
        from timezonefinder import TimezoneFinder
        tf = TimezoneFinder()
        tz = tf.timezone_at(lat=lat, lng=lon)
        return tz or "UTC"
    except Exception:
        # Fallback: rough estimation by longitude
        if 68 <= lon <= 97 and 6 <= lat <= 37:
            return "Asia/Kolkata"
        offset_hours = round(lon / 15)
        return f"Etc/GMT{'+' if offset_hours <= 0 else '-'}{abs(offset_hours)}"


def _guess_timezone_from_name(name: str) -> Optional[str]:
    """Very rough timezone guess from country mentions."""
    name_lower = name.lower()
    COUNTRY_TZ = {
        "india": "Asia/Kolkata", "usa": "America/New_York", "uk": "Europe/London",
        "united kingdom": "Europe/London", "united states": "America/New_York",
        "australia": "Australia/Sydney", "canada": "America/Toronto",
        "germany": "Europe/Berlin", "france": "Europe/Paris",
        "japan": "Asia/Tokyo", "china": "Asia/Shanghai",
        "singapore": "Asia/Singapore", "dubai": "Asia/Dubai",
        "pakistan": "Asia/Karachi", "bangladesh": "Asia/Dhaka",
        "nepal": "Asia/Kathmandu", "sri lanka": "Asia/Colombo",
        "russia": "Europe/Moscow", "brazil": "America/Sao_Paulo",
    }
    for country, tz in COUNTRY_TZ.items():
        if country in name_lower:
            return tz
    return None
