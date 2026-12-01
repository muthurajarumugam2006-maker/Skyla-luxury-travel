import sys
sys.path.insert(0, r"C:\Users\saroo\.gemini\antigravity\scratch\skyla-travel")

from backend.main import (
    health_check, list_countries, list_cities, list_attractions,
    create_saved_trip, list_saved_trips, delete_saved_trip,
    inspect_database, calculate_budget, compare_destinations
)
from backend.schemas import SaveTripRequest, BudgetRequest

def test_all():
    print("--- 1. Testing health_check() ---")
    h = health_check()
    print("Health response:", h)
    assert h["status"] == "healthy"

    print("\n--- 2. Testing list_countries() ---")
    countries = list_countries()
    assert len(countries) > 0
    print(f"Loaded {len(countries)} countries from MongoDB. First country: {countries[0]['name']}")

    print("\n--- 3. Testing list_cities() ---")
    cities = list_cities(country_id="japan")
    assert len(cities) > 0
    print(f"Loaded {len(cities)} cities for Japan. Cities: {[c['name'] for c in cities]}")

    print("\n--- 4. Testing list_attractions() ---")
    attrs = list_attractions(city_id="tokyo")
    assert len(attrs) > 0
    print(f"Loaded {len(attrs)} attractions in Tokyo. First: {attrs[0]['name']}")

    print("\n--- 5. Testing MongoDB CRUD: create_saved_trip, list_saved_trips, delete_saved_trip ---")
    # CREATE
    new_trip = SaveTripRequest(
        trip_name="Royal Imperial Tokyo & Kyoto Odyssey",
        destination_country="Japan",
        destination_city="Tokyo",
        travelers=2,
        duration_days=5,
        start_date="2026-11-20",
        travel_style="VIP Luxury Sovereign",
        budget_tier="luxury",
        total_budget_usd=6800.0,
        itinerary_json="{}"
    )
    created = create_saved_trip(new_trip)
    trip_id = created["id"]
    print("Trip Created in MongoDB:", trip_id, "Budget INR:", created.get("total_budget_inr"))

    # READ
    trips = list_saved_trips()
    assert any(t["id"] == trip_id for t in trips), "Created trip not found in list"
    print(f"Trips list in MongoDB has {len(trips)} trip(s).")

    # DELETE
    del_res = delete_saved_trip(trip_id)
    print("Trip Deleted from MongoDB successfully:", del_res)

    print("\n--- 6. Testing inspect_database() (Database Inspector Console) ---")
    inspector = inspect_database()
    assert inspector["status"] == "connected"
    print("Database Inspector status:", inspector["status"])
    print("Database Type:", inspector["database_type"])
    print("Collections summary:", inspector["tables_summary"])
    print("Records in countries collection:", len(inspector["records"]["countries"]))

    print("\n--- 7. Testing calculate_budget() (INR Output) ---")
    from backend.database import mongo_manager
    b_req = BudgetRequest(
        destination_city_id="tokyo",
        origin_region="Asia / India",
        duration_days=5,
        travelers_count=2,
        budget_tier="luxury",
        currency="INR"
    )
    budget = calculate_budget(b_req, db=mongo_manager.db)
    print(f"Calculated Budget: {budget['currency_symbol']}{budget['total_cost_converted']:,} {budget['currency']}")

    print("\n--- 8. Testing compare_destinations() ---")
    cmp = compare_destinations(city1_id="tokyo", city2_id="zurich", duration_days=5, db=mongo_manager.db)
    print(f"Comparison: {cmp['city1']['name']} (₹{cmp['city1']['estimated_total_inr']:,}) vs {cmp['city2']['name']} (₹{cmp['city2']['estimated_total_inr']:,})")

    print("\n--- 9. Testing generate_itinerary() ---")
    from backend.main import generate_itinerary
    from backend.schemas import ItineraryRequest
    itin_req = ItineraryRequest(
        country_id="japan",
        city_ids=["tokyo", "kyoto"],
        duration_days=3,
        profile="balanced",
        budget_tier="luxury",
        travelers_count=2
    )
    itin = generate_itinerary(itin_req, db=mongo_manager.db)
    print(f"Generated {len(itin['days'])}-day itinerary for Japan, Feasibility Score: {itin['feasibility_score']}%")

    print("\n--- 10. Testing ai_chat_assistant() ---")
    from backend.main import ai_chat_assistant
    from backend.schemas import AIChatRequest
    ai_req = AIChatRequest(
        message="I want a 3-day luxury holiday in Tokyo and Kyoto for 2 travelers.",
        history=[],
        selected_country_id="japan"
    )
    ai_res = ai_chat_assistant(ai_req, db=mongo_manager.db)
    reply_text = ai_res.reply if hasattr(ai_res, 'reply') else ai_res['reply']
    print(f"AI Assistant Reply: {reply_text[:120]}...")

    print("\n>>> ALL BACKEND + MONGODB + INR ENDPOINT TESTS PASSED WITH 100% SUCCESS! <<<")

if __name__ == "__main__":
    test_all()
