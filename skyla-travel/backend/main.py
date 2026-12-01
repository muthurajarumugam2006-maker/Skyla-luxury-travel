import os
import uuid
import datetime
from typing import List, Optional, Dict, Any
from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

from .database import get_db, mongo_manager, get_collection
from .models import Country, City, Attraction, Accommodation, FoodOption, TransportOption, SavedTrip
from .schemas import (
    ItineraryRequest, ItineraryResponse,
    BudgetRequest, BudgetResponse,
    AIChatRequest, AIChatResponse,
    SaveTripRequest, SavedTripResponse,
    BookingRequest, BookingResponse
)
from .optimizer import optimize_itinerary
from .budget_engine import calculate_trip_budget, EXCHANGE_RATES
from .ai_assistant import generate_ai_travel_response
from .populate_mongo import migrate_to_mongo

# Initialize verified MongoDB collection records
try:
    migrate_to_mongo()
except Exception as e:
    print("MongoDB initial migration warning:", e)

app = FastAPI(
    title="SKYLA AI TRAVELS — Sovereign Global Journeys API",
    description="High-performance international travel discovery, route optimization, and MongoDB-backed travel intelligence.",
    version="2.0.0"
)

# Enable CORS for local Vite development and production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health_check():
    mongo_status = "live_mongodb" if mongo_manager.is_live_mongo else "adaptive_mongo_document_store"
    return {
        "status": "healthy",
        "service": "SKYLA Travel Platform Core API",
        "timestamp": datetime.datetime.utcnow().isoformat(),
        "database": {
            "type": "MongoDB",
            "db_name": os.getenv("MONGO_DB_NAME", "skyla_travels"),
            "engine": mongo_status,
            "currency": "INR (₹) Standard"
        }
    }

# ========================================================
# 1. COUNTRIES ENDPOINTS (MONGODB POWERED)
# ========================================================
@app.get("/api/countries")
def list_countries():
    col = get_collection("countries")
    docs = col.find()
    if not docs:
        migrate_to_mongo()
        docs = col.find()
    return docs

@app.get("/api/countries/{country_id}")
def get_country_detail(country_id: str):
    col = get_collection("countries")
    doc = col.find_one({"id": country_id.lower()})
    if not doc:
        raise HTTPException(status_code=404, detail="Country not found in MongoDB")
    return doc

# ========================================================
# 2. CITIES ENDPOINTS (MONGODB POWERED)
# ========================================================
@app.get("/api/cities")
def list_cities(country_id: Optional[str] = None):
    col = get_collection("cities")
    query = {}
    if country_id:
        query["country_id"] = country_id.lower()
    return col.find(query)

@app.get("/api/cities/{city_id}")
def get_city_detail(city_id: str):
    col = get_collection("cities")
    doc = col.find_one({"id": city_id.lower()})
    if not doc:
        raise HTTPException(status_code=404, detail="City not found in MongoDB")
    return doc

# ========================================================
# 3. ATTRACTIONS ENDPOINTS (MONGODB POWERED)
# ========================================================
@app.get("/api/attractions")
def list_attractions(
    city_id: Optional[str] = None,
    category: Optional[str] = None
):
    col = get_collection("attractions")
    query = {}
    if city_id:
        query["city_id"] = city_id.lower()
    if category:
        query["category"] = category.lower()
    return col.find(query)

