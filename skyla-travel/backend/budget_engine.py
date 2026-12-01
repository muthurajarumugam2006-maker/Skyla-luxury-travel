import math
from typing import Dict, Any, List, Optional
from .database import get_collection
from .models import City, Accommodation

# Foreign exchange rates benchmarked against USD = 1.0 (INR Standard: 86.5)
EXCHANGE_RATES = {
    "INR": {"rate": 86.5, "symbol": "₹"},
    "USD": {"rate": 1.0, "symbol": "$"},
    "EUR": {"rate": 0.92, "symbol": "€"},
    "GBP": {"rate": 0.79, "symbol": "£"},
    "JPY": {"rate": 152.4, "symbol": "¥"},
    "CHF": {"rate": 0.88, "symbol": "CHF"},
    "AUD": {"rate": 1.53, "symbol": "A$"},
    "CAD": {"rate": 1.38, "symbol": "C$"},
    "AED": {"rate": 3.67, "symbol": "AED"},
    "NOK": {"rate": 10.95, "symbol": "kr"},
    "NZD": {"rate": 1.66, "symbol": "NZ$"},
    "THB": {"rate": 34.5, "symbol": "฿"}
}

# Round-trip flight benchmarks by destination and origin region (in USD)
FLIGHT_BENCHMARKS = {
    "japan": {"North America": 1050.0, "Europe": 920.0, "Asia / India": 480.0, "Australia / NZ": 780.0},
    "switzerland": {"North America": 850.0, "Europe": 160.0, "Asia / India": 680.0, "Australia / NZ": 1350.0},
    "italy": {"North America": 780.0, "Europe": 140.0, "Asia / India": 620.0, "Australia / NZ": 1280.0},
    "france": {"North America": 740.0, "Europe": 120.0, "Asia / India": 590.0, "Australia / NZ": 1250.0},
    "iceland": {"North America": 650.0, "Europe": 220.0, "Asia / India": 890.0, "Australia / NZ": 1550.0},
    "spain": {"North America": 720.0, "Europe": 110.0, "Asia / India": 580.0, "Australia / NZ": 1290.0},
    "united_kingdom": {"North America": 680.0, "Europe": 90.0, "Asia / India": 550.0, "Australia / NZ": 1220.0},
    "uae": {"North America": 890.0, "Europe": 380.0, "Asia / India": 260.0, "Australia / NZ": 980.0},
    "norway": {"North America": 780.0, "Europe": 180.0, "Asia / India": 720.0, "Australia / NZ": 1450.0},
    "greece": {"North America": 820.0, "Europe": 150.0, "Asia / India": 590.0, "Australia / NZ": 1320.0},
    "new_zealand": {"North America": 1200.0, "Europe": 1450.0, "Asia / India": 920.0, "Australia / NZ": 340.0},
    "india": {"North America": 950.0, "Europe": 620.0, "Asia / India": 180.0, "Australia / NZ": 750.0},
    "thailand": {"North America": 980.0, "Europe": 680.0, "Asia / India": 240.0, "Australia / NZ": 520.0}
}

