# SKYLA — The World, Within Your Journey

> Premium AI-powered international travel discovery, intelligent itinerary planning, interactive 3D world exploration, realistic destination visualization, and comprehensive travel budget estimation.

---

## 1. Brand Identity & Creative Direction

**SKYLA** is engineered with a luxury editorial aesthetic inspired by international luxury travel, documentary filmmaking, architectural visualization, and real-world geography.

- **Primary Atmosphere**: Deep midnight blue (`#0B0F19`), rich obsidian (`#06080E`), warm ivory (`#F5F2EB`), and champagne gold accents (`#D4AF37`, `#F5DF7C`).
- **Destination Identities**:
  - **Japan**: Neon Tokyo, atmospheric Kyoto machiya streets, Mount Fuji, cherry blossoms, and refined minimalism (`#E63946`).
  - **Switzerland**: Alpine massifs, crystalline glacial lakes, wooden chalets, and crisp natural lighting (`#00A896`).
  - **Italy**: Classical Roman amphitheatres, Renaissance Florence, and warm Mediterranean light (`#E07A5F`).
  - **France**: Parisian Haussmannian boulevards, haute couture, Riviera coastlines, and café culture (`#3D5A80`).
  - **Iceland**: Roaring glacial waterfalls, black sand beaches, volcanic rifts, and dancing Aurora Borealis (`#48CAE4`).

---

## 2. Cinematic 3D Hero Sequence

The centerpiece of SKYLA is a scroll-controlled, scrubbable 6-scene 3D sequence powered by Three.js:

1. **Scene 1 — Outer Space & The Earth**: Realistic 3D Earth globe with atmospheric Rayleigh scattering, day/night city lights, cloud layer, and celestial starfield. Headline: *"THE WORLD IS YOURS TO DISCOVER"*.
2. **Scene 2 — Approaching a Continent**: Camera descends smoothly from orbital view toward chosen continent with quick-select destination cards.
3. **Scene 3 — Country Descent**: Camera zooms into selected country with customized regional ambient lighting and coordinates display.
4. **Scene 4 — Landmark Reveal**: Spotlights iconic landmarks (e.g., Mount Fuji & Tokyo Tower, Matterhorn & Jungfraujoch, Colosseum, Eiffel Tower) with verified operational data.
5. **Scene 5 — Traveller's Connected Journey**: Connects travel nodes across the globe illustrating high-speed bullet trains and panoramic rail lines.
6. **Scene 6 — Enter Travel Planner**: Direct seamless transition into the Intelligent Itinerary Planner.

*Includes interactive orbital controls, scene scrub buttons, skip-to-planner button, and graceful CSS/SVG fallback for devices without WebGL.*

---

## 3. Intelligent Itinerary Planner & Route Optimization

Solves the real-world challenge of travelers not knowing which attractions can realistically be visited in limited time:

- **Supported Durations**: 1 day (express single-day plan), weekend (2 days), 3 days, 5 days, 7 days (1 week), 14 days (2 weeks).
- **6 Distinct Itinerary Optimization Profiles**:
  1. **Best Overall Experience**: Balanced sightseeing, optimal transit, and iconic highlights.
  2. **Budget-Friendly**: Prioritizes free-admission marvels, scenic walks, and local market dining.
  3. **Culture & History**: Deep dive into ancient temples, museums, and historic quarters.
  4. **Nature & Scenic Places**: Viewpoints, botanical gardens, and waterfront vistas.
  5. **Relaxed Journey**: Fewer stops (2/day), longer lingering, and unhurried pacing.
  6. **Maximum Exploration**: High-density routing for ambitious travelers seeing everything feasible.
