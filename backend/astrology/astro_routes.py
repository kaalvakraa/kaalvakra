"""
KaalVakra Birth Analysis API
Add these routes to your existing FastAPI server.

Usage: from astro_routes import astro_router
       app.include_router(astro_router)
"""

from fastapi import APIRouter, HTTPException, Query
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field
from typing import Optional
import traceback

from astro_engine import calculate_full_chart, NAKSHATRAS, SIGNS, VARGA_DEFINITIONS
from geocoding import geocode_place

astro_router = APIRouter(prefix="/api/astro", tags=["astrology"])


# ──────────────────────────────────────────────
# REQUEST / RESPONSE MODELS
# ──────────────────────────────────────────────

class BirthInput(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    year: int = Field(..., ge=1800, le=2100)
    month: int = Field(..., ge=1, le=12)
    day: int = Field(..., ge=1, le=31)
    hour: int = Field(..., ge=0, le=23)
    minute: int = Field(0, ge=0, le=59)
    second: int = Field(0, ge=0, le=59)
    place: str = Field(..., description="City, Country")
    latitude: Optional[float] = Field(None, ge=-90, le=90)
    longitude: Optional[float] = Field(None, ge=-180, le=180)
    utc_offset: Optional[float] = Field(None, ge=-12, le=14)
    timezone: Optional[str] = None
    gender: Optional[str] = "unknown"
    ayanamsa: Optional[str] = "lahiri"
    house_system: Optional[str] = "P"
    include_outer_planets: Optional[bool] = True


class GeoResolveInput(BaseModel):
    place: str
    birth_year: Optional[int] = 2000
    birth_month: Optional[int] = 6


# ──────────────────────────────────────────────
# GEOCODE ENDPOINT
# ──────────────────────────────────────────────

@astro_router.post("/geocode")
async def resolve_location(body: GeoResolveInput):
    """Resolve a place name to lat/lon/timezone."""
    result = geocode_place(body.place, body.birth_year, body.birth_month)
    return result


# ──────────────────────────────────────────────
# FULL CHART CALCULATION
# ──────────────────────────────────────────────

@astro_router.post("/calculate")
async def calculate_birth_chart(body: BirthInput):
    """
    Main endpoint. Accepts birth details, returns complete astrological analysis.
    Automatically resolves location if lat/lon not provided.
    """
    # Resolve location
    lat = body.latitude
    lon = body.longitude
    utc_offset = body.utc_offset
    
    if lat is None or lon is None or utc_offset is None:
        geo = geocode_place(body.place, body.year, body.month)
        if not geo.get("success") and lat is None:
            raise HTTPException(
                status_code=400,
                detail=f"Could not resolve location '{body.place}'. "
                       f"Please provide latitude and longitude manually."
            )
        lat = lat if lat is not None else geo.get("latitude", 0.0)
        lon = lon if lon is not None else geo.get("longitude", 0.0)
        if utc_offset is None:
            utc_offset = geo.get("utc_offset", 5.5)
    
    if lat is None or lon is None:
        raise HTTPException(status_code=400, detail="Could not determine location coordinates.")
    
    ayanamsa = body.ayanamsa or "lahiri"
    valid_ayanamsas = ["lahiri", "raman", "krishnamurti", "yukteswar", "fagan_bradley", "custom"]
    if ayanamsa not in valid_ayanamsas:
        ayanamsa = "lahiri"
    
    try:
        result = calculate_full_chart(
            name=body.name,
            year=body.year,
            month=body.month,
            day=body.day,
            hour=body.hour,
            minute=body.minute,
            second=body.second,
            lat=lat,
            lon=lon,
            tz_offset=utc_offset,
            ayanamsa=ayanamsa,
            house_system=body.house_system or "P",
            gender=body.gender or "unknown",
            include_outer_planets=body.include_outer_planets if body.include_outer_planets is not None else True,
        )
        
        # Inject resolved location details
        result["birth_details"]["resolved_place"] = body.place
        result["birth_details"]["latitude"] = round(lat, 6)
        result["birth_details"]["longitude"] = round(lon, 6)
        
        return JSONResponse(content=result)
    
    except Exception as e:
        tb = traceback.format_exc()
        raise HTTPException(status_code=500, detail=f"Calculation error: {str(e)}\n{tb}")


# ──────────────────────────────────────────────
# PARTIAL ENDPOINTS (for progressive loading)
# ──────────────────────────────────────────────

@astro_router.post("/planets")
async def get_planets_only(body: BirthInput):
    """Return only planetary positions (fast, for initial load)."""
    result = await calculate_birth_chart(body)
    data = result.body if hasattr(result, 'body') else {}
    import json
    full = json.loads(result.body)
    return {
        "birth_details": full.get("birth_details"),
        "lagna": full.get("lagna"),
        "planetary_positions": full.get("planetary_positions"),
        "house_cusps": full.get("house_cusps"),
        "nakshatra_analysis": full.get("nakshatra_analysis"),
    }


@astro_router.post("/dashas")
async def get_dashas(body: BirthInput):
    """Return dasha information."""
    result = await calculate_birth_chart(body)
    import json
    full = json.loads(result.body)
    return {
        "birth_details": full.get("birth_details"),
        "dashas": full.get("dashas"),
    }


@astro_router.post("/numerology")
async def get_numerology(body: BirthInput):
    """Return Vedic Fusion Numerology."""
    result = await calculate_birth_chart(body)
    import json
    full = json.loads(result.body)
    return {
        "birth_details": full.get("birth_details"),
        "vedic_fusion_numerology": full.get("vedic_fusion_numerology"),
    }


# ──────────────────────────────────────────────
# REFERENCE DATA ENDPOINTS
# ──────────────────────────────────────────────

@astro_router.get("/nakshatras")
async def get_nakshatras():
    """Return all 27 nakshatras with full details."""
    return {"nakshatras": NAKSHATRAS}


@astro_router.get("/vargas")
async def get_varga_list():
    """Return list of all 16 divisional charts."""
    return {
        "vargas": [
            {"code": k, "division": v[0], "name": v[1], "meaning": v[2]}
            for k, v in VARGA_DEFINITIONS.items()
        ]
    }


@astro_router.get("/ayanamsas")
async def get_ayanamsas():
    """Return available ayanamsa options."""
    return {
        "ayanamsas": [
            {"id": "lahiri", "name": "Lahiri (Chitrapaksha)", "description": "Most commonly used in India, official government ayanamsa"},
            {"id": "raman", "name": "Raman", "description": "Used by B.V. Raman, slightly different from Lahiri"},
            {"id": "krishnamurti", "name": "Krishnamurti (KP)", "description": "Used in KP system, close to Lahiri"},
            {"id": "yukteswar", "name": "Yukteswar", "description": "Based on Sri Yukteswar Giri's calculations"},
            {"id": "fagan_bradley", "name": "Fagan-Bradley", "description": "Western sidereal astrology"},
            {"id": "custom", "name": "Custom", "description": "Enter your own ayanamsa value"},
        ]
    }


@astro_router.get("/health")
async def health_check():
    """Health check — verifies Swiss Ephemeris is functional."""
    try:
        import swisseph as swe
        swe.set_ephe_path("")
        # Quick test calculation
        jd = swe.julday(2000, 1, 1, 12.0)
        xx, _ = swe.calc_ut(jd, swe.SUN, swe.FLG_SWIEPH)
        return {
            "status": "healthy",
            "swisseph": "ok",
            "test_sun_lon": round(xx[0], 4),
        }
    except Exception as e:
        return {"status": "degraded", "error": str(e)}


# ──────────────────────────────────────────────
# PATCH INTO EXISTING SERVER
# ──────────────────────────────────────────────

# Integration instructions for backend/server.py:
# 
# from astro_routes import astro_router
# app.include_router(astro_router)
