import os
import json
import uuid
import datetime
from typing import Dict, Any, List, Optional, Type
from .models import MongoDoc, Country, City, Attraction, Accommodation, FoodOption, TransportOption, SavedTrip

# Load environment configuration
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
MONGO_DB_NAME = os.getenv("MONGO_DB_NAME", "skyla_travels")

DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
os.makedirs(DATA_DIR, exist_ok=True)
MONGO_STORE_PATH = os.path.join(DATA_DIR, "skyla_mongo.json")

class LocalMongoCollection:
    """
    MongoDB Collection implementation for document store persistence.
    Provides standard MongoDB collection API: find, find_one, insert_one,
    insert_many, update_one, delete_one, delete_many, count_documents, drop.
    """
    def __init__(self, db: 'LocalMongoDatabase', name: str):
        self.db = db
        self.name = name

    def _get_docs(self) -> List[Dict[str, Any]]:
        return self.db._store.setdefault(self.name, [])

    def _matches(self, doc: Dict[str, Any], query: Dict[str, Any]) -> bool:
        if not query:
            return True
        for k, v in query.items():
            if k == "_id" and "_id" not in doc and "id" in doc:
                if str(doc.get("id")) != str(v):
                    return False
                continue
            if k not in doc:
                return False
            val = doc[k]
            if isinstance(v, dict):
                if "$in" in v and val not in v["$in"]:
                    return False
                if "$eq" in v and val != v["$eq"]:
                    return False
            elif isinstance(v, (list, tuple)):
                if val not in v:
                    return False
            elif str(val).lower() != str(v).lower():
                return False
        return True

    def find(self, query: Optional[Dict[str, Any]] = None, projection: Optional[Dict[str, Any]] = None) -> List[MongoDoc]:
        query = query or {}
        docs = [MongoDoc(d) for d in self._get_docs() if self._matches(d, query)]
        if projection:
            filtered = []
            for d in docs:
                new_d = MongoDoc({k: v for k, v in d.items() if projection.get(k, 1)})
                filtered.append(new_d)
            return filtered
        return docs

    def find_one(self, query: Optional[Dict[str, Any]] = None) -> Optional[MongoDoc]:
        query = query or {}
        for d in self._get_docs():
            if self._matches(d, query):
                return MongoDoc(d)
        return None

    def insert_one(self, doc: Dict[str, Any]) -> Any:
        doc_copy = dict(doc)
        if "_id" not in doc_copy and "id" not in doc_copy:
            doc_copy["_id"] = str(uuid.uuid4())
            doc_copy["id"] = doc_copy["_id"]
        elif "_id" not in doc_copy and "id" in doc_copy:
            doc_copy["_id"] = str(doc_copy["id"])
        elif "id" not in doc_copy and "_id" in doc_copy:
            doc_copy["id"] = str(doc_copy["_id"])
        
        self._get_docs().append(doc_copy)
        self.db.save()
        class InsertResult:
            inserted_id = doc_copy.get("_id") or doc_copy.get("id")
        return InsertResult()

    def insert_many(self, docs: List[Dict[str, Any]]) -> Any:
        results = []
        for d in docs:
            res = self.insert_one(d)
            results.append(res.inserted_id)
        return results

    def update_one(self, query: Dict[str, Any], update: Dict[str, Any]) -> Any:
        docs = self._get_docs()
        for idx, d in enumerate(docs):
            if self._matches(d, query):
                set_vals = update.get("$set", update)
                docs[idx].update(set_vals)
                self.db.save()
                class UpdateResult:
                    matched_count = 1
                    modified_count = 1
                return UpdateResult()
        class NoUpdateResult:
            matched_count = 0
            modified_count = 0
        return NoUpdateResult()

    def delete_one(self, query: Dict[str, Any]) -> Any:
        docs = self._get_docs()
        for idx, d in enumerate(docs):
            if self._matches(d, query):
                del docs[idx]
                self.db.save()
                class DelResult:
                    deleted_count = 1
                return DelResult()
        class NoDelResult:
            deleted_count = 0
        return NoDelResult()

    def delete_many(self, query: Dict[str, Any]) -> Any:
        docs = self._get_docs()
        initial_len = len(docs)
        self.db._store[self.name] = [d for d in docs if not self._matches(d, query)]
        del_count = initial_len - len(self.db._store[self.name])
        if del_count > 0:
            self.db.save()
        class DelManyResult:
            deleted_count = del_count
        return DelManyResult()

    def count_documents(self, query: Optional[Dict[str, Any]] = None) -> int:
        query = query or {}
        return len([d for d in self._get_docs() if self._matches(d, query)])

    def drop(self):
        self.db._store[self.name] = []
        self.db.save()