- **Optimization Algorithm**:
  - Distance: Haversine great-circle calculation using real GPS coordinates.
  - Transit estimation: Walking (<1.4 km at 4.5 km/h + pedestrian buffer), Metro/Tram (22 km/h + station access buffer), Suburban/Rail (35 km/h + transfer buffer).
  - Sequence optimization: Nearest Neighbor initialization + **2-Opt local search TSP improvement** minimizing total travel time.
  - Attraction Scoring Model:
    $$\text{Score} = \text{InterestMatch} \times 0.30 + \text{Rating} \times 0.15 + \text{Uniqueness} \times 0.20 + \text{BudgetSuitability} \times 0.15 + \text{RouteConvenience} \times 0.20$$
  - Feasibility validation: Flags closure days (e.g. Louvre closed Tuesdays, Vatican closed Sundays, Uffizi closed Mondays), enforces reasonable daily active limits (<11.5 hours), and inserts mandatory lunch and dinner breaks.
  - Feasibility Scorecard (0–100 scale) with health status and practical tips.
- **Interactive Destination Map**:
  - Built with Leaflet & CartoDB Dark Matter tiles.
  - Numbered daily stop markers with click-to-highlight synchronization.
  - Dashed route polyline connecting daily visits in optimized order.

---

## 4. Master Destination Data System

Every attraction, hotel, restaurant, and transit option is backed by structured database records:
- **Countries**: ISO-3166 code, capital, currency, languages, timezone, seasonal weather, official entry advisories, emergency numbers, verified data sources, and timestamps.
- **Cities**: Real coordinates, climate summary, recommended stay duration, transit network guide, cost benchmarks.
- **Attractions**: Exact latitude/longitude, category, visit duration, opening/closing hours, closure days, admission ticket price in USD, reservation requirements.
- **Accommodations**: Luxury, comfort, and budget tiers with nightly rates and amenities.
- **Food & Gastronomy**: Fine dining, local bistros, casual eats, street food stalls with specialty dishes and dietary options.
- **Transports**: Bullet trains (Shinkansen, Frecciarossa, TGV), scenic trains (Swiss Glacier Express), airport expresses, and city transit passes.

---

## 5. Travel Budget Calculator

Computes transparent, end-to-end trip expenses across 7 itemized categories:
1. **International Flights**: Round-trip benchmark based on departure origin (North America, Europe, Asia / India, Australia / NZ).
2. **Accommodation**: Nightly rate $\times$ nights $\times$ rooms.
3. **Dining & Gastronomy**: 3 meals and refreshments per person per day.
4. **Local Transportation**: Transit passes, airport transfers, and regional rail.
5. **Attractions & Sightseeing**: Admission fees and timed-entry tickets.
6. **Insurance & Connectivity**: International medical coverage ($6/day) and 5G e-SIM roaming.
7. **10% Emergency Contingency**: Safety buffer for FX fluctuations and local gratuities.

- **Multi-Currency Conversion**: Live exchange-rate engine supporting **USD ($)**, **EUR (€)**, **GBP (£)**, **JPY (¥)**, **CHF (CHF)**, **INR (₹)**, **AUD (A$)**, and **CAD (C$)**.
- **Tier Profiles**: Budget, Comfort, and Luxury with per-person and per-day breakdowns.
- **Savings Recommendations**: Context-aware tips to reduce trip expenses.

---

## 6. AI Travel Assistant ("Skyla Intelligence")

- Understands natural language queries such as:
  > *"I have five days in Japan, traveling from India with my partner on a limited budget. Love food and culture. Help me plan."*
- Extracts destination, duration, travelers, budget tier, and interests.
- Synthesizes optimized candidate itineraries, checks transit feasibility, and calculates full expenses.
- Provides one-click **"Load into Planner"** integration to transfer the generated plan directly into the interactive itinerary editor.
- Fallback semantic intelligence operates with 0 external API dependencies, with pluggable support for OpenAI or Gemini keys.

---

## 7. Destination Comparator

Allows side-by-side comparison of any two cities (e.g., Tokyo vs. Zurich, Rome vs. Paris) across:
- Total trip budget for identical durations
- Daily comfort budget
- Suggested stay duration
- Seasonal climate and atmosphere
- Comparative insights and trade-offs

