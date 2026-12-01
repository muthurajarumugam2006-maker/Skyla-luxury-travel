import unittest
import datetime
from .database import Base, engine, SessionLocal
from .models import Country, City, Attraction
from .seed_data import seed_database
from .optimizer import haversine_distance_km, solve_tsp_2opt, optimize_itinerary, score_attraction
from .budget_engine import calculate_trip_budget, EXCHANGE_RATES

class TestTravelOptimizer(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        seed_database()
        cls.db = SessionLocal()

    @classmethod
    def tearDownClass(cls):
        cls.db.close()

    def test_haversine_distance(self):
        # Tokyo Station (approx 35.6812, 139.7671) to Senso-ji (35.7148, 139.7967)
        dist = haversine_distance_km(35.6812, 139.7671, 35.7148, 139.7967)
        self.assertGreater(dist, 3.5)
        self.assertLess(dist, 5.5)

    def test_tsp_2opt_route_ordering(self):
        # Fetch Tokyo attractions
        tokyo_attrs = self.db.query(Attraction).filter(Attraction.city_id == "tokyo").all()
        self.assertGreaterEqual(len(tokyo_attrs), 4)

        ordered = solve_tsp_2opt(tokyo_attrs)
        self.assertEqual(len(ordered), len(tokyo_attrs))

        # Check total distance
        total_dist = 0.0
        for i in range(len(ordered) - 1):
            total_dist += haversine_distance_km(
                ordered[i].latitude, ordered[i].longitude,
                ordered[i+1].latitude, ordered[i+1].longitude
            )
        self.assertGreater(total_dist, 0.0)

    def test_one_day_itinerary_feasibility(self):
        result = optimize_itinerary(
            db_session=self.db,
            country_id="japan",
            city_ids=["tokyo"],
            duration_days=1,
            start_date_str="2026-11-02",  # Monday
            start_time_str="09:00",
            profile="balanced",
            budget_tier="comfort",
            travelers_count=2
        )
        self.assertEqual(result["total_days"], 1)
        self.assertEqual(len(result["days"]), 1)
        day1 = result["days"][0]
        self.assertGreaterEqual(len(day1["stops"]), 2)
        self.assertIsNotNone(day1["lunch"])
        self.assertIsNotNone(day1["dinner"])
        self.assertGreaterEqual(result["feasibility_score"], 60.0)

    def test_multi_day_itinerary(self):
        result = optimize_itinerary(
            db_session=self.db,
            country_id="japan",
            city_ids=["tokyo", "kyoto"],
            duration_days=3,
            start_date_str="2026-11-01",
            profile="culture",
            budget_tier="comfort",
            travelers_count=1
        )
        self.assertEqual(result["total_days"], 3)
        self.assertEqual(len(result["days"]), 3)
        # Check that both Tokyo and Kyoto appear in itinerary
        city_names = {d["city_name"] for d in result["days"]}
        self.assertIn("Tokyo", city_names)
        self.assertIn("Kyoto", city_names)

    def test_budget_engine_calculation(self):
        budget = calculate_trip_budget(
            db_session=self.db,
            city_id="tokyo",
            origin_region="North America",
            duration_days=5,
            travelers_count=2,
            budget_tier="comfort",
            currency="USD"
        )
        self.assertEqual(budget["destination_name"], "Tokyo")
        self.assertEqual(budget["travelers_count"], 2)
        self.assertEqual(budget["duration_days"], 5)
        self.assertGreater(budget["total_cost_usd"], 2000.0)
        self.assertEqual(len(budget["breakdowns"]), 7)

    def test_budget_currency_conversion(self):
        budget_jpy = calculate_trip_budget(
            db_session=self.db,
            city_id="tokyo",
            duration_days=3,
            travelers_count=1,
            budget_tier="budget",
            currency="JPY"
        )
        self.assertEqual(budget_jpy["currency"], "JPY")
        self.assertEqual(budget_jpy["currency_symbol"], "¥")
        self.assertAlmostEqual(budget_jpy["exchange_rate"], EXCHANGE_RATES["JPY"]["rate"], delta=0.1)
        self.assertGreater(budget_jpy["total_cost_converted"], 100000.0)

if __name__ == "__main__":
    unittest.main()
