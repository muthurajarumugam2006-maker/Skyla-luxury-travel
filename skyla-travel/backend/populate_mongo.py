import sqlite3
import json
import os
from backend.database import mongo_manager

DB_PATH = os.path.join(os.path.dirname(__file__), "skyla.db")

def migrate_to_mongo():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()

    tables = ["countries", "cities", "attractions", "accommodations", "food_options", "transport_options", "saved_trips"]
    total_migrated = {}

    for table in tables:
        try:
            cursor.execute(f"SELECT * FROM {table}")
            rows = cursor.fetchall()
            col = mongo_manager.get_collection(table)
            
            # Clear collection to re-seed cleanly
            col.drop()

            records = []
            for row in rows:
                d = dict(row)
                d["_id"] = d.get("id") or str(d.get("rowid", ""))
                # Add Indian Rupee (INR) converted fields to all prices for direct inspection
                if "ticket_price_usd" in d:
                    d["ticket_price_inr"] = round(d["ticket_price_usd"] * 86.5)
                if "nightly_price_usd" in d:
                    d["nightly_price_inr"] = round(d["nightly_price_usd"] * 86.5)
                if "avg_meal_price_usd" in d:
                    d["avg_meal_price_inr"] = round(d["avg_meal_price_usd"] * 86.5)
                if "cost_usd" in d:
                    d["cost_inr"] = round(d["cost_usd"] * 86.5)
                if "daily_cost_budget" in d:
                    d["daily_cost_budget_inr"] = round(d["daily_cost_budget"] * 86.5)
                    d["daily_cost_comfort_inr"] = round(d["daily_cost_comfort"] * 86.5)
                    d["daily_cost_luxury_inr"] = round(d["daily_cost_luxury"] * 86.5)
                if "total_budget_usd" in d:
                    d["total_budget_inr"] = round(d["total_budget_usd"] * 86.5)

                records.append(d)

            if records:
                col.insert_many(records)
            total_migrated[table] = len(records)
        except Exception as e:
            total_migrated[table] = f"Error: {e}"

    conn.close()
    print("Migration to MongoDB Complete:", total_migrated)
    return total_migrated

if __name__ == "__main__":
    migrate_to_mongo()
