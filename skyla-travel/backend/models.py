from typing import Dict, Any, List, Optional

class MongoDoc(dict):
    """
    Dual-access dictionary and object wrapper for MongoDB documents.
    Allows dot notation (doc.name, doc.id) and dictionary access (doc['name']).
    """
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for k, v in self.items():
            if isinstance(v, dict) and not isinstance(v, MongoDoc):
                self[k] = MongoDoc(v)

    def __getattr__(self, name: str) -> Any:
        try:
            return self[name]
        except KeyError:
            return None

    def __setattr__(self, name: str, value: Any):
        self[name] = value

    def __delattr__(self, name: str):
        try:
            del self[name]
        except KeyError:
            pass


class Country(MongoDoc):
    __collection__ = "countries"

class City(MongoDoc):
    __collection__ = "cities"

class Attraction(MongoDoc):
    __collection__ = "attractions"

class Accommodation(MongoDoc):
    __collection__ = "accommodations"

class FoodOption(MongoDoc):
    __collection__ = "food_options"

class TransportOption(MongoDoc):
    __collection__ = "transport_options"

class SavedTrip(MongoDoc):
    __collection__ = "saved_trips"
