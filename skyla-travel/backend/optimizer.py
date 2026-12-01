import math
import datetime
from typing import List, Dict, Any, Optional, Tuple
from .models import Attraction, City, FoodOption
from .database import get_collection

def haversine_distance_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Calculate the great-circle distance between two points on the Earth in kilometers."""
    R = 6371.0 # Earth's mean radius in km
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (math.sin(dlat / 2) ** 2 +
         math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) *
         math.sin(dlon / 2) ** 2)
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c

def estimate_transit_time_minutes(dist_km: float) -> Tuple[int, str]:
    """
    Estimate realistic travel time between two urban attractions based on distance.
    Returns (duration_minutes, mode_description).
    """
    if dist_km < 0.1:
        return 3, "Short walk (immediate vicinity)"
    elif dist_km < 1.4:
        # Walking at 4.5 km/h plus pedestrian wait lights
        walk_mins = int(math.ceil((dist_km / 4.5) * 60)) + 3
        return walk_mins, f"Scenic walk ({dist_km:.1f} km)"
    elif dist_km < 6.0:
        # Metro/tram: average speed 22 km/h plus 8-min station access & waiting
        metro_mins = int(math.ceil((dist_km / 22.0) * 60)) + 8
        return metro_mins, f"City Metro / Tram ({dist_km:.1f} km)"
    else:
        # Rapid rail / suburban transit: 35 km/h plus 12-min transfer buffer
        transit_mins = int(math.ceil((dist_km / 35.0) * 60)) + 12
        return transit_mins, f"Express Rail / Transit ({dist_km:.1f} km)"

def minutes_to_time_str(total_minutes: int) -> str:
    """Convert minutes from midnight to HH:MM string."""
    h = (total_minutes // 60) % 24
    m = total_minutes % 60
    return f"{h:02d}:{m:02d}"

def time_str_to_minutes(time_str: str) -> int:
    """Convert HH:MM string to minutes from midnight."""
    try:
        parts = time_str.split(":")
        return int(parts[0]) * 60 + int(parts[1])
    except Exception:
        return 9 * 60  # default 09:00

def score_attraction(
    attr: Attraction,
    profile: str,
    user_interests: List[str],
    budget_tier: str,
    interest_weight: float = 0.30,
    rating_weight: float = 0.15,
    uniqueness_weight: float = 0.20,
    budget_weight: float = 0.15,
    route_weight: float = 0.20
) -> float:
    """
    Computes an attraction fitness score based on user profile and weights:
    Score = InterestMatch * 0.30 + UserRating * 0.15 + Uniqueness * 0.20 + BudgetSuitability * 0.15 + RouteConvenience * 0.20
    """
    # 1. Interest match (0.0 to 1.0)
    interest_match = 0.5
    if user_interests and attr.category in user_interests:
        interest_match = 1.0
    elif profile == "culture" and attr.category in ["culture", "architecture"]:
        interest_match = 1.0
    elif profile == "nature" and attr.category in ["nature", "viewpoint"]:
        interest_match = 1.0
    elif profile == "budget" and attr.ticket_price_usd <= 10.0:
        interest_match = 0.9

    # 2. Rating (normalized 0.0 to 1.0 from 3.0-5.0 scale)
    norm_rating = max(0.0, min(1.0, (attr.rating - 3.0) / 2.0))

    # 3. Uniqueness (0.0 to 1.0)
    uniqueness = attr.uniqueness_score or 0.85

    # 4. Budget suitability (0.0 to 1.0)
    if budget_tier == "budget":
        budget_suitability = 1.0 if attr.ticket_price_usd == 0 else max(0.2, 1.0 - (attr.ticket_price_usd / 40.0))
    elif budget_tier == "luxury":
        budget_suitability = 1.0
    else:  # comfort
        budget_suitability = max(0.4, 1.0 - (attr.ticket_price_usd / 80.0))

    # 5. Base Route convenience baseline
    route_convenience = 0.8

    score = (
        interest_match * interest_weight +
        norm_rating * rating_weight +
        uniqueness * uniqueness_weight +
        budget_suitability * budget_weight +
        route_convenience * route_weight
    )
    return score

def solve_tsp_2opt(attractions: List[Attraction]) -> List[Attraction]:
    """
    Orders a set of attractions using Nearest Neighbor initialization
    followed by 2-Opt local search improvement to minimize total transit distance.
    """
    n = len(attractions)
    if n <= 2:
        return attractions

    # 1. Nearest Neighbor heuristic starting at first attraction
    visited = [False] * n
    route_indices = [0]
    visited[0] = True

    for _ in range(n - 1):
        curr_idx = route_indices[-1]
        curr_attr = attractions[curr_idx]
        best_next = -1
        min_dist = float("inf")

        for next_idx in range(n):
            if not visited[next_idx]:
                d = haversine_distance_km(
                    curr_attr.latitude, curr_attr.longitude,
                    attractions[next_idx].latitude, attractions[next_idx].longitude
                )
                if d < min_dist:
                    min_dist = d
                    best_next = next_idx

        if best_next != -1:
            visited[best_next] = True
            route_indices.append(best_next)

    # 2. 2-Opt local search optimization
    improved = True
    iterations = 0
    max_iterations = 50

    def calculate_total_distance(indices: List[int]) -> float:
        total = 0.0
        for i in range(len(indices) - 1):
            a1 = attractions[indices[i]]
            a2 = attractions[indices[i + 1]]
            total += haversine_distance_km(a1.latitude, a1.longitude, a2.latitude, a2.longitude)
        return total

    best_distance = calculate_total_distance(route_indices)

    while improved and iterations < max_iterations:
        improved = False
        iterations += 1
        for i in range(1, len(route_indices) - 1):
            for j in range(i + 1, len(route_indices)):
                # Perform 2-opt swap (reverse the sub-route between i and j)
                new_indices = route_indices[:i] + route_indices[i:j+1][::-1] + route_indices[j+1:]
                new_distance = calculate_total_distance(new_indices)
                if new_distance + 1e-4 < best_distance:
                    route_indices = new_indices
                    best_distance = new_distance
                    improved = True
                    break
            if improved:
                break

    return [attractions[idx] for idx in route_indices]

def optimize_itinerary(
    db_session,
    country_id: str,
    city_ids: List[str],
    duration_days: int = 1,
    start_date_str: str = "2026-11-01",
    start_time_str: str = "09:00",
    profile: str = "balanced",
    budget_tier: str = "comfort",
    interests: List[str] = None,
    travelers_count: int = 1
) -> Dict[str, Any]:
    """
    Main Itinerary Engine:
    1. Selects candidate attractions for each city
    2. Filters & scores according to user preferences and profile
    3. Solves route optimization (2-opt TSP) to minimize travel time
    4. Constructs scheduled daily timeline with lunch and dinner stops
    5. Validates opening hours, closure days, and reasonable travel capacity
    """
    if interests is None:
        interests = ["culture", "nature", "viewpoint", "architecture"]

    # Parse starting date
    try:
        current_date = datetime.date.fromisoformat(start_date_str)
    except Exception:
        current_date = datetime.date(2026, 11, 1)

    profile_meta = {
        "balanced": {
            "label": "Best Overall Experience",
            "desc": "Harmonious balance of iconic landmarks, cultural treasures, and relaxed sightseeing.",
            "max_stops_per_day": 3,
            "pace_factor": 1.0
        },
        "budget": {
            "label": "Budget-Friendly Discovery",
            "desc": "Prioritizes free-admission marvels, scenic walks, and authentic local food stalls.",
            "max_stops_per_day": 3,
            "pace_factor": 1.0
        },
        "culture": {
            "label": "Culture & Heritage Focus",
            "desc": "Immerse in ancient temples, historic palaces, and world-class fine art collections.",
            "max_stops_per_day": 3,
            "pace_factor": 1.1
        },
        "nature": {
            "label": "Nature & Scenic Landscapes",
            "desc": "Panoramic viewpoints, pristine gardens, alpine trails, and waterfront beauty.",
            "max_stops_per_day": 3,
            "pace_factor": 1.1
        },
        "relaxed": {
            "label": "Relaxed & Leisurely Journey",
            "desc": "Unhurried exploration with ample time to linger, take coffee breaks, and absorb the atmosphere.",
            "max_stops_per_day": 2,
            "pace_factor": 1.3
        },
        "maximum": {
            "label": "Maximum Exploration Pace",
            "desc": "Optimized high-density routing for ambitious travelers who want to see everything possible.",
            "max_stops_per_day": 4,
            "pace_factor": 0.85
        }
    }

    p_info = profile_meta.get(profile, profile_meta["balanced"])
    max_stops = p_info["max_stops_per_day"]
    pace = p_info["pace_factor"]

    # Retrieve candidate attractions from MongoDB
    attr_col = get_collection("attractions")
    candidate_docs = attr_col.find({"city_id": {"$in": city_ids}})
    if not candidate_docs:
        candidate_docs = attr_col.find()
    candidate_attractions = [Attraction(d) for d in candidate_docs]

    # Score each attraction
    scored_attractions = []
    for attr in candidate_attractions:
        s = score_attraction(attr, profile, interests, budget_tier)
        scored_attractions.append((s, attr))

    # Sort descending by score
    scored_attractions.sort(key=lambda x: x[0], reverse=True)
    available_pool = [attr for _, attr in scored_attractions]

    days_result = []
    used_attraction_ids = set()
    total_transit_distance = 0.0
    total_attractions_count = 0
    total_cost_usd = 0.0

    overall_feasibility_notes = []
    total_feasibility_penalties = 0

    # Build day-by-day itineraries
    for day_idx in range(duration_days):
        day_num = day_idx + 1
        day_date = current_date + datetime.timedelta(days=day_idx)
        day_of_week = day_date.strftime("%A")

        # Pick target city for this day from MongoDB
        active_city_id = city_ids[day_idx % len(city_ids)]
        city_raw = get_collection("cities").find_one({"id": active_city_id}) or get_collection("cities").find_one({})
        city_obj = City(city_raw) if city_raw else None
        city_name = city_obj.name if city_obj else "Destination"

        # Select top candidates for this city that haven't been visited yet
        city_pool = [a for a in available_pool if a.city_id == active_city_id and a.id not in used_attraction_ids]
        if len(city_pool) < max_stops:
            # If not enough left in this city, allow any available or reuse top unique
            city_pool = [a for a in available_pool if a.id not in used_attraction_ids]
            if len(city_pool) < max_stops:
                city_pool = available_pool[:max_stops]

        day_selected = city_pool[:max_stops]
        for a in day_selected:
            used_attraction_ids.add(a.id)

        # Optimize order of stops for this day using 2-opt TSP
        day_ordered = solve_tsp_2opt(day_selected)

        # Build schedule for this day
        start_mins = time_str_to_minutes(start_time_str)
        curr_mins = start_mins
        day_stops = []
        day_transit_km = 0.0
        day_travel_time_mins = 0
        day_feasibility_notes = []
        is_day_feasible = True

        prev_lat = city_obj.latitude if city_obj else day_ordered[0].latitude
        prev_lon = city_obj.longitude if city_obj else day_ordered[0].longitude

        lunch_inserted = False
        lunch_stop = None
        dinner_stop = None

        # Fetch local food options from MongoDB
        local_food_docs = get_collection("food_options").find({"city_id": active_city_id}) or get_collection("food_options").find()
        local_foods = [FoodOption(f) for f in local_food_docs]
        casual_foods = [f for f in local_foods if f.category in ["casual", "street_market"]] or local_foods
        fine_foods = [f for f in local_foods if f.category in ["fine_dining", "casual"]] or local_foods

        for stop_idx, attr in enumerate(day_ordered):
            dist = haversine_distance_km(prev_lat, prev_lon, attr.latitude, attr.longitude)
            transit_mins, transit_mode = estimate_transit_time_minutes(dist)

            day_transit_km += dist
            day_travel_time_mins += transit_mins
            curr_mins += transit_mins

            # Check if lunch break should be inserted around midday (12:15 - 13:30)
            if not lunch_inserted and curr_mins >= 12 * 60 + 15:
                lunch_food = casual_foods[day_idx % len(casual_foods)] if casual_foods else None
                lunch_meal_price = lunch_food.avg_price_usd if lunch_food else 18.0
                lunch_stop = {
                    "meal_type": "lunch",
                    "time": minutes_to_time_str(curr_mins),
                    "duration_minutes": 60,
                    "recommendation": lunch_food.name if lunch_food else "Local Artisan Lunch & Tea",
                    "cuisine": lunch_food.specialty if lunch_food else "Regional specialties",
                    "estimated_cost_usd": lunch_meal_price * travelers_count
                }
                curr_mins += 60
                lunch_inserted = True

            arrival_time_str = minutes_to_time_str(curr_mins)
            visit_mins = int(attr.typical_duration_hours * 60 * pace)
            departure_time_str = minutes_to_time_str(curr_mins + visit_mins)

            # Check opening hours & closure constraints
            warning_msg = None
            if attr.closed_days and day_of_week.lower() in attr.closed_days.lower():
                warning_msg = f"Closed on {day_of_week}s! Alternative schedule or viewing grounds recommended."
                day_feasibility_notes.append(f"{attr.name} is usually closed on {day_of_week}s.")
                total_feasibility_penalties += 15

            open_mins = time_str_to_minutes(attr.open_time)
            close_mins = time_str_to_minutes(attr.close_time)
            if curr_mins < open_mins:
                # Arrived before opening; shift arrival to opening time
                curr_mins = open_mins
                arrival_time_str = minutes_to_time_str(curr_mins)
                departure_time_str = minutes_to_time_str(curr_mins + visit_mins)
            elif curr_mins + (visit_mins // 2) > close_mins:
                warning_msg = f"Closes at {attr.close_time}; visit duration may be abbreviated."
                day_feasibility_notes.append(f"{attr.name} closes at {attr.close_time}.")
                total_feasibility_penalties += 8

            curr_mins += visit_mins

            stop_data = {
                "stop_number": stop_idx + 1,
                "attraction_id": attr.id,
                "name": attr.name,
                "category": attr.category,
                "latitude": attr.latitude,
                "longitude": attr.longitude,
                "arrival_time": arrival_time_str,
                "departure_time": departure_time_str,
                "duration_minutes": visit_mins,
                "transit_time_from_previous_minutes": transit_mins,
                "transit_distance_km": round(dist, 2),
                "transit_mode": transit_mode,
                "ticket_price_usd": attr.ticket_price_usd,
                "tips": attr.tips or "Pre-booking tickets online saves significant queueing time.",
                "warning": warning_msg
            }
            day_stops.append(stop_data)
            prev_lat, prev_lon = attr.latitude, attr.longitude

            total_attractions_count += 1
            total_cost_usd += (attr.ticket_price_usd * travelers_count)

        # Evening Dinner Stop
        dinner_time_mins = max(curr_mins + 20, 19 * 60)
        dinner_food = fine_foods[(day_idx + 1) % len(fine_foods)] if fine_foods else None
        dinner_price = dinner_food.avg_price_usd if dinner_food else 45.0
        dinner_stop = {
            "meal_type": "dinner",
            "time": minutes_to_time_str(dinner_time_mins),
            "duration_minutes": 90,
            "recommendation": dinner_food.name if dinner_food else "Atmospheric Regional Dinner",
            "cuisine": dinner_food.specialty if dinner_food else "Seasonal tasting menu",
            "estimated_cost_usd": dinner_price * travelers_count
        }

        day_end_time_mins = dinner_time_mins + 90
        day_end_time_str = minutes_to_time_str(day_end_time_mins)

        # Check total daily capacity
        active_day_hours = (day_end_time_mins - start_mins) / 60.0
        if active_day_hours > 11.5:
            day_feasibility_notes.append(f"Day spans {active_day_hours:.1f} hours; consider selecting 'Relaxed' pace to reduce fatigue.")
            total_feasibility_penalties += 10
            is_day_feasible = False

        if not day_feasibility_notes:
            day_feasibility_notes.append("Optimal schedule: All venues open, balanced transit, comfortable pacing.")

        day_total_cost = sum(s["ticket_price_usd"] * travelers_count for s in day_stops)
        if lunch_stop:
            day_total_cost += lunch_stop["estimated_cost_usd"]
        if dinner_stop:
            day_total_cost += dinner_stop["estimated_cost_usd"]

        days_result.append({
            "day_number": day_num,
            "date": day_date.isoformat(),
            "day_of_week": day_of_week,
            "title": f"Day {day_num} — Exploring {city_name}",
            "city_name": city_name,
            "stops": day_stops,
            "lunch": lunch_stop,
            "dinner": dinner_stop,
            "total_travel_time_minutes": day_travel_time_mins,
            "total_transit_distance_km": round(day_transit_km, 2),
            "day_start_time": start_time_str,
            "day_end_time": day_end_time_str,
            "is_feasible": is_day_feasible,
            "feasibility_notes": day_feasibility_notes,
            "estimated_cost_usd": round(day_total_cost, 2)
        })

        total_transit_distance += day_transit_km

    # Overall Feasibility Score
    feasibility_score = max(50.0, 100.0 - total_feasibility_penalties)
    if feasibility_score >= 90:
        feasibility_summary = "Flawless Itinerary: Geographically contiguous, realistic walking buffers, and aligned with venue operating hours."
    elif feasibility_score >= 75:
        feasibility_summary = "Very Good Feasibility: Realistic pacing with minor scheduling alerts (e.g. tight closing windows or peak hours)."
    else:
        feasibility_summary = "Moderate Feasibility: Highly ambitious schedule. Consider trimming 1 attraction per day for a more relaxed experience."

    recommendations = [
        "Purchase local contactless transit IC card (e.g. Suica/Pasmo or Swiss Pass) upon arrival for frictionless travel.",
        "Secure timed-entry museum tickets at least 7-14 days in advance during peak travel seasons.",
        "Wear comfortable, broken-in walking shoes as European and Japanese historic quarters involve extensive cobblestones and stairs."
    ]

    return {
        "profile": profile,
        "profile_label": p_info["label"],
        "profile_description": p_info["desc"],
        "country_id": country_id,
        "total_days": duration_days,
        "travelers_count": travelers_count,
        "days": days_result,
        "total_attractions_count": total_attractions_count,
        "total_transit_distance_km": round(total_transit_distance, 2),
        "estimated_total_cost_usd": round(total_cost_usd, 2),
        "feasibility_score": feasibility_score,
        "feasibility_summary": feasibility_summary,
        "recommendations": recommendations
    }
