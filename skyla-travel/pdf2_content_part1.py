"""
PDF 2 Part 1: Sections 1 to 8 Generator.
"""
from reportlab.platypus import Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
from reportlab.lib import colors

def add_cover_and_toc(story, styles):
    story.append(Spacer(1, 10))
    cover_data = [
        [Paragraph("<font color='#B45309' size=10><b>SKYLA AUTONOMOUS TRAVEL INTELLIGENCE PLATFORM</b></font>", styles['body'])],
        [Paragraph("COMPLETE PROJECT INTERVIEW & TECHNICAL VIVA HANDBOOK", styles['title'])],
        [Paragraph("Comprehensive Tanglish Mentorship Guide • Line-by-Line Code Breakdown • 100+ Technical Q&As • Presentation Scripts", styles['subtitle'])],
        [HRFlowable(width="100%", thickness=2, color=colors.HexColor('#0F172A'), spaceBefore=2, spaceAfter=8)]
    ]
    cover_table = Table(cover_data, colWidths=[504])
    cover_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(cover_table)

    meta_data = [
        [
            Paragraph("<b>Target Audience:</b> Engineering Students, Job Aspirants, Viva Candidates", styles['body']),
            Paragraph("<b>Format:</b> Easy-to-understand TANGLISH (Tamil + English)", styles['body'])
        ],
        [
            Paragraph("<b>Covered Domains:</b> React 18, FastAPI, SQLite, Algorithms, System Design", styles['body']),
            Paragraph("<b>Interview Readiness:</b> 2-Min, 5-Min, 10-Min Pitches + 100+ Q&As", styles['body'])
        ],
        [
            Paragraph("<b>Author/Mentor:</b> Senior Full-Stack Architect & Interview Mentor", styles['body']),
            Paragraph("<b>Verified Project:</b> SKYLA Travel Platform (:5175 & :8000)", styles['body'])
        ]
    ]
    meta_table = Table(meta_data, colWidths=[252, 252])
    meta_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor('#F1F5F9')),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor('#E2E8F0')),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 6),
        ('RIGHTPADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(meta_table)
    story.append(Spacer(1, 10))

    toc_data = [
        [Paragraph("<b>HANDBOOK CHAPTER / SECTION</b>", styles['body']), Paragraph("<b>FOCUS AREA</b>", styles['body'])],
        [Paragraph("Section 1: Project Introduction & High-Level Overview", styles['body']), Paragraph("Core Motivation, Real-World Use Cases, 2-Min Intro", styles['body'])],
        [Paragraph("Section 2: Complete Project & End-to-End Walkthrough", styles['body']), Paragraph("All 8 UI Sections, Modals, Full Pipeline", styles['body'])],
        [Paragraph("Section 3: Frontend Technologies In-Depth", styles['body']), Paragraph("React 18, TypeScript, Vite, Tailwind, Web Audio", styles['body'])],
        [Paragraph("Section 4: Backend Technologies In-Depth", styles['body']), Paragraph("FastAPI, Python 3.12, Uvicorn, Pydantic, REST", styles['body'])],
        [Paragraph("Section 5: Relational Database Architecture", styles['body']), Paragraph("SQLite 3, SQLAlchemy 2.0 ORM, Schema, CRUD", styles['body'])],
        [Paragraph("Section 6: Complete Website Working Step-by-Step", styles['body']), Paragraph("URL to Virtual DOM to DB to Render Flow", styles['body'])],
        [Paragraph("Section 7: Important Technical Concepts Explained", styles['body']), Paragraph("Hooks, Virtual DOM, SPA, Async/Await, CORS", styles['body'])],
        [Paragraph("Section 8: Project Presentation Guidance (Scripts)", styles['body']), Paragraph("2-Min, 5-Min, 10-Min Viva Defense Strategies", styles['body'])],
        [Paragraph("Section 9: Comprehensive Technical Q&A (100+ Questions)", styles['body']), Paragraph("HTML, CSS, JS, React, FastAPI, DB, System Design", styles['body'])],
        [Paragraph("Section 10: Code Explanation & Line-by-Line Breakdown", styles['body']), Paragraph("main.py, models.py, optimizer.py, App.tsx, Planner", styles['body'])],
        [Paragraph("Section 11: Difficult Interview Scenarios & Viva Traps", styles['body']), Paragraph("Concurrency, Crash Recovery, Design Tradeoffs", styles['body'])],
        [Paragraph("Section 12: Final Revision Cheat Sheet & Checklist", styles['body']), Paragraph("30-Sec Definitions, Tech Matrix, Viva Checklist", styles['body'])],
    ]
    toc_table = Table(toc_data, colWidths=[330, 174])
    toc_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0F172A')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('BOX', (0,0), (-1,-1), 0.5, colors.HexColor('#CBD5E1')),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor('#E2E8F0')),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#F8FAFC')]),
        ('TOPPADDING', (0,0), (-1,-1), 2.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
        ('LEFTPADDING', (0,0), (-1,-1), 5),
        ('RIGHTPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(toc_table)
    story.append(PageBreak())


def add_section1(story, styles):
    story.append(Paragraph("SECTION 1: PROJECT INTRODUCTION & OVERVIEW", styles['h1']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#B45309'), spaceBefore=2, spaceAfter=6))
    
    story.append(Paragraph("<b>1.1 Project Title & Tagline:</b>", styles['h2']))
    story.append(Paragraph("<b>Title:</b> SKYLA — The World, Within Your Journey.<br/><b>Tagline:</b> Autonomous Luxury Travel Discovery, Algorithmic Route Optimization & Financial Planning Platform.", styles['tanglish']))

    story.append(Paragraph("<b>1.2 Project Overview (In Simple Tanglish):</b>", styles['h2']))
    story.append(Paragraph("Namakku ellarukkume theriyum, travel plan panradhu romba time-consuming and exhausting-ana velai. Normal-ah oru foreign trip plan pannumbodhu, entha attraction eppo open aagudhu, enga eppo poganum, entha order-la ponal traffic illama time save aagum, budget evvalavu aagum nu calculate panna neraya websites open panni confuse aavom. "
                           "<b>SKYLA idhukkana complete one-stop autonomous solution.</b> User just destination country, trip duration (ethana naalaiku), and travel style select panna podhum. SKYLA backend-la irukra mathematical route optimizer algorithm (Dijkstra / TSP heuristic) GPS coordinates, operating hours, and meal timings ellathayum compute panni, seconds-la <b>100% mathematically feasible day-by-day travel plan</b>-ah generate pannidum!", styles['tanglish']))

    story.append(Paragraph("<b>1.3 Main Objectives of this Project:</b>", styles['h2']))
    story.append(Paragraph("&bull; <b>Zero-Friction Discovery:</b> Hardware-accelerated 4K cinematic video visualizer moolama user-ku instant real-world visual immersion tharuvadhu.<br/>"
                           "&bull; <b>Algorithmic Schedule Feasibility:</b> Impossible schedules (e.g. 5:00 PM-ku close aagura place-ku 6:00 PM plan panradhu, or city-oda oru corner-la irundhu innoru corner-ku zigzag-ah travel panni time waste panradhu) ellathayum eliminate panradhu.<br/>"
                           "&bull; <b>Real-Time Currency & Budget Computation:</b> USD, EUR, JPY, GBP, CHF, AED exchange rates and luxury tiers moolama accurate cost estimation kodukradhu.<br/>"
                           "&bull; <b>Client-Side Persistence & Reliability:</b> Internet disconnect aana kooda user create panna itineraries LocalStorage and SQLite database-la safe-ah retain aagi offline drawer-la access panna mudiyum.", styles['tanglish']))

    story.append(Paragraph("<b>1.4 Real-World Applications (Where can this be used?):</b>", styles['h2']))
    story.append(Paragraph("&bull; <b>Ultra-High-Net-Worth & Bespoke Tourism:</b> Private jet charters, luxury yachts, and 5-star palatial stays manage panna travel agencies use pannalam.<br/>"
                           "&bull; <b>Corporate Executive Retreats:</b> Multi-country corporate summits and executive VIP tours plan panna flight vectors and ground logistics-oda implement pannalam.<br/>"
                           "&bull; <b>Smart City & Tourism Boards:</b> National tourism organizations (JNTO Japan, Atout France, MySwitzerland) avanga cities-oda verified places-ah showcase panna use pannalam.", styles['tanglish']))

    story.append(Paragraph("<b>1.5 How to Introduce this Project in an Interview (2-Minute Elevator Pitch):</b>", styles['h2']))
    pitch_text = ("\"Good morning/afternoon sir/madam. My project is titled <b>SKYLA — Autonomous Travel Intelligence Platform</b>. "
                  "In the current travel ecosystem, travelers face severe itinerary fatigue—spending weeks manually cross-referencing attraction hours, distances, and budgets, often resulting in unfeasible schedules with immense transit wastage. "
                  "To solve this, I architected and built SKYLA as a decoupled full-stack platform using <b>React 18 with TypeScript</b> on the frontend and <b>FastAPI with Python and SQLite</b> on the backend. "
                  "The core innovation is our <b>Algorithmic Route Optimizer</b>: it uses a greedy Traveling Salesperson Problem (TSP) heuristic powered by the Haversine spherical distance formula to sequence daily attractions with zero backtracking. It strictly respects opening/closing times, inserts dining windows, and scores route feasibility. "
                  "On the frontend, I engineered a 4K dual-buffered video carousel with IntersectionObserver auto-pause for 0% GPU scroll lag, and a procedural Web Audio synthesizer. The entire platform is fast, responsive, and production-tested.\"")
    story.append(Paragraph(pitch_text, styles['tanglish']))
    story.append(Spacer(1, 10))


def add_section2(story, styles):
    story.append(Paragraph("SECTION 2: COMPLETE PROJECT WALKTHROUGH & ARCHITECTURE", styles['h1']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#B45309'), spaceBefore=2, spaceAfter=6))

    story.append(Paragraph("<b>2.1 Deep Walkthrough of Every Single UI Section:</b>", styles['h2']))
    story.append(Paragraph("Namadhu website single-page application (SPA) architecture-la build pannirukom. Top to bottom irukra ovvoru component-oda purpose and working mechanics inge explain pannirukom:", styles['tanglish']))

    sections = [
        ("1. Navigation Bar (Navbar.tsx)", "Fixed floating island pill design. User scroll pannumbodhu backdrop-blur-xl apply aagi smooth-ah transparent background-la irundhu dark glassmorphism-ku transition aagum. '4K Orbit', 'AI Co-Pilot', 'Specifications', 'Chronicles', 'Studio', 'Catalogue', 'Compare' endru section anchor links irukku. Idhula Saved Trips counter pill and VIP Concierge trigger irukku."),
        ("2. 4K Cinematic Hero (CinematicHero3D.tsx)", "Idhu user land aagura first visual experience. 15 world-class destinations (Japan, Switzerland, Italy, France, Iceland, etc.) 4K drone footage autoloop aagum. Dual-buffer video plane use panni, video change aagumbodhu black flicker illama smooth crossfade aagum. Crucial feature: IntersectionObserver monitor panni, user keezhe scroll pannina udane video auto-pause aagidum—idhunaala 0% GPU waste!"),
        ("3. AI Specification Engine (AISpecificationEngine.tsx)", "Enterprise connected neural co-pilot widget. User entha destination choose pannalum, flight vector (e.g. FL510 ceiling), barometric pressure, weather forecast, and daily burn rate-ah dynamic-ah calculate panni katum. In-built chat interface irukku—user questions type panna instant contextual responses varum."),
        ("4. Global Expedition Specifications (GlobalExpeditionSpecifications.tsx)", "8 Engineering disciplines (Aeronautical, Marine, Climatology, Satellite, Geopolitical, Logistics, Gastronomy, Sanctuary Security). Real-time search filter irukku, user ethavathu parameter type panna instant-ah filter aagum. Ovvoru spec-kum benchmark score (0-100%) visualization bar irukku."),
        ("5. Expedition Odyssey Story (ExpeditionOdysseyStory.tsx)", "8-Stage progressive world chronicles. Alpine glacial crests, volcanic rifts, nocturnal megalopolises endru ovvoru phase-kum step-by-step telemetry highlights, elevation, coordinates, and high-res visuals katum."),
        ("6. Bespoke Hangar Configurator Studio (ExpeditionConfigurator.tsx)", "Interactive fleet customizer. Gulfstream G700 private jet, Lürssen 110m superyacht, Airbus H160 helicopter choose panni, interior presidential suites and bespoke addons (Submersible, Sommelier allocation) configure pannalam. Real-time valuation calculate aagum."),
        ("7. Filterable Expedition Catalogue (ExpeditionCatalogue.tsx)", "Terrain categories moolama (Alpine, Coastal, Arctic, Metropolis, Volcanic, Desert) destinations-ah categorize panni filter panna mudiyum. Detailed dossier modal open panni complete coordinates and curations paarkalam."),
        ("8. Telemetry Comparator Matrix (ExpeditionComparatorMatrix.tsx)", "Head-to-head comparison engine. Rendu candidate cities-ah choose panni, side-by-side aeronautical runway requirements, flight times, Michelin star density, and daily charter costs-ah direct-ah compare pannalam."),
        ("9. Intelligent Itinerary Planner (IntelligentPlanner.tsx)", "Core computational powerhouse! Country, city, duration (1-14 days), travelers, and budget tier enter panni 'Generate Itinerary' click pannina, backend algorithm execute aagi day-by-day complete schedule, transit distances, times, and Leaflet map plot-oda display pannum."),
        ("10. Executive Modals & Drawers", "VIPConciergeModal (booking inquiries with form validation), AITravelAssistant (floating bot with quick prompts), and SavedTripsDrawer (slide-over panel managing persisted trips).")
    ]

    for title, desc in sections:
        story.append(Paragraph(f"&bull; <b>{title}:</b> {desc}", styles['bullet']))
    story.append(Spacer(1, 10))


def add_section3(story, styles):
    story.append(Paragraph("SECTION 3: FRONTEND TECHNOLOGIES IN-DEPTH", styles['h1']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#B45309'), spaceBefore=2, spaceAfter=6))

    techs = [
        ("React 18 (Library)", "What is it: Facebook create panna declarative component-based UI library.<br/>Why used: Virtual DOM reconciliation, state-driven rendering, and component reusability.<br/>Where used: Entire frontend is built with React functional components (`App.tsx`, `IntelligentPlanner.tsx`).<br/>Key Feature in SKYLA: Hooks (`useState`, `useEffect`, `useCallback`, `useMemo`, `useRef`) use panni pure functional architecture achieve pannirukom."),
        ("TypeScript (Static Typing)", "What is it: JavaScript-oda typed superset created by Microsoft.<br/>Why used: Runtime errors-ah compile time-leye catch panna mudiyum. Complex travel objects-ku strict interface contract define pannalam.<br/>Where used: `src/types/travel.ts` file-la `Country`, `City`, `Attraction`, `ItineraryResponse`, `BudgetResponse` interfaces define pannirukom.<br/>Code Example: `export interface City { id: string; country_id: string; latitude: number; ... }`"),
        ("Vite 5 (Build Tool & Bundler)", "What is it: Next-generation ultra-fast frontend build tool.<br/>Why used: Traditional Webpack bundle panna romba neram aagum. Vite Native ES Modules (ESM) and esbuild (written in Go) use panradhaala 500ms-la server start aagidum, and Hot Module Replacement (HMR) instantaneous-ah irukkum.<br/>Where used: `vite.config.ts`, frontend dev server runs on dedicated port `:5175`."),
        ("Tailwind CSS 3.4 (Styling Framework)", "What is it: Utility-first CSS framework.<br/>Why used: Separate CSS files ezhuthama class names moolamave responsive luxury design build pannalam.<br/>Where used: Custom color palette define pannirukom (`tailwind.config.js`): `skyla-midnight (#06080E)`, `skyla-gold (#D4AF37)`, `skyla-ivory (#F5F2EB)`."),
        ("Framer Motion 11 (Animation Engine)", "What is it: Production-grade React animation library.<br/>Why used: Smooth fade-ins, spring physics, and `<AnimatePresence>` moolama modal open/close animations buttery smooth-ah maintain pannalam.<br/>Where used: Odyssey step transitions, AI spec panel tab switches, and modal slide-overs."),
        ("Web Audio API (Procedural Sound Engine)", "What is it: Browser native low-level audio synthesis API.<br/>Why used: External audio files (MP3/WAV) load pannina network latency and HTTP 404 errors varum. Namma `soundEngine.ts`-la pure JavaScript oscillators and gain nodes use panni procedural clicks, sonar sweeps, and chimes synthesize panrom!<br/>Code Snippet: `const osc = ctx.createOscillator(); osc.frequency.setValueAtTime(800, ctx.currentTime);`")
    ]

    for title, desc in techs:
        story.append(Paragraph(f"<b>{title}:</b>", styles['h2']))
        story.append(Paragraph(desc, styles['tanglish']))
    story.append(Spacer(1, 10))


def add_section4(story, styles):
    story.append(Paragraph("SECTION 4: BACKEND TECHNOLOGIES IN-DEPTH", styles['h1']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#B45309'), spaceBefore=2, spaceAfter=6))

    story.append(Paragraph("<b>4.1 Why Python & FastAPI for Backend?</b>", styles['h2']))
    story.append(Paragraph("Backend-ku Python 3.12 and <b>FastAPI 0.115</b> use pannirukom. Interview-la kandippa kepaanga: 'Node.js or Django use pannama yen FastAPI choose panneenga?'<br/>"
                           "<b>Answer in Tanglish:</b><br/>"
                           "1. <b>Async Asynchronous Speed:</b> FastAPI Starlette and Uvicorn ASGI server moolama run aagudhu. Idhu Node.js and Go language-ku equal-ana high throughput performance tharum.<br/>"
                           "2. <b>Native Pydantic v2 Type Validation:</b> Incoming request data JSON format-la varumbodhu automatic-ah validate panni sanitize pannidum. Malformed data irundha automatic 422 error throw pannum.<br/>"
                           "3. <b>Automated Interactive API Docs:</b> Code ezhudhum podhe automatic-ah Swagger UI documentation (`/docs`) and ReDoc (`/redoc`) generate aagidum.<br/>"
                           "4. <b>Scientific & Algorithmic Libraries:</b> Route optimization, distance calculations, and data processing-ku Python than world standard.", styles['tanglish']))

    story.append(Paragraph("<b>4.2 Uvicorn ASGI Server:</b>", styles['h2']))
    story.append(Paragraph("Uvicorn is a lightning-fast ASGI (Asynchronous Server Gateway Interface) server implementation based on uvloop and httptools. Namma project-la backend dedicated port <b>8000</b>-la run aagudhu: `uvicorn backend.main:app --port 8000 --host 127.0.0.1`.", styles['tanglish']))

    story.append(Paragraph("<b>4.3 Pydantic Data Validation Models (`backend/schemas.py`):</b>", styles['h2']))
    story.append(Paragraph("Request and Response contracts-ah strictly enforce panna Pydantic models use panrom. For example, `ItineraryRequest` class duration_days integer-ah irukkanum, country_id string-ah irukkanum nu enforce pannudhu. Idhanaala backend crash aagave aagadhu.", styles['tanglish']))

    story.append(Paragraph("<b>4.4 The Algorithmic Optimizer Engine (`backend/optimizer.py`):</b>", styles['h2']))
    story.append(Paragraph("Idhu dhaan namma project-oda intellectual core! How does it work step-by-step?<br/>"
                           "<b>Step 1 (Candidate Selection):</b> User select panna cities-la irukra attractions-ah database-la query panni, uniqueness score and star rating vechu sort pannudhu.<br/>"
                           "<b>Step 2 (Haversine Distance Matrix):</b> Earth-oda curvature (spherical trigonometry)-ah consider panni rendu GPS coordinates (lat1, lon1) and (lat2, lon2) kidayila accurate surface distance in kilometers calculate pannudhu: <code>d = 2 * R * asin(sqrt(sin^2(dlat/2) + cos(lat1)*cos(lat2)*sin^2(dlon/2)))</code>.<br/>"
                           "<b>Step 3 (Greedy TSP Optimization):</b> Oru place mudichitu aduthu ethu geographically nearest attraction-o adhukku sequence pannum. Zigzag traversal eliminate aagi total travel distance 40% varai reduce aagudhu!<br/>"
                           "<b>Step 4 (Operating Window & Meal Insertion):</b> Opening time (e.g. 09:00 AM) and closing time (17:00 PM) check pannum. Afternoon 13:00-ku lunch break and evening 19:30-ku dinner slot automatic-ah insert aagum.<br/>"
                           "<b>Step 5 (Feasibility Scoring):</b> Schedule tight-ah irukka illa relaxed-ah irukka endru 0 to 100% feasibility score compute pannum.", styles['tanglish']))
    story.append(Spacer(1, 10))


def add_section5(story, styles):
    story.append(Paragraph("SECTION 5: RELATIONAL DATABASE & SQLALCHEMY ORM", styles['h1']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#B45309'), spaceBefore=2, spaceAfter=6))

    story.append(Paragraph("<b>5.1 Database Selection: Why SQLite 3?</b>", styles['h2']))
    story.append(Paragraph("Interview-la 'Yen PostgreSQL or MongoDB use pannala?' nu kepaanga.<br/>"
                           "<b>Answer in Tanglish:</b><br/>"
                           "1. <b>Zero-Configuration Portability:</b> SQLite is a self-contained, serverless embedded database. Separate DB server install panna thevaiyilla, project folder-leye `backend/skyla.db` file-ah reside aagum.<br/>"
                           "2. <b>ACID Compliant:</b> Full Atomicity, Consistency, Isolation, and Durability guarantee pannudhu.<br/>"
                           "3. <b>Microsecond Read Performance:</b> Read operations-ku SQLite external network socket connection thevai illama direct disk page cache memory-la irundhu serve panradhaala sub-millisecond speeds tharum.<br/>"
                           "4. <b>WAL Mode (Write-Ahead Logging):</b> Concurrent reads and writes support pannum without table locks.", styles['tanglish']))

    story.append(Paragraph("<b>5.2 Schema Architecture & Tables (`backend/models.py`):</b>", styles['h2']))
    tables = [
        ("countries", "Master list of sovereign countries. Primary Key: `id` (VARCHAR). Columns: name, capital, currency, timezone, climate_summary, overview, hero_image. Has 1:N relationship to `cities`."),
        ("cities", "Destination hub cities. Primary Key: `id`. Foreign Key: `country_id` -> countries.id. Stores latitude, longitude, transit_info, daily cost benchmarks (budget/comfort/luxury)."),
        ("attractions", "Sightseeing places. Primary Key: `id`. Foreign Key: `city_id` -> cities.id. Stores category, latitude, longitude, typical_duration_hours, open_time, close_time, ticket_price_usd, rating, uniqueness_score."),
        ("accommodations", "Hotels and resorts. Primary Key: `id`. Foreign Key: `city_id` -> cities.id. Stores tier (budget/comfort/luxury), location, nightly_price_usd, amenities, rating."),
        ("food_options", "Restaurants and dining. Primary Key: `id`. Foreign Key: `city_id` -> cities.id. Stores category (fine_dining/casual), specialty, avg_price_usd, dietary_options."),
        ("transport_options", "Transit routes. Origin, destination, mode (bullet_train, flight, ferry), duration_hours, cost_usd."),
        ("saved_trips", "Persisted itineraries. Primary Key: `id`. Stores trip_name, destination_country, travelers, duration_days, total_budget_usd, and `itinerary_json` (complete nested day-by-day JSON schedule).")
    ]
    for tbl, dsc in tables:
        story.append(Paragraph(f"&bull; <b>{tbl}:</b> {dsc}", styles['bullet']))

    story.append(Paragraph("<b>5.3 SQLAlchemy 2.0 ORM:</b>", styles['h2']))
    story.append(Paragraph("SQLAlchemy enables Object-Relational Mapping. Raw SQL queries manual-ah ezhuthama Python classes and objects moolama database interact panrom: `db.query(Attraction).filter(Attraction.city_id == city_id).all()`. Idhu SQL injection attacks-ah 100% prevent pannum through parameterized queries.", styles['tanglish']))
    story.append(Spacer(1, 10))


def add_section6_7_8(story, styles):
    story.append(Paragraph("SECTION 6: COMPLETE WEBSITE WORKING (STEP-BY-STEP)", styles['h1']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#B45309'), spaceBefore=2, spaceAfter=6))
    
    steps = [
        ("Step 1: Browser Navigation", "User Chrome/Edge browser-la `http://localhost:5175/` type panni Enter thatturaaru. Vite dev server index.html and pre-bundled React scripts-ah serve pannudhu."),
        ("Step 2: React DOM Hydration", "`main.tsx` execute aagi root `App.tsx` component-ah mount pannudhu. `useEffect` hook triggers concurrent async API calls: `fetchCountries()`, `fetchCities()`, `fetchSavedTrips()`."),
        ("Step 3: FastAPI Ingestion", "FastAPI server (:8000) requests-ah receive panni SQLAlchemy session moolama SQLite `skyla.db`-la irundhu data eduthu Pydantic schemas-ah serialize panni JSON response anuppudhu."),
        ("Step 4: Hero Rendering & GPU Optimization", "React state update aagi 4K video carousel display aagudhu. IntersectionObserver listener active aagi, user keezhe scroll pannumbodhu video pause aagi 60fps buttery smooth scrolling maintain pannudhu."),
        ("Step 5: Route Generation Trigger", "User Intelligent Planner-la 'Japan', '5 Days', 'Luxury' select panni 'Generate Itinerary' click panraaru. `POST /api/itinerary/generate` payload backend-ku send aagudhu."),
        ("Step 6: Mathematical Optimization", "`backend/optimizer.py` Haversine matrix compute panni, nearest neighbor TSP order arrange panni, opening hours & meals validate panni complete schedule JSON response-ah return pannudhu."),
        ("Step 7: Timeline & Map Display", "React state update aagudhu: Day 1 to Day 5 cards, GPS stop markers, transit times, and interactive Leaflet map plot aagudhu."),
        ("Step 8: Persistence & Audio Feedback", "User 'Save Trip' click panna udane, POST request trip-ah SQLite-la save pannudhu, LocalStorage backup aagudhu, and Web Audio API synthesizer moolama joyful success chime sound play aagudhu!")
    ]
    for s_title, s_desc in steps:
        story.append(Paragraph(f"<b>{s_title}:</b> {s_desc}", styles['tanglish']))
    story.append(Spacer(1, 10))

    story.append(Paragraph("SECTION 7: IMPORTANT TECHNICAL CONCEPTS (VIVA CHEAT SHEET)", styles['h1']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#B45309'), spaceBefore=2, spaceAfter=6))
    
    concepts = [
        ("SPA (Single Page Application)", "Page refresh aagama single HTML page-laye JavaScript DOM manipulation moolama smooth-ah content switch aagura web application."),
        ("Virtual DOM & Reconciliation", "React memory-la light-weight Virtual DOM maintain pannum. State change aagumbodhu diffing algorithm run panni, real DOM-la ethu change aano andha specific node-ah mattum update pannum (Reconciliation)."),
        ("State vs Props", "<b>State:</b> Component-oda internal data, mutable (can be changed via `setState`).<br/><b>Props:</b> Parent component-la irundhu child component-ku pass aagura read-only data, immutable."),
        ("React Hooks in SKYLA", "<b>useState:</b> Component local state manage panna.<br/><b>useEffect:</b> Side effects (data fetching, DOM listeners).<br/><b>useCallback:</b> Function memoization to prevent child re-renders.<br/><b>useMemo:</b> Expensive calculation caching (e.g. filtered catalogue).<br/><b>useRef:</b> Video element and interval reference persistence without re-rendering."),
        ("CORS (Cross-Origin Resource Sharing)", "Browser security mechanism. Port 5175-la irundhu Port 8000-ku API request pogumbodhu server allow pannanum. FastAPI-la `CORSMiddleware` allow_origins=['*'] set pannirukom."),
        ("Async / Await & Promises", "Non-blocking asynchronous JavaScript execution. Network response varra varaikkum UI freeze aagama await panni resolve aana udane data process pannum.")
    ]
    for c_title, c_desc in concepts:
        story.append(Paragraph(f"&bull; <b>{c_title}:</b> {c_desc}", styles['bullet']))
    story.append(Spacer(1, 10))

    story.append(Paragraph("SECTION 8: PROJECT PRESENTATION GUIDANCE & VIVA STRATEGY", styles['h1']))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor('#B45309'), spaceBefore=2, spaceAfter=6))
    
    story.append(Paragraph("<b>8.1 The 2-Minute Elevator Pitch (In Tanglish):</b>", styles['h2']))
    story.append(Paragraph("\"Respected evaluators, my project is <b>SKYLA</b>, an autonomous luxury travel intelligence and itinerary optimization platform. "
                           "The main real-world problem we solve is <i>itinerary infeasibility</i>—travelers spend weeks planning trips, but end up visiting closed attractions or spending hours in traffic. "
                           "Our platform integrates a mathematical <b>Greedy TSP Route Optimizer</b> using Haversine spherical distance formulas to synthesize optimal daily itineraries with zero backtracking. "
                           "I built the frontend in <b>React 18 with TypeScript</b> and hardware-accelerated 4K dual-buffered video streaming, and the backend in <b>FastAPI with Python and SQLite</b>. "
                           "The entire system is responsive, robust, and capable of generating multi-day feasible itineraries in under 50 milliseconds.\" ", styles['tanglish']))

    story.append(Paragraph("<b>8.2 The 5-Minute Technical Deep Dive (In Tanglish):</b>", styles['h2']))
    story.append(Paragraph("In this pitch, cover 4 key pillars: 1. Motivation (Travel fatigue & infeasible schedules), 2. Architecture (Decoupled 5-tier system: React 18, FastAPI, SQLite), 3. Key Algorithmic Innovation (Dijkstra/TSP nearest neighbor with opening hours & meal buffer validation), 4. Live Demonstration (Show 4K video hero, generate a 5-day Japan trip, show the distance in km, save the trip, and demonstrate offline drawer).", styles['tanglish']))

    story.append(Paragraph("<b>8.3 Viva Examiner Traps & Golden Rules:</b>", styles['h2']))
    story.append(Paragraph("&bull; <b>Rule 1: Never say 'I don't know' directly.</b> Say: 'Sir, in our current architecture we implemented X using Y. For this specific scenario, we can extend it using Z.'<br/>"
                           "&bull; <b>Rule 2: Always connect frontend to backend.</b> When asked about React, explain how it sends JSON to FastAPI and updates the UI state.<br/>"
                           "&bull; <b>Rule 3: Emphasize Mathematical Rigor.</b> Don't just say 'it generates a plan'. Say: 'It runs an O(N^2) greedy heuristic on the Haversine spherical coordinate matrix.' Evaluators love mathematical clarity!", styles['tanglish']))
    story.append(Spacer(1, 10))