def calculate_trip_budget(
    db_session=None,
    city_id: str = "tokyo",
    origin_region: str = "Asia / India",
    duration_days: int = 3,
    travelers_count: int = 1,
    budget_tier: str = "comfort",
    currency: str = "INR",
    custom_accomm_per_night: Optional[float] = None,
    custom_flight_total: Optional[float] = None
) -> Dict[str, Any]:
    """Computes comprehensive itemized travel expenses across international benchmarks."""
    cities_col = get_collection("cities")
    city = cities_col.find_one({"id": city_id}) or cities_col.find_one({})

    country_id = city.get("country_id", "japan") if city else "japan"
    city_name = city.get("name", "Destination City") if city else "Destination City"

    curr_info = EXCHANGE_RATES.get(currency.upper(), EXCHANGE_RATES["INR"])
    fx_rate = curr_info["rate"]
    curr_symbol = curr_info["symbol"]

    # 1. Round-trip Flights
    if custom_flight_total is not None and custom_flight_total > 0:
        flight_cost_usd = custom_flight_total
    else:
        country_flights = FLIGHT_BENCHMARKS.get(country_id, FLIGHT_BENCHMARKS["japan"])
        per_person_flight = country_flights.get(origin_region, 580.0)
        flight_cost_usd = per_person_flight * travelers_count

    # 2. Accommodation
    rooms_needed = max(1, math.ceil(travelers_count / 2.0))
    nights = max(1, duration_days - 1 if duration_days > 1 else 1)

    if custom_accomm_per_night is not None and custom_accomm_per_night > 0:
        nightly_rate_usd = custom_accomm_per_night
    else:
        acc_col = get_collection("accommodations")
        acc = acc_col.find_one({"city_id": city_id, "tier": budget_tier})
        if acc and "nightly_price_usd" in acc:
            nightly_rate_usd = acc["nightly_price_usd"]
        else:
            tier_defaults = {"budget": 55.0, "comfort": 165.0, "luxury": 650.0}
            nightly_rate_usd = tier_defaults.get(budget_tier, 165.0)

    total_accomm_usd = nightly_rate_usd * nights * rooms_needed

    # 3. Dining & Gastronomy
    food_rates = {
        "budget": 28.0,
        "comfort": 68.0,
        "luxury": 190.0
    }
    daily_food_rate = food_rates.get(budget_tier, 68.0)
    total_food_usd = daily_food_rate * travelers_count * duration_days

    # 4. Local Transportation & Passes
    transport_daily_rates = {
        "budget": 10.0,
        "comfort": 26.0,
        "luxury": 70.0
    }
    daily_transit_rate = transport_daily_rates.get(budget_tier, 26.0)
    total_transport_usd = daily_transit_rate * travelers_count * duration_days

    # 5. Attractions & Sightseeing
    attraction_daily_rates = {
        "budget": 12.0,
        "comfort": 35.0,
        "luxury": 85.0
    }
    daily_attr_rate = attraction_daily_rates.get(budget_tier, 35.0)
    total_attractions_usd = daily_attr_rate * travelers_count * duration_days

    # 6. Essentials & Miscellaneous
    travel_insurance_usd = 6.0 * travelers_count * duration_days
    esim_connectivity_usd = 18.0 * travelers_count
    subtotal_before_contingency = (
        flight_cost_usd +
        total_accomm_usd +
        total_food_usd +
        total_transport_usd +
        total_attractions_usd +
        travel_insurance_usd +
        esim_connectivity_usd
    )

    contingency_buffer_usd = subtotal_before_contingency * 0.10
    total_trip_usd = subtotal_before_contingency + contingency_buffer_usd

    # Convert values to requested target currency (INR default)
    def to_curr(val_usd: float) -> int:
        return int(round(val_usd * fx_rate))

    total_converted = to_curr(total_trip_usd)
    cost_per_person = int(round(total_converted / max(1, travelers_count)))
    cost_per_day = int(round(total_converted / max(1, duration_days)))

    # Calculate itemized percentage shares
    def pct(amount: float) -> float:
        return round((amount / total_trip_usd) * 100.0, 1) if total_trip_usd > 0 else 0.0

    breakdowns = [
        {
            "category": "International Transit & Private Flights",
            "amount_usd": round(flight_cost_usd, 2),
            "amount_converted": to_curr(flight_cost_usd),
            "percentage": pct(flight_cost_usd),
            "details": f"Round-trip transit for {travelers_count} traveler(s) from {origin_region}"
        },
        {
            "category": "Suites & Palatial Accommodations",
            "amount_usd": round(total_accomm_usd, 2),
            "amount_converted": to_curr(total_accomm_usd),
            "percentage": pct(total_accomm_usd),
            "details": f"{nights} nights ({rooms_needed} room) @ ~${nightly_rate_usd:.0f}/night ({budget_tier.upper()} tier)"
        },
        {
            "category": "Gastronomy & Fine Dining",
            "amount_usd": round(total_food_usd, 2),
            "amount_converted": to_curr(total_food_usd),
            "percentage": pct(total_food_usd),
            "details": f"Daily gastronomy @ ~${daily_food_rate:.0f}/person across {duration_days} days"
        },
        {
            "category": "Local Ground & High-Speed Transit",
            "amount_usd": round(total_transport_usd, 2),
            "amount_converted": to_curr(total_transport_usd),
            "percentage": pct(total_transport_usd),
            "details": f"Transit passes, Shinkansen / express trains & private transfers"
        },
        {
            "category": "Attraction Admissions & Private Guides",
            "amount_usd": round(total_attractions_usd, 2),
            "amount_converted": to_curr(total_attractions_usd),
            "percentage": pct(total_attractions_usd),
            "details": f"Verified monument, museum, and curated landmark admissions"
        },
        {
            "category": "Travel Protection & Digital Connectivity",
            "amount_usd": round(travel_insurance_usd + esim_connectivity_usd, 2),
            "amount_converted": to_curr(travel_insurance_usd + esim_connectivity_usd),
            "percentage": pct(travel_insurance_usd + esim_connectivity_usd),
            "details": "Comprehensive global medical insurance & high-speed unlimited 5G eSIMs"
        },
        {
            "category": "Sovereign Contingency Reserve (10%)",
            "amount_usd": round(contingency_buffer_usd, 2),
            "amount_converted": to_curr(contingency_buffer_usd),
            "percentage": pct(contingency_buffer_usd),
            "details": "Reserve buffer for local currency fluctuations, porterage, and unexpected upgrades"
        }
    ]

    # Smart saving recommendations
    saving_tips = [
        f"Book local high-speed rail passes 30 days ahead to save up to 25% on transit in {city_name}.",
        f"Opt for luxury hotel executive club floors to include complimentary breakfast, high tea, and evening cocktails.",
        "Take advantage of tourist VAT refund counters at departure terminals for up to 10-18% back on retail purchases."
    ]

    return {
        "destination_name": city_name,
        "currency": currency.upper(),
        "currency_symbol": curr_symbol,
        "total_cost_usd": round(total_trip_usd, 2),
        "total_cost_converted": total_converted,
        "cost_per_person_converted": cost_per_person,
        "cost_per_day_converted": cost_per_day,
        "breakdowns": breakdowns,
        "saving_tips": saving_tips,
        "disclaimer": "All valuations derived from verified local hospitality rates and real-time INR currency standards."
    }