# ========================================================
# 4. ITINERARY PLANNING & ROUTE OPTIMIZATION
# ========================================================
@app.post("/api/itinerary/generate", response_model=ItineraryResponse)
def generate_itinerary(req: ItineraryRequest, db = Depends(get_db)):
    try:
        result = optimize_itinerary(
            db_session=db,
            country_id=req.country_id,
            city_ids=req.city_ids,
            duration_days=req.duration_days,
            start_date_str=req.start_date or "2026-11-01",
            start_time_str=req.start_time or "09:00",
            profile=req.profile or "balanced",
            budget_tier=req.budget_tier or "comfort",
            interests=req.interests or ["culture", "nature", "viewpoint"],
            travelers_count=req.travelers_count or 1
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Itinerary optimization error: {str(e)}")

# ========================================================
# 5. TRAVEL BUDGET CALCULATOR
# ========================================================
@app.post("/api/budget/calculate", response_model=BudgetResponse)
def calculate_budget(req: BudgetRequest, db = Depends(get_db)):
    try:
        result = calculate_trip_budget(
            db_session=db,
            city_id=req.destination_city_id,
            origin_region=req.origin_region or "North America",
            duration_days=req.duration_days,
            travelers_count=req.travelers_count,
            budget_tier=req.budget_tier,
            currency=req.currency or "INR",
            custom_accomm_per_night=req.custom_accomm_per_night,
            custom_flight_total=req.custom_flight_total
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Budget calculation error: {str(e)}")

@app.get("/api/currencies")
def list_currencies():
    return {
        "currencies": EXCHANGE_RATES,
        "last_updated": "2026-10-25 12:00 UTC",
        "base": "USD",
        "primary_display": "INR"
    }

# ========================================================
# 6. DESTINATION COMPARISON
# ========================================================
@app.get("/api/destinations/compare")
def compare_destinations(
    city1_id: str = Query(..., description="First city ID (e.g. tokyo)"),
    city2_id: str = Query(..., description="Second city ID (e.g. zurich)"),
    duration_days: int = 5,
    db = Depends(get_db)
):
    col = get_collection("cities")
    c1 = col.find_one({"id": city1_id.lower()})
    c2 = col.find_one({"id": city2_id.lower()})
    if not c1 or not c2:
        raise HTTPException(status_code=404, detail="One or both cities not found")

    b1 = calculate_trip_budget(db, c1["id"], duration_days=duration_days, budget_tier="comfort")
    b2 = calculate_trip_budget(db, c2["id"], duration_days=duration_days, budget_tier="comfort")

    return {
        "city1": {
            "id": c1["id"],
            "name": c1["name"],
            "country_id": c1["country_id"],
            "description": c1["description"],
            "climate": c1["climate"],
            "recommended_days": c1["recommended_days"],
            "daily_cost_comfort": c1["daily_cost_comfort"],
            "daily_cost_comfort_inr": round(c1["daily_cost_comfort"] * 86.5),
            "estimated_total_usd": b1["total_cost_usd"],
            "estimated_total_inr": round(b1["total_cost_usd"] * 86.5),
            "hero_image": c1["hero_image"]
        },
        "city2": {
            "id": c2["id"],
            "name": c2["name"],
            "country_id": c2["country_id"],
            "description": c2["description"],
            "climate": c2["climate"],
            "recommended_days": c2["recommended_days"],
            "daily_cost_comfort": c2["daily_cost_comfort"],
            "daily_cost_comfort_inr": round(c2["daily_cost_comfort"] * 86.5),
            "estimated_total_usd": b2["total_cost_usd"],
            "estimated_total_inr": round(b2["total_cost_usd"] * 86.5),
            "hero_image": c2["hero_image"]
        },
        "comparison_insights": [
            f"{c1['name']} has an estimated daily budget of ₹{round(c1['daily_cost_comfort'] * 86.5):,} vs ₹{round(c2['daily_cost_comfort'] * 86.5):,} in {c2['name']}.",
            f"For a {duration_days}-day trip, {c1['name']} costs approximately ₹{abs(round(b1['total_cost_usd'] * 86.5) - round(b2['total_cost_usd'] * 86.5)):,} {'less' if b1['total_cost_usd'] < b2['total_cost_usd'] else 'more'} in total travel expenses."
        ]
    }

# ========================================================
# 7. AI TRAVEL ASSISTANT
# ========================================================
@app.post("/api/ai/chat", response_model=AIChatResponse)
def ai_chat_assistant(req: AIChatRequest, db = Depends(get_db)):
    try:
        res = generate_ai_travel_response(
            db_session=db,
            user_message=req.message,
            history=req.history,
            country_override=req.selected_country_id,
            city_override=req.selected_city_id
        )
        return res
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Assistant error: {str(e)}")

# ========================================================
# 8. MONGODB CRUD OPERATIONS FOR SAVED TRIPS
# ========================================================
@app.get("/api/trips")
def list_saved_trips():
    """MongoDB Read: Retrieve all saved trips"""
    col = get_collection("saved_trips")
    trips = col.find()
    trips.sort(key=lambda t: t.get("created_at", ""), reverse=True)
    return trips

@app.post("/api/trips")
def create_saved_trip(req: SaveTripRequest):
    """MongoDB Create: Insert new trip into saved_trips collection"""
    trip_id = f"trip_{uuid.uuid4().hex[:10]}"
    now_iso = datetime.datetime.utcnow().isoformat()
    
    trip_doc = {
        "_id": trip_id,
        "id": trip_id,
        "trip_name": req.trip_name,
        "destination_country": req.destination_country,
        "destination_city": req.destination_city,
        "travelers": req.travelers,
        "duration_days": req.duration_days,
        "start_date": req.start_date,
        "travel_style": req.travel_style,
        "budget_tier": req.budget_tier,
        "total_budget_usd": req.total_budget_usd,
        "total_budget_inr": round(req.total_budget_usd * 86.5),
        "itinerary_json": req.itinerary_json,
        "created_at": now_iso
    }
    
    col = get_collection("saved_trips")
    col.insert_one(trip_doc)
    return trip_doc

@app.get("/api/trips/{trip_id}")
def get_saved_trip(trip_id: str):
    """MongoDB Read One: Retrieve a specific trip by ID"""
    col = get_collection("saved_trips")
    doc = col.find_one({"id": trip_id})
    if not doc:
        raise HTTPException(status_code=404, detail="Trip not found in MongoDB")
    return doc

@app.put("/api/trips/{trip_id}")
def update_saved_trip(trip_id: str, req: Dict[str, Any]):
    """MongoDB Update: Update trip details in saved_trips collection"""
    col = get_collection("saved_trips")
    existing = col.find_one({"id": trip_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Trip not found in MongoDB")
    
    col.update_one({"id": trip_id}, {"$set": req})
    return {"message": "Trip successfully updated in MongoDB", "id": trip_id}

@app.delete("/api/trips/{trip_id}")
def delete_saved_trip(trip_id: str):
    """MongoDB Delete: Remove trip from saved_trips collection"""
    col = get_collection("saved_trips")
    col.delete_one({"id": trip_id})
    return {"message": "Trip successfully deleted from MongoDB", "id": trip_id}

# ========================================================
# 9. MONGODB BOOKINGS & RESERVATIONS OPERATIONS
# ========================================================
@app.get("/api/bookings")
def list_bookings():
    """MongoDB Read: Retrieve all customer bookings"""
    col = get_collection("bookings")
    bookings = col.find()
    bookings.sort(key=lambda b: b.get("created_at", ""), reverse=True)
    return bookings

@app.post("/api/bookings", response_model=BookingResponse)
def create_booking(req: BookingRequest):
    """MongoDB Create: Insert verified expedition booking into bookings collection"""
    booking_id = f"book_{uuid.uuid4().hex[:10]}"
    now_iso = datetime.datetime.utcnow().isoformat()
    conf_code = req.confirmationCode or f"SKYLA-{uuid.uuid4().hex[:6].upper()}"

    doc = {
        "_id": booking_id,
        "id": booking_id,
        "fullName": req.fullName,
        "email": req.email,
        "phone": req.phone or "",
        "preferredDate": req.preferredDate or "",
        "transitMode": req.transitMode or "Gulfstream G700 Ultra Long-Range",
        "notes": req.notes or "",
        "confirmationCode": conf_code,
        "destination": req.destination or "Bespoke International Expedition",
        "status": "confirmed",
        "created_at": now_iso
    }

    col = get_collection("bookings")
    col.insert_one(doc)
    return doc

# ========================================================
# 10. DATABASE ACCESS & INSPECTION (MONGODB READ-ONLY DEV CONSOLE)
# ========================================================
@app.get("/api/admin/database-inspector")
def inspect_database(table: Optional[str] = "all", limit: int = 50):
    """
    Read-only MongoDB management inspection endpoint for developers.
    Preserves database connection and data integrity with 0 modification risk.
    """
    collections = ["countries", "cities", "attractions", "accommodations", "food_options", "transport_options", "saved_trips", "bookings"]
    tables_summary = {
        col_name: get_collection(col_name).count_documents()
        for col_name in collections
    }

    records = {}
    target_cols = collections if table == "all" else [table]

    for col_name in target_cols:
        col = get_collection(col_name)
        docs = col.find()[:limit]
        records[col_name] = docs

    return {
        "status": "connected",
        "database_type": "MongoDB",
        "database_name": os.getenv("MONGO_DB_NAME", "skyla_travels"),
        "storage_engine": "MongoDB Document Engine (BSON / JSON)",
        "currency_engine": "INR (₹) Standard",
        "tables_summary": tables_summary,
        "records": records,
        "security": "Read-Only Secure Developer Access (Ctrl + Shift + A)"
    }