---

## 8. Persistence & Saved Trips

- Save custom itineraries with one click (complete with celebratory confetti).
- Slide-over Saved Trips drawer.
- Export itinerary as structured JSON for offline travel.
- Delete or reload saved journeys at any time.

---

## 9. Quick Start Guide

### Prerequisites
- Python 3.10+ (installed on system)
- Node.js 18+ (installed on system)

### Option A: One-Click Launch (Windows)
Double-click `START_SKYLA.bat` in the project root. This starts both the backend API and frontend dev server and automatically opens `http://localhost:5173` in your browser.

### Option B: Manual Execution

#### 1. Backend API (FastAPI)
```powershell
cd backend
python -m uvicorn backend.main:app --port 8000 --host 127.0.0.1 --reload
```
API Documentation (Swagger UI): `http://127.0.0.1:8000/docs`

#### 2. Frontend (React + Vite)
```powershell
cd frontend
node ./node_modules/vite/bin/vite.js --port 5173
```
Open `http://localhost:5173` in your browser.

---

## 10. Automated Test Suite

Run the backend unit tests to verify algorithm accuracy, Haversine routing, feasibility constraints, and budget calculations:
```powershell
python -m unittest backend.test_optimizer
```
Result: **6/6 tests passing (100% OK)**.

---

## 11. Project Architecture

```
skyla-travel/
├── START_SKYLA.bat               # One-click dual-server launcher
├── README.md                     # Comprehensive architecture documentation
├── backend/
│   ├── database.py               # SQLite database engine & session
│   ├── models.py                 # SQLAlchemy relational data models
│   ├── schemas.py                # Pydantic request & response schemas
│   ├── seed_data.py              # Verified international master dataset
│   ├── optimizer.py              # 2-Opt TSP & Feasibility schedule engine
│   ├── budget_engine.py          # Travel cost calculator & currency engine
│   ├── ai_assistant.py           # Conversational assistant & intent parser
│   ├── main.py                   # FastAPI application & REST endpoints
│   ├── test_optimizer.py         # Automated unit test suite
│   ├── skyla.db                  # Relational database instance
│   └── .env.example              # Secret key placeholders
└── frontend/
    ├── index.html                # Entry point with Google Fonts & Leaflet
    ├── package.json              # Frontend dependencies
    ├── vite.config.js            # Vite config with backend proxy
    ├── tailwind.config.js        # SKYLA luxury theme & color system
    ├── postcss.config.js         # PostCSS pipeline
    └── src/
        ├── App.tsx               # Main application coordinator
        ├── main.tsx              # React DOM mounting
        ├── index.css             # Luxury typography & glassmorphism
        ├── types/                # TypeScript interfaces
        ├── services/             # API client & offline fallback cache
        └── components/
            ├── navigation/Navbar.tsx
            ├── hero/CinematicHero3D.tsx
            ├── explore/WorldExplorer3D.tsx
            ├── destinations/DestinationShowcase.tsx
            ├── planner/IntelligentPlanner.tsx
            ├── planner/InteractiveMap.tsx
            ├── budget/BudgetCalculator.tsx
            ├── compare/DestinationComparator.tsx
            ├── assistant/AITravelAssistant.tsx
            ├── trips/SavedTripsDrawer.tsx
            └── footer/Footer.tsx
```

---

## GitHub Pages Preview

The frontend is configured to deploy to GitHub Pages at
`https://muthurajarumugam2006-maker.github.io/Skyla-luxury-travel/`.
In the repository, open **Settings → Pages** and set the build source to
**GitHub Actions**. The workflow builds and deploys the frontend on pushes to
`master`.

GitHub Pages hosts only the static frontend; API-backed features need the
backend deployed separately and configured with an API URL.

---

*Engineered with precision for SKYLA — The World, Within Your Journey.*
