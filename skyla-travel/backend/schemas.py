from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

class AttractionBase(BaseModel):
    id: str
    city_id: str
    name: str
    category: str
    latitude: float
    longitude: float
    description: str
    typical_duration_hours: float
    open_time: str
    close_time: str
    closed_days: str
    ticket_price_usd: float
    reservation_required: bool
    rating: float
    uniqueness_score: float
    image_url: Optional[str] = None
    tips: Optional[str] = ""
    data_source: str
    last_verified: str

class AccommodationBase(BaseModel):
    id: str
    city_id: str
    name: str
    tier: str
    location: str
    nightly_price_usd: float
    amenities: str
    rating: float
    image_url: Optional[str] = ""
    data_source: str
    last_verified: str

class FoodOptionBase(BaseModel):
    id: str
    city_id: str
    name: str
    category: str
    specialty: str
    avg_price_usd: float
    dietary_options: str
    location: Optional[str] = ""
    data_source: str
    last_verified: str

class TransportOptionBase(BaseModel):
    id: str
    origin: str
    destination: str
    mode: str
    duration_hours: float
    cost_usd: float
    frequency: str
    notes: Optional[str] = ""
    data_source: str
    last_verified: str

class CitySummary(BaseModel):
    id: str
    country_id: str
    name: str
    description: str
    latitude: float
    longitude: float
    climate: str
    recommended_days: int
    transit_info: str
    hero_image: str
    daily_cost_budget: float
    daily_cost_comfort: float
    daily_cost_luxury: float
    data_source: str
    last_verified: str

class CityDetail(CitySummary):
    attractions: List[AttractionBase] = []
    accommodations: List[AccommodationBase] = []
    food_options: List[FoodOptionBase] = []

class CountrySummary(BaseModel):
    id: str
    name: str
    iso_code: str
    capital: str
    currency: str
    currency_symbol: str
    main_languages: str
    timezone_info: str
    climate_summary: str
    seasonal_info: str
    entry_advisories: str
    emergency_info: str
    overview: str
    hero_image: str
    accent_color: str
    data_source: str
    last_verified: str

class CountryDetail(CountrySummary):
    cities: List[CitySummary] = []

class ItineraryRequest(BaseModel):
    country_id: str
    city_ids: List[str]
    duration_days: int = Field(default=1, ge=1, le=14)
    start_date: Optional[str] = "2026-11-01"
    start_time: Optional[str] = "09:00"
    profile: Optional[str] = "balanced"  # balanced, budget, culture, nature, relaxed, maximum
    budget_tier: Optional[str] = "comfort"  # budget, comfort, luxury
    interests: Optional[List[str]] = ["culture", "nature", "viewpoint", "culinary"]
    travelers_count: Optional[int] = 1

class ItineraryStop(BaseModel):
    stop_number: int
    attraction_id: str
    name: str
    category: str
    latitude: float
    longitude: float
    arrival_time: str
    departure_time: str
    duration_minutes: int
    transit_time_from_previous_minutes: int
    transit_distance_km: float
    transit_mode: str
    ticket_price_usd: float
    tips: str
    warning: Optional[str] = None

class ItineraryMeal(BaseModel):
    meal_type: str  # lunch, dinner
    time: str
    duration_minutes: int
    recommendation: str
    cuisine: str
    estimated_cost_usd: float

class ItineraryDay(BaseModel):
    day_number: int
    date: str
    day_of_week: str
    title: str
    city_name: str
    stops: List[ItineraryStop]
    lunch: Optional[ItineraryMeal] = None
    dinner: Optional[ItineraryMeal] = None
    total_travel_time_minutes: int
    total_transit_distance_km: float
    day_start_time: str
    day_end_time: str
    is_feasible: bool
    feasibility_notes: List[str] = []
    estimated_cost_usd: float

class ItineraryResponse(BaseModel):
    profile: str
    profile_label: str
    profile_description: str
    country_id: str
    total_days: int
    travelers_count: int
    days: List[ItineraryDay]
    total_attractions_count: int
    total_transit_distance_km: float
    estimated_total_cost_usd: float
    feasibility_score: float  # 0.0 to 100.0
    feasibility_summary: str
    recommendations: List[str]

class BudgetRequest(BaseModel):
    destination_city_id: str
    origin_region: Optional[str] = "North America"  # North America, Europe, Asia / India, Australia / NZ
    duration_days: int = 3
    travelers_count: int = 1
    budget_tier: str = "comfort"  # budget, comfort, luxury
    currency: Optional[str] = "USD"
    custom_accomm_per_night: Optional[float] = None
    custom_flight_total: Optional[float] = None

class BudgetBreakdown(BaseModel):
    category: str
    amount_usd: float
    amount_converted: float
    currency: str
    percentage: float
    details: str

class BudgetResponse(BaseModel):
    destination_name: str
    currency: str
    currency_symbol: str
    exchange_rate: float
    rate_last_updated: str
    budget_tier: str
    duration_days: int
    travelers_count: int
    breakdowns: List[BudgetBreakdown]
    total_cost_usd: float
    total_cost_converted: float
    cost_per_person_converted: float
    cost_per_day_converted: float
    saving_tips: List[str]
    disclaimer: str

class AIChatRequest(BaseModel):
    message: str
    history: Optional[List[Dict[str, str]]] = []
    selected_country_id: Optional[str] = None
    selected_city_id: Optional[str] = None

class AIChatResponse(BaseModel):
    reply: str
    suggested_actions: List[str]
    detected_intent: Optional[str] = None
    recommended_trip: Optional[Dict[str, Any]] = None
    source_attribution: str = "Skyla Global Intelligence verified data models"

class SaveTripRequest(BaseModel):
    trip_name: str
    destination_country: str
    destination_city: str
    travelers: int = 1
    duration_days: int = 3
    start_date: str = ""
    travel_style: str = "balanced"
    budget_tier: str = "comfort"
    total_budget_usd: float = 0.0
    itinerary_json: str

class SavedTripResponse(BaseModel):
    id: str
    trip_name: str
    destination_country: str
    destination_city: str
    travelers: int
    duration_days: int
    start_date: str
    travel_style: str
    budget_tier: str
    total_budget_usd: float
    itinerary_json: str
    created_at: str

class BookingRequest(BaseModel):
    fullName: str
    email: str
    phone: Optional[str] = ""
    preferredDate: Optional[str] = ""
    transitMode: Optional[str] = ""
    notes: Optional[str] = ""
    confirmationCode: Optional[str] = ""
    destination: Optional[str] = ""

class BookingResponse(BaseModel):
    id: str
    fullName: str
    email: str
    phone: Optional[str] = ""
    preferredDate: Optional[str] = ""
    transitMode: Optional[str] = ""
    notes: Optional[str] = ""
    confirmationCode: str
    destination: Optional[str] = ""
    status: str
    created_at: str
