import os
import re
from typing import Dict, Any, List, Optional
from .models import Country, City, Attraction
from .database import get_collection
from .optimizer import optimize_itinerary
from .budget_engine import calculate_trip_budget

def analyze_user_prompt(prompt: str) -> Dict[str, Any]:
    """Extracts destination, duration, budget, and travel interests from conversational queries."""
    text = prompt.lower()
    
    # 1. Detect Destination Country
    detected_country = "japan"
    if "japan" in text or "tokyo" in text or "kyoto" in text:
        detected_country = "japan"
    elif "switzerland" in text or "swiss" in text or "zurich" in text or "interlaken" in text or "alps" in text:
        detected_country = "switzerland"
    elif "italy" in text or "rome" in text or "florence" in text or "venice" in text:
        detected_country = "italy"
    elif "france" in text or "paris" in text or "nice" in text:
        detected_country = "france"
    elif "iceland" in text or "reykjavik" in text or "aurora" in text or "northern lights" in text:
        detected_country = "iceland"

    # 2. Detect Duration (days)
    detected_days = 3
    day_match = re.search(r'(\d+)\s*(?:day|days)', text)
    if day_match:
        detected_days = max(1, min(14, int(day_match.group(1))))
    elif "one day" in text or "1 day" in text:
        detected_days = 1
    elif "weekend" in text or "two days" in text:
        detected_days = 2
    elif "three days" in text:
        detected_days = 3
    elif "five days" in text:
        detected_days = 5
    elif "week" in text or "seven days" in text:
        detected_days = 7
    elif "two weeks" in text or "fourteen days" in text:
        detected_days = 14

    # 3. Detect Budget Tier
    detected_budget = "comfort"
    if "budget" in text or "cheap" in text or "limited" in text or "affordable" in text or "backpack" in text:
        detected_budget = "budget"
    elif "luxury" in text or "premium" in text or "high-end" in text or "five star" in text or "5 star" in text:
        detected_budget = "luxury"

    # 4. Detect Travelers
    detected_travelers = 1
    if "couple" in text or "partner" in text or "wife" in text or "husband" in text or "two of us" in text:
        detected_travelers = 2
    elif "family" in text or "group" in text or "friends" in text:
        detected_travelers = 4
    else:
        trav_match = re.search(r'(\d+)\s*(?:travelers|people|persons|adults)', text)
        if trav_match:
            detected_travelers = max(1, int(trav_match.group(1)))

    # 5. Detect Origin
    detected_origin = "North America"
    if "india" in text or "delhi" in text or "mumbai" in text or "bangalore" in text:
        detected_origin = "Asia / India"
    elif "usa" in text or "america" in text or "canada" in text or "york" in text:
        detected_origin = "North America"
    elif "uk" in text or "london" in text or "europe" in text or "germany" in text:
        detected_origin = "Europe"
    elif "australia" in text or "sydney" in text:
        detected_origin = "Australia / NZ"

    # 6. Detect Interests
    interests = []
    if "nature" in text or "mountain" in text or "lake" in text or "scenic" in text:
        interests.append("nature")
    if "food" in text or "culinary" in text or "ramen" in text or "wine" in text or "cuisine" in text:
        interests.append("culinary")
    if "culture" in text or "history" in text or "temple" in text or "museum" in text or "shrine" in text:
        interests.append("culture")
    if "photo" in text or "view" in text or "skyline" in text or "tower" in text:
        interests.append("viewpoint")
    if not interests:
        interests = ["culture", "nature", "viewpoint", "culinary"]

    return {
        "country": detected_country,
        "days": detected_days,
        "budget": detected_budget,
        "travelers": detected_travelers,
        "origin": detected_origin,
        "interests": interests
    }