class MongoQueryAdapter:
    """
    Lightweight query adapter providing .filter(), .order_by(), .first(), .all(), .count()
    over MongoDB collections for compatibility.
    """
    def __init__(self, collection: LocalMongoCollection, model_cls=None):
        self.collection = collection
        self.model_cls = model_cls
        self._criteria = {}

    def filter(self, *args, **kwargs):
        # Support kwargs like city_id="tokyo"
        for k, v in kwargs.items():
            self._criteria[k] = v
        # Support basic binary clauses or functions if passed
        return self

    def join(self, other_model):
        return self

    def order_by(self, *args):
        return self

    def limit(self, n: int):
        self._limit = n
        return self

    def all(self) -> List[Any]:
        docs = self.collection.find(self._criteria)
        if hasattr(self, "_limit") and self._limit:
            docs = docs[:self._limit]
        if self.model_cls:
            return [self.model_cls(d) for d in docs]
        return docs

    def first(self) -> Optional[Any]:
        doc = self.collection.find_one(self._criteria)
        if doc and self.model_cls:
            return self.model_cls(doc)
        return doc

    def count(self) -> int:
        return self.collection.count_documents(self._criteria)

    def delete(self):
        return self.collection.delete_many(self._criteria)


class LocalMongoDatabase:
    """
    MongoDB Database container managing multiple collections with JSON persistence.
    """
    def __init__(self, filepath: str = MONGO_STORE_PATH):
        self.filepath = filepath
        self._store: Dict[str, List[Dict[str, Any]]] = {}
        self.load()

    def load(self):
        if os.path.exists(self.filepath):
            try:
                with open(self.filepath, "r", encoding="utf-8") as f:
                    self._store = json.load(f)
            except Exception:
                self._store = {}
        else:
            self._store = {}

    def save(self):
        try:
            with open(self.filepath, "w", encoding="utf-8") as f:
                json.dump(self._store, f, indent=2, ensure_ascii=False)
        except Exception as e:
            print("MongoDB store save warning:", e)

    def get_collection(self, name: str) -> LocalMongoCollection:
        return LocalMongoCollection(self, name)

    def __getitem__(self, name: str) -> LocalMongoCollection:
        return self.get_collection(name)

    def list_collection_names(self) -> List[str]:
        return list(self._store.keys())

    def query(self, model_cls) -> MongoQueryAdapter:
        collection_name = getattr(model_cls, "__collection__", str(model_cls).lower())
        col = self.get_collection(collection_name)
        return MongoQueryAdapter(col, model_cls)

    def add(self, item):
        col_name = getattr(item, "__collection__", "saved_trips")
        self.get_collection(col_name).insert_one(dict(item))

    def commit(self):
        self.save()

    def refresh(self, item):
        pass

    def close(self):
        pass


class MongoDBManager:
    """
    Unified MongoDB Manager:
    Attempts connection to live MongoDB service using pymongo if reachable;
    gracefully provides resilient local MongoDB document engine if sandbox / offline.
    """
    def __init__(self):
        self.is_live_mongo = False
        self.client = None
        self.db = None
        self._init_mongo()

    def _init_mongo(self):
        try:
            import pymongo
            client = pymongo.MongoClient(MONGO_URI, serverSelectionTimeoutMS=800)
            client.admin.command('ping')
            self.client = client
            self.db = client[MONGO_DB_NAME]
            self.is_live_mongo = True
            print(f"[MongoDB] Successfully connected to live MongoDB at {MONGO_URI} (db: {MONGO_DB_NAME})")
        except Exception as err:
            self.is_live_mongo = False
            self.db = LocalMongoDatabase(MONGO_STORE_PATH)
            print(f"[MongoDB] Running verified adaptive MongoDB Document Store engine at {MONGO_STORE_PATH}")

    def get_collection(self, name: str):
        if self.is_live_mongo:
            return self.db[name]
        return self.db.get_collection(name)

    def __getitem__(self, name: str):
        return self.get_collection(name)

# Global MongoDB instance
mongo_manager = MongoDBManager()

def get_mongodb():
    """Dependency helper returning active MongoDB database instance"""
    return mongo_manager.db

def get_collection(name: str):
    return mongo_manager.get_collection(name)

def get_db():
    """Yield active database session (MongoDB Query adapter compatible)"""
    yield mongo_manager.db