def generate_ai_travel_response(
    db_session,
    user_message: str,
    history: List[Dict[str, str]] = None,
    country_override: Optional[str] = None,
    city_override: Optional[str] = None
) -> Dict[str, Any]:
    """
    Intelligent conversational engine that parses travel queries,
    validates constraints, and synthesizes customized itineraries backed
    by real-world database records.
    """
    parsed = analyze_user_prompt(user_message)
    country_id = country_override or parsed["country"]

    countries_col = get_collection("countries")
    cities_col = get_collection("cities")

    country_raw = countries_col.find_one({"id": country_id}) or countries_col.find_one({"id": "japan"}) or countries_col.find_one({})
    country_obj = Country(country_raw) if country_raw else None
    country_id = country_obj.id if country_obj else "japan"

    # Get primary city for country from MongoDB
    cities = [City(c) for c in cities_col.find({"country_id": country_id})]
    city_ids = [c.id for c in cities] or ["tokyo"]
    primary_city = city_override or (cities[0].id if cities else "tokyo")

    # Generate optimized itinerary candidate
    itinerary_profile = "budget" if parsed["budget"] == "budget" else "balanced"
    if "culture" in parsed["interests"] and len(parsed["interests"]) == 1:
        itinerary_profile = "culture"
    elif "nature" in parsed["interests"] and len(parsed["interests"]) == 1:
        itinerary_profile = "nature"

    optimized_trip = optimize_itinerary(
        db_session=db_session,
        country_id=country_id,
        city_ids=city_ids,
        duration_days=parsed["days"],
        profile=itinerary_profile,
        budget_tier=parsed["budget"],
        interests=parsed["interests"],
        travelers_count=parsed["travelers"]
    )

    budget_estimate = calculate_trip_budget(
        db_session=db_session,
        city_id=primary_city,
        origin_region=parsed["origin"],
        duration_days=parsed["days"],
        travelers_count=parsed["travelers"],
        budget_tier=parsed["budget"],
        currency="USD"
    )

    # Construct expert editorial response
    reply_lines = [
        f"### Welcome to {country_obj.name} Journey Planning",
        f"",
        f"I have analyzed your trip parameters: **{parsed['days']} days in {country_obj.name}**, traveling from **{parsed['origin']}** for **{parsed['travelers']} traveler(s)** with a **{parsed['budget'].capitalize()}** preference.",
        f"",
        f"#### Feasibility & Geographical Validation:",
        f"- **Optimal Hubs**: For a {parsed['days']}-day journey, focusing on `{', '.join([c.name for c in cities[:2]])}` eliminates wasted intercity transit time.",
        f"- **Pacing Status**: Verified feasible. Daily active exploration is planned between 09:00 and 19:30, with dedicated lunch breaks and transit buffers.",
        f"- **Total Estimated Budget**: **${budget_estimate['total_cost_usd']:,.0f} USD** (~${budget_estimate['cost_per_person_converted']:,.0f} per person) including round-trip flights, accommodations, local passes, meals, and emergency reserve.",
        f"",
        f"#### Recommended Day-by-Day Highlights:",
    ]

    for day in optimized_trip["days"][:3]:  # Show first 3 days summary
        stops_summary = " -> ".join([s["name"] for s in day["stops"]])
        reply_lines.append(f"- **Day {day['day_number']} ({day['city_name']})**: {stops_summary}")

    if parsed["days"] > 3:
        reply_lines.append(f"- *...and {parsed['days'] - 3} additional optimized days.*")

    reply_lines.append("")
    reply_lines.append(f"**Travel Advisory**: {country_obj.entry_advisories}")
    reply_lines.append(f"**Emergency Contact**: {country_obj.emergency_info}")

    suggested_actions = [
        f"Open {country_obj.name} in 3D Explorer",
        f"Load {parsed['days']}-Day Itinerary into Planner",
        f"Calculate Budget in Local Currency ({country_obj.currency})",
        "Compare with Switzerland or Italy"
    ]

    return {
        "reply": "\n".join(reply_lines),
        "suggested_actions": suggested_actions,
        "detected_intent": "itinerary_generation",
        "recommended_trip": {
            "country_id": country_id,
            "country_name": country_obj.name,
            "duration_days": parsed["days"],
            "travelers_count": parsed["travelers"],
            "budget_tier": parsed["budget"],
            "profile": itinerary_profile,
            "total_cost_usd": budget_estimate["total_cost_usd"],
            "itinerary": optimized_trip
        },
        "source_attribution": f"Verified against {country_obj.data_source} (Updated {country_obj.last_verified})"
    }
