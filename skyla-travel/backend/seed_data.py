from .database import Base, engine, SessionLocal
from .models import Country, City, Attraction, Accommodation, FoodOption, TransportOption

def seed_database():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Clear old small dataset to rebuild with full expansive master data
    db.query(Attraction).delete()
    db.query(Accommodation).delete()
    db.query(FoodOption).delete()
    db.query(TransportOption).delete()
    db.query(City).delete()
    db.query(Country).delete()
    db.commit()

    # ========================================================
    # 1. COUNTRIES (13 PREMIER INTERNATIONAL DESTINATIONS)
    # ========================================================
    countries = [
        Country(
            id="japan",
            name="Japan",
            iso_code="JPN",
            capital="Tokyo",
            currency="JPY",
            currency_symbol="¥",
            main_languages="Japanese",
            timezone_info="JST (UTC+9)",
            climate_summary="Temperate four-season climate. Cherry blossoms in spring, vibrant summer matsuri festivals, golden maple autumns, and alpine ski winters.",
            seasonal_info="Peak sakura late March–mid April; autumn leaves October–November; ski season December–March.",
            entry_advisories="Visa waiver applies to 68+ countries for stays up to 90 days. Passport must be valid for duration of stay.",
            emergency_info="Police: 110, Ambulance/Fire: 119. Japan Visitor Hotline (JNTO): 050-3816-2720.",
            overview="Where millennia of sacred Shinto shrines seamlessly intertwine with neon-drenched hyper-modern metropolises and world-leading culinary craftsmanship.",
            hero_image="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1920&q=80",
            accent_color="#E63946",
            data_source="Japan National Tourism Organization (JNTO)",
            last_verified="2026-10-25"
        ),
        Country(
            id="switzerland",
            name="Switzerland",
            iso_code="CHE",
            capital="Bern",
            currency="CHF",
            currency_symbol="CHF",
            main_languages="German, French, Italian, Romansh",
            timezone_info="CET (UTC+1)",
            climate_summary="Alpine temperate climate. Crisp mountain air, vibrant wildflower summer pastures (18–28°C), and snowy winter ski wonderlands.",
            seasonal_info="Alpine hiking June to September. Winter sports December to April. Panoramic train journeys run year-round.",
            entry_advisories="Schengen zone member. Visa-free up to 90 days for qualified nationalities.",
            emergency_info="General: 112, Police: 117, Ambulance: 144, Mountain Air Rescue (Rega): 1414.",
            overview="Dramatic snow-crested Alpine massifs, crystalline glacial lakes, world-class panoramic railway engineering, and tranquil chalet villages.",
            hero_image="https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1920&q=80",
            accent_color="#00A896",
            data_source="Switzerland Tourism (MySwitzerland.com)",
            last_verified="2026-10-25"
        ),
        Country(
            id="italy",
            name="Italy",
            iso_code="ITA",
            capital="Rome",
            currency="EUR",
            currency_symbol="€",
            main_languages="Italian",
            timezone_info="CET (UTC+1)",
            climate_summary="Mediterranean climate. Warm dry summers with coastal sea breezes, pleasant spring and autumn, mild central winters.",
            seasonal_info="Best sightseeing months: April–June and September–October. High summer brings coastal beach life and festivals.",
            entry_advisories="Schengen member country. Visa-free up to 90 days for eligible passports.",
            emergency_info="Single European Emergency Number: 112, Police: 113, Ambulance: 118.",
            overview="An open-air living museum of classical antiquities, Renaissance masterworks, sun-drenched coastal cliffs, and legendary gastronomy.",
            hero_image="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1920&q=80",
            accent_color="#E07A5F",
            data_source="Italian National Tourist Board (ENIT)",
            last_verified="2026-10-25"
        ),
        Country(
            id="france",
            name="France",
            iso_code="FRA",
            capital="Paris",
            currency="EUR",
            currency_symbol="€",
            main_languages="French",
            timezone_info="CET (UTC+1)",
            climate_summary="Temperate oceanic in the north, Mediterranean in the south with 300+ days of sun, and alpine in the eastern peaks.",
            seasonal_info="Spring (April–May) and Autumn (September–October) are ideal for Paris. Summer for the French Riviera.",
            entry_advisories="Schengen Area. Visa-free entry for up to 90 days for eligible tourists.",
            emergency_info="European Emergency: 112, SAMU (Medical): 15, Police: 17, Fire: 18.",
            overview="Haute couture, monumental boulevards, world-defining art museums, azure Mediterranean coastlines, and timeless gastronomy.",
            hero_image="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1920&q=80",
            accent_color="#3D5A80",
            data_source="Atout France Development Agency",
            last_verified="2026-10-25"
        ),
        Country(
            id="iceland",
            name="Iceland",
            iso_code="ISL",
            capital="Reykjavik",
            currency="ISK",
            currency_symbol="kr",
            main_languages="Icelandic (English universally spoken)",
            timezone_info="GMT (UTC+0)",
            climate_summary="Subpolar oceanic climate. Mild winters for its high latitude, cool breezy summers (10–15°C).",
            seasonal_info="Northern Lights (Aurora Borealis): September through April. Midnight Sun: June through August.",
            entry_advisories="Schengen zone. Always monitor SafeTravel.is for sudden weather/volcanic alerts.",
            emergency_info="General Emergency: 112. SafeTravel Hotline: +354 570 5900.",
            overview="The land of fire and ice where roaring glacial waterfalls, dancing northern lights, active volcanic rifts, and geothermal springs evoke an otherworldly realm.",
            hero_image="https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1920&q=80",
            accent_color="#48CAE4",
            data_source="Visit Iceland Official Tourism Portal",
            last_verified="2026-10-25"
        ),
        Country(
            id="spain",
            name="Spain",
            iso_code="ESP",
            capital="Madrid",
            currency="EUR",
            currency_symbol="€",
            main_languages="Spanish (Castilian), Catalan",
            timezone_info="CET (UTC+1)",
            climate_summary="Sunny Mediterranean and continental climate. Vibrant lively tapas plazas, warm beaches, and golden architectural sunsets.",
            seasonal_info="Ideal months: May to June and September to October. Fiestas and beach seasons run all summer.",
            entry_advisories="Schengen Area member. Visa-free up to 90 days for qualified nationalities.",
            emergency_info="Single Emergency: 112, National Police: 091, Medical: 061.",
            overview="Gaudí's modernist architectural wonders, Moorish palace courtyards, rhythmic flamenco passion, and unforgettable tapas culture.",
            hero_image="https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1920&q=80",
            accent_color="#F4A261",
            data_source="Turespaña (Instituto de Turismo de España)",
            last_verified="2026-10-25"
        ),
        Country(
            id="united_kingdom",
            name="United Kingdom",
            iso_code="GBR",
            capital="London",
            currency="GBP",
            currency_symbol="£",
            main_languages="English",
            timezone_info="GMT / BST (UTC+0 / +1)",
            climate_summary="Temperate maritime climate. Mild pleasant summers (18–24°C), lush emerald countryside, and atmospheric misty autumns.",
            seasonal_info="May through September offer long sunny daylight hours. Festive theater and holiday illumination in December.",
            entry_advisories="ETA (Electronic Travel Authorisation) applies for eligible visa-free passport holders.",
            emergency_info="Police / Ambulance / Fire: 999 or 112. Non-emergency police: 101.",
            overview="Royal pageantry, world-class West End theater, ancient Roman fortresses, sweeping Scottish Highlands, and quintessential afternoon tea.",
            hero_image="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1920&q=80",
            accent_color="#2B2D42",
            data_source="VisitBritain Official Tourism Agency",
            last_verified="2026-10-25"
        ),
        Country(
            id="uae",
            name="United Arab Emirates",
            iso_code="ARE",
            capital="Abu Dhabi",
            currency="AED",
            currency_symbol="AED",
            main_languages="Arabic, English (universally spoken)",
            timezone_info="GST (UTC+4)",
            climate_summary="Subtropical desert climate. Warm pleasant winters (20–28°C) with clear blue skies; hot summer months.",
            seasonal_info="Peak travel season: November to April with ideal outdoor weather, beach days, and desert safaris.",
            entry_advisories="Free 30-day visa on arrival for US, EU, UK, and 70+ nationalities.",
            emergency_info="Police: 999, Ambulance: 998, Fire: 997. Tourist Police: 901.",
            overview="Futuristic architectural marvels rising from golden sand dunes, luxury waterfront resorts, and opulent Arabian hospitality.",
            hero_image="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1920&q=80",
            accent_color="#D4AF37",
            data_source="Dubai Department of Economy and Tourism (DET)",
            last_verified="2026-10-25"
        ),
        Country(
            id="norway",
            name="Norway",
            iso_code="NOR",
            capital="Oslo",
            currency="NOK",
            currency_symbol="kr",
            main_languages="Norwegian (English universally spoken)",
            timezone_info="CET (UTC+1)",
            climate_summary="Maritime coastal and sub-arctic climate. Mild coastal summers (16–22°C) and spectacular snow-blanketed fjords.",
            seasonal_info="Fjord cruising and Midnight Sun: June to August. Northern Lights: October to March.",
            entry_advisories="Schengen zone. Visa-free up to 90 days for eligible passports.",
            emergency_info="Medical: 113, Police: 112, Fire: 110.",
            overview="Majestic UNESCO glacial fjords flanked by cascading waterfalls, dramatic Lofoten sea-peaks, and cozy wooden coastal towns.",
            hero_image="https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1920&q=80",
            accent_color="#457B9D",
            data_source="Visit Norway Official Travel Guide",
            last_verified="2026-10-25"
        ),
        Country(
            id="greece",
            name="Greece",
            iso_code="GRC",
            capital="Athens",
            currency="EUR",
            currency_symbol="€",
            main_languages="Greek (English widely spoken)",
            timezone_info="EET (UTC+2)",
            climate_summary="Idyllic Mediterranean climate with over 300 sunny days per year. Turquoise Aegean seas and breezy island evenings.",
            seasonal_info="May through October for island hopping and Aegean sailing; April and October for ancient archaeological walks.",
            entry_advisories="Schengen Area member. Valid passport with 3+ months validity.",
            emergency_info="European Emergency: 112, Tourist Police: 171, Ambulance: 166.",
            overview="The cradle of Western democracy, classical marble temples, clifftop whitewashed Aegean villages, and vibrant taverna dining.",
            hero_image="https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1920&q=80",
            accent_color="#0077B6",
            data_source="Greek National Tourism Organization (GNTO)",
            last_verified="2026-10-25"
        )
    ]
    db.add_all(countries)

    # ========================================================
    # 2. CITIES (PRIMARY HUBS ACROSS ALL COUNTRIES)
    # ========================================================
    cities = [
        # Japan
        City(
            id="tokyo", country_id="japan", name="Tokyo",
            description="The world's most populous metropolitan wonder, balancing futuristic neon skyscrapers with ancient peaceful Shinto sanctuaries.",
            latitude=35.6762, longitude=139.6503,
            climate="Warm temperate; mild winters (5-12°C), pleasant springs, festive vibrant summers.",
            recommended_days=4,
            transit_info="World-leading Yamanote loop and Tokyo Metro. Pasmo/Suica IC card covers all lines.",
            hero_image="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",
            daily_cost_budget=60.0, daily_cost_comfort=165.0, daily_cost_luxury=480.0,
            data_source="Tokyo Metropolitan Tourism Bureau", last_verified="2026-10-25"
        ),
        City(
            id="kyoto", country_id="japan", name="Kyoto",
            description="The ancient imperial capital of Japan, home to over a thousand golden Buddhist temples and tranquil bamboo groves.",
            latitude=35.0116, longitude=135.7681,
            climate="Continental basin; dazzling cherry blossoms in April, intense maple reds in November.",
            recommended_days=3,
            transit_info="Kyoto subway lines, scenic bus network, and rapid JR connections to Osaka and Nara.",
            hero_image="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
            daily_cost_budget=55.0, daily_cost_comfort=150.0, daily_cost_luxury=440.0,
            data_source="Kyoto City Tourism Association", last_verified="2026-10-25"
        ),
        # Switzerland
        City(
            id="zurich", country_id="switzerland", name="Zurich",
            description="Switzerland's sophisticated lakeside cultural capital, framed by distant Alpine snow peaks and a medieval Old Town.",
            latitude=47.3769, longitude=8.5417,
            climate="Mild continental; cool fresh lake breezes, warm summer bathing in Lake Zurich.",
            recommended_days=2,
            transit_info="VBZ trams, clean lake ferries, and Swiss Federal Railways (SBB) connections.",
            hero_image="https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&w=1200&q=80",
            daily_cost_budget=105.0, daily_cost_comfort=260.0, daily_cost_luxury=650.0,
            data_source="Zurich Tourism Board", last_verified="2026-10-25"
        ),
        City(
            id="interlaken", country_id="switzerland", name="Interlaken & Jungfrau",
            description="Nestled between two emerald glacial lakes and presided over by the towering Eiger, Mönch, and Jungfrau peaks.",
            latitude=46.6863, longitude=7.8632,
            climate="Alpine mountain climate; sunny summer alpine hiking and winter ski paradises.",
            recommended_days=3,
            transit_info="Jungfrau Railways cogwheel trains, lake steamers, and aerial cableway systems.",
            hero_image="https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80",
            daily_cost_budget=110.0, daily_cost_comfort=270.0, daily_cost_luxury=680.0,
            data_source="Interlaken Tourism", last_verified="2026-10-25"
        ),
        # Italy
        City(
            id="rome", country_id="italy", name="Rome",
            description="The Eternal City where ancient Roman amphitheaters, Renaissance palaces, and vibrant piazza life coexist.",
            latitude=41.9028, longitude=12.4964,
            climate="Mediterranean; warm golden springs, dry sunny summers, mild pleasant autumns.",
            recommended_days=4,
            transit_info="Metropolitana Metro Lines A, B, C, scenic electric minibuses, and highly walkable historic center.",
            hero_image="https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
            daily_cost_budget=65.0, daily_cost_comfort=170.0, daily_cost_luxury=490.0,
            data_source="Turismo Roma Official", last_verified="2026-10-25"
        ),
        City(
            id="florence", country_id="italy", name="Florence",
            description="Cradle of the Renaissance, celebrated for Brunelleschi's dome, Michelangelo's David, and the Arno River.",
            latitude=43.7696, longitude=11.2558,
            climate="Tuscan interior climate; picturesque golden afternoon light, crisp mornings.",
            recommended_days=3,
            transit_info="Compact, highly walkable UNESCO historic center with electric tramlines.",
            hero_image="https://images.unsplash.com/photo-1543429776-2782fc8e1acd?auto=format&fit=crop&w=1200&q=80",
            daily_cost_budget=62.0, daily_cost_comfort=160.0, daily_cost_luxury=460.0,
            data_source="Firenze Tourism", last_verified="2026-10-25"
        ),
        # France
        City(
            id="paris", country_id="france", name="Paris",
            description="The City of Light, synonymous with timeless Haussmannian avenues, monumental culture, and world-class bistros.",
            latitude=48.8566, longitude=2.3522,
            climate="Temperate oceanic; mild springs, sunny café terraces, romantic autumn foliage.",
            recommended_days=4,
            transit_info="Dense RATP Metro network with 300+ stations. RER regional trains connect airports.",
            hero_image="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
            daily_cost_budget=75.0, daily_cost_comfort=195.0, daily_cost_luxury=560.0,
            data_source="Paris Convention Bureau", last_verified="2026-10-25"
        ),
        # Iceland
        City(
            id="reykjavik", country_id="iceland", name="Reykjavik & Golden Circle",
            description="The world's northernmost capital, gateway to erupting geysers, tectonic rifts, and geothermal blue lagoons.",
            latitude=64.1466, longitude=-21.9426,
            climate="Subpolar maritime; vibrant cool summers (12°C), crisp starry aurora nights in winter.",
            recommended_days=3,
            transit_info="Strætó city buses, organized coach day-tours, and rental 4WD vehicles.",
            hero_image="https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1200&q=80",
            daily_cost_budget=95.0, daily_cost_comfort=240.0, daily_cost_luxury=620.0,
            data_source="Visit Reykjavik Official", last_verified="2026-10-25"
        ),
        # Spain
        City(
            id="barcelona", country_id="spain", name="Barcelona",
            description="The vibrant Catalan metropolis of Antoni Gaudí's fantastical Sagrada Família, gothic quarters, and sunlit Mediterranean beaches.",
            latitude=41.3879, longitude=2.1686,
            climate="Sunny coastal Mediterranean; warm breezy summers, mild pleasant winters.",
            recommended_days=4,
            transit_info="TMB Metro network, historic funiculars, and extensive seaside bicycle lanes.",
            hero_image="https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=80",
            daily_cost_budget=58.0, daily_cost_comfort=155.0, daily_cost_luxury=430.0,
            data_source="Turisme de Barcelona", last_verified="2026-10-25"
        ),
        # United Kingdom
        City(
            id="london", country_id="united_kingdom", name="London",
            description="The timeless royal metropolis on the Thames, home to historic palaces, the Tower of London, and world-class West End culture.",
            latitude=51.5074, longitude=-0.1278,
            climate="Temperate oceanic; mild pleasant springs, long summer evenings, cozy winter theater season.",
            recommended_days=4,
            transit_info="Iconic London Underground ('The Tube'), double-decker red buses, and Thames River Clippers.",
            hero_image="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
            daily_cost_budget=78.0, daily_cost_comfort=195.0, daily_cost_luxury=580.0,
            data_source="London & Partners Tourism", last_verified="2026-10-25"
        ),
        # UAE
        City(
            id="dubai", country_id="uae", name="Dubai",
            description="The awe-inspiring futuristic jewel of the Arabian Gulf, crowned by Burj Khalifa, man-made archipelagoes, and luxury desert sanctuaries.",
            latitude=25.2048, longitude=55.2708,
            climate="Subtropical sunny desert; warm pleasant winters (24°C), air-conditioned modern havens.",
            recommended_days=4,
            transit_info="Automated driverless Dubai Metro, luxury water abras, and ubiquitous modern taxi fleets.",
            hero_image="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
            daily_cost_budget=70.0, daily_cost_comfort=180.0, daily_cost_luxury=590.0,
            data_source="Dubai Tourism & Commerce Marketing", last_verified="2026-10-25"
        ),
        # Norway
        City(
            id="bergen", country_id="norway", name="Bergen & The Fjords",
            description="The historic Hanseatic gateway to Norway's colossal UNESCO western fjords, surrounded by seven majestic mountains.",
            latitude=60.3913, longitude=5.3221,
            climate="Maritime fjord climate; fresh crisp coastal air, majestic summer greenery, and snowy winter peaks.",
            recommended_days=3,
            transit_info="Fløibanen funicular, Bergen Light Rail, and electric fjord catamarans.",
            hero_image="https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1200&q=80",
            daily_cost_budget=85.0, daily_cost_comfort=210.0, daily_cost_luxury=540.0,
            data_source="Fjord Norway Tourism Board", last_verified="2026-10-25"
        ),
        # Greece
        City(
            id="santorini", country_id="greece", name="Santorini (Thira)",
            description="The world-famous volcanic caldera crowned by Oia's whitewashed cliffside cubist villas, blue-domed churches, and Aegean sunsets.",
            latitude=36.3932, longitude=25.4615,
            climate="Breezy Aegean Mediterranean; endless sunshine, refreshing Meltemi sea breezes.",
            recommended_days=3,
            transit_info="KTEL island coach network, rental vehicles, and scenic catamaran cruises.",
            hero_image="https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
            daily_cost_budget=75.0, daily_cost_comfort=190.0, daily_cost_luxury=580.0,
            data_source="South Aegean Tourism Directorate", last_verified="2026-10-25"
        )
    ]
    db.add_all(cities)

    # ========================================================
    # 3. ATTRACTIONS (REAL GPS COORDINATES & OPERATIONAL DATA)
    # ========================================================
    attractions = [
        # Tokyo
        Attraction(
            id="sensoji", city_id="tokyo", name="Senso-ji Temple & Nakamise-dori", category="culture",
            latitude=35.7148, longitude=139.7967, description="Tokyo's oldest Buddhist temple founded in 645 AD, entered through the monumental Kaminarimon Thunder Gate.",
            typical_duration_hours=1.5, open_time="06:00", close_time="17:00", closed_days="", ticket_price_usd=0.0,
            reservation_required=False, rating=4.8, uniqueness_score=0.95,
            tips="Visit early morning before 08:30 for tranquil photo opportunities.", data_source="Sensoji Temple Administration", last_verified="2026-10-25"
        ),
        Attraction(
            id="skytree", city_id="tokyo", name="Tokyo Skytree", category="viewpoint",
            latitude=35.7100, longitude=139.8107, description="At 634 meters, this broadcast tower offers panoramic 360-degree vistas stretching to Mount Fuji on clear mornings.",
            typical_duration_hours=2.0, open_time="10:00", close_time="21:00", closed_days="", ticket_price_usd=22.0,
            reservation_required=True, rating=4.7, uniqueness_score=0.90,
            tips="Book timed combo tickets online to bypass the main floor queue.", data_source="Tobu Tower Skytree Co.", last_verified="2026-10-25"
        ),
        Attraction(
            id="meiji_shrine", city_id="tokyo", name="Meiji Jingu Shrine & Forest", category="nature",
            latitude=35.6764, longitude=139.6993, description="A serene Shinto shrine enveloped in an evergreen forest of over 100,000 trees in the heart of Shibuya.",
            typical_duration_hours=1.5, open_time="06:00", close_time="18:00", closed_days="", ticket_price_usd=0.0,
            reservation_required=False, rating=4.8, uniqueness_score=0.92,
            tips="Bow once when crossing the monumental wooden Torii gate.", data_source="Meiji Jingu Administration", last_verified="2026-10-25"
        ),
        Attraction(
            id="shibuya_sky", city_id="tokyo", name="Shibuya Sky & Scramble Crossing", category="viewpoint",
            latitude=35.6580, longitude=139.7016, description="A dramatic open-air rooftop observation deck rising 229 meters directly above the world's busiest pedestrian intersection.",
            typical_duration_hours=1.5, open_time="10:00", close_time="22:30", closed_days="", ticket_price_usd=16.0,
            reservation_required=True, rating=4.9, uniqueness_score=0.97,
            tips="Lockers are mandatory on the roof for loose items.", data_source="Tokyu Corporation", last_verified="2026-10-25"
        ),
        # Kyoto
        Attraction(
            id="fushimi_inari", city_id="kyoto", name="Fushimi Inari-taisha Shrine", category="culture",
            latitude=34.9671, longitude=135.7727, description="The legendary Shinto shrine famous for thousands of vermilion torii gates winding up sacred Mount Inari.",
            typical_duration_hours=2.5, open_time="00:00", close_time="23:59", closed_days="", ticket_price_usd=0.0,
            reservation_required=False, rating=4.9, uniqueness_score=0.98,
            tips="Open 24 hours. Hike at dusk or early sunrise (07:00) for a quiet mystical atmosphere.", data_source="Fushimi Inari Head Shrine", last_verified="2026-10-25"
        ),
        Attraction(
            id="kinkakuji", city_id="kyoto", name="Kinkaku-ji (The Golden Pavilion)", category="culture",
            latitude=35.0394, longitude=135.7292, description="A Zen Buddhist temple whose top two floors are completely covered in gleaming gold leaf, mirrored across a tranquil pond.",
            typical_duration_hours=1.5, open_time="09:00", close_time="17:00", closed_days="", ticket_price_usd=3.5,
            reservation_required=False, rating=4.7, uniqueness_score=0.95,
            tips="Morning light creates pristine reflections across the Kyoko-chi mirror pond.", data_source="Rinzai Zen Sect", last_verified="2026-10-25"
        ),
        # Switzerland
        Attraction(
            id="zurich_altstadt", city_id="zurich", name="Zurich Altstadt & Lindenhof Hill", category="culture",
            latitude=47.3725, longitude=8.5410, description="Cobblestone medieval lanes lined with guild houses, Grossmünster cathedral towers, and the scenic Lindenhof lookout.",
            typical_duration_hours=2.0, open_time="07:00", close_time="20:00", closed_days="", ticket_price_usd=0.0,
            reservation_required=False, rating=4.7, uniqueness_score=0.89,
            tips="Climb Grossmünster Karlsturm tower for panoramic lake vistas.", data_source="Zürich Tourism", last_verified="2026-10-25"
        ),
        Attraction(
            id="jungfraujoch", city_id="interlaken", name="Jungfraujoch — Top of Europe", category="viewpoint",
            latitude=46.5475, longitude=7.9825, description="Europe's highest railway station at 3,454m altitude, overlooking the colossal Great Aletsch Glacier ice world.",
            typical_duration_hours=4.5, open_time="08:00", close_time="16:30", closed_days="", ticket_price_usd=165.0,
            reservation_required=True, rating=4.9, uniqueness_score=0.99,
            tips="Board the high-tech Eiger Express tricable gondola from Grindelwald to save 47 minutes.", data_source="Jungfraubahn Holding AG", last_verified="2026-10-25"
        ),
        # Rome
        Attraction(
            id="colosseum", city_id="rome", name="Colosseum & Roman Forum", category="architecture",
            latitude=41.8902, longitude=12.4922, description="The monumental Flavian Amphitheatre completed in 80 AD alongside the political heart of the Roman Empire.",
            typical_duration_hours=3.0, open_time="08:30", close_time="19:00", closed_days="", ticket_price_usd=22.0,
            reservation_required=True, rating=4.9, uniqueness_score=0.99,
            tips="Mandatory timed-entry reservation. Book early.", data_source="Parco Archeologico del Colosseo", last_verified="2026-10-25"
        ),
        Attraction(
            id="vatican_museums", city_id="rome", name="Vatican Museums & Sistine Chapel", category="culture",
            latitude=41.9065, longitude=12.4536, description="Inestimable classical sculptures and Michelangelo's awe-inspiring ceiling frescoes depicting The Creation of Adam.",
            typical_duration_hours=3.5, open_time="08:00", close_time="19:00", closed_days="Sunday", ticket_price_usd=24.0,
            reservation_required=True, rating=4.9, uniqueness_score=0.99,
            tips="Closed Sundays. Strict dress code: shoulders and knees must be covered.", data_source="Musei Vaticani", last_verified="2026-10-25"
        ),
        # Paris
        Attraction(
            id="eiffel_tower", city_id="paris", name="Eiffel Tower (Tour Eiffel)", category="architecture",
            latitude=48.8584, longitude=2.2945, description="Gustave Eiffel's 330m wrought-iron marvel built for the 1889 World's Fair, illuminating the Parisian skyline.",
            typical_duration_hours=2.5, open_time="09:30", close_time="23:45", closed_days="", ticket_price_usd=32.0,
            reservation_required=True, rating=4.8, uniqueness_score=0.98,
            tips="The tower sparkles for 5 minutes at the top of every hour after dark.", data_source="SETE Tour Eiffel", last_verified="2026-10-25"
        ),
        Attraction(
            id="louvre_museum", city_id="paris", name="Musée du Louvre & Pyramid", category="culture",
            latitude=48.8606, longitude=2.3376, description="The world's most visited museum, housing over 35,000 masterworks including Leonardo's Mona Lisa and the Venus de Milo.",
            typical_duration_hours=3.5, open_time="09:00", close_time="18:00", closed_days="Tuesday", ticket_price_usd=24.0,
            reservation_required=True, rating=4.9, uniqueness_score=0.99,
            tips="Closed Tuesdays! Friday evening opening extends to 21:45.", data_source="Établissement Public du Musée du Louvre", last_verified="2026-10-25"
        ),
        # Iceland
        Attraction(
            id="blue_lagoon", city_id="reykjavik", name="Blue Lagoon Geothermal Spa", category="nature",
            latitude=63.8804, longitude=-22.4495, description="Mineral-rich 39°C milky cyan waters nestled amidst a black lava field on the Reykjanes Peninsula.",
            typical_duration_hours=3.0, open_time="08:00", close_time="21:00", closed_days="", ticket_price_usd=90.0,
            reservation_required=True, rating=4.8, uniqueness_score=0.97,
            tips="Pre-booking is strictly mandatory. Perfect en route to or from Keflavik Airport.", data_source="Blue Lagoon Iceland", last_verified="2026-10-25"
        ),
        # Spain - Barcelona
        Attraction(
            id="sagrada_familia", city_id="barcelona", name="Basílica de la Sagrada Família", category="architecture",
            latitude=41.4036, longitude=2.1744, description="Antoni Gaudí's soaring UNESCO modernist masterpiece of organic stone spires, stained glass forest light, and Nativity facades.",
            typical_duration_hours=2.5, open_time="09:00", close_time="18:00", closed_days="", ticket_price_usd=28.0,
            reservation_required=True, rating=4.9, uniqueness_score=0.99,
            tips="Book morning tower ascension for views across Barcelona to the Mediterranean sea.", data_source="Basílica de la Sagrada Família Foundation", last_verified="2026-10-25"
        ),
        Attraction(
            id="park_guell", city_id="barcelona", name="Park Güell Monumental Zone", category="nature",
            latitude=41.4145, longitude=2.1527, description="Gaudí's fairytale park featuring whimsical multicolored mosaic salamanders, serpentine benches, and city views.",
            typical_duration_hours=2.0, open_time="09:30", close_time="19:30", closed_days="", ticket_price_usd=11.0,
            reservation_required=True, rating=4.7, uniqueness_score=0.94,
            tips="Arrive 15 minutes before your timed slot; access is strictly enforced.", data_source="Barcelona de Serveis Municipals", last_verified="2026-10-25"
        ),
        # London
        Attraction(
            id="tower_of_london", city_id="london", name="Tower of London & Crown Jewels", category="culture",
            latitude=51.5081, longitude=-0.0759, description="Historic 11th-century royal castle, fortress, and vault of the glittering British Crown Jewels guarded by the Yeoman Warders.",
            typical_duration_hours=3.0, open_time="09:00", close_time="17:30", closed_days="", ticket_price_usd=38.0,
            reservation_required=True, rating=4.8, uniqueness_score=0.97,
            tips="Join the complimentary Yeoman Warder ('Beefeater') guided walking tours leaving every 30 minutes.", data_source="Historic Royal Palaces", last_verified="2026-10-25"
        ),
        Attraction(
            id="british_museum", city_id="london", name="The British Museum", category="culture",
            latitude=51.5194, longitude=-0.1270, description="World-famous museum of human history and culture housing the Rosetta Stone, Parthenon Sculptures, and Egyptian mummies.",
            typical_duration_hours=3.0, open_time="10:00", close_time="17:00", closed_days="", ticket_price_usd=0.0,
            reservation_required=True, rating=4.8, uniqueness_score=0.98,
            tips="General admission is 100% free; timed booking recommended for peak hours.", data_source="Trustees of the British Museum", last_verified="2026-10-25"
        ),
        # Dubai
        Attraction(
            id="burj_khalifa", city_id="dubai", name="Burj Khalifa — At The Top", category="viewpoint",
            latitude=25.1972, longitude=55.2744, description="The world's tallest architectural structure at 828 meters, featuring sky-high observation decks on Levels 124, 125, and 148.",
            typical_duration_hours=2.0, open_time="08:00", close_time="23:00", closed_days="", ticket_price_usd=48.0,
            reservation_required=True, rating=4.8, uniqueness_score=0.99,
            tips="Book prime sunset slots to witness the transition from day to illuminated desert skyline.", data_source="Emaar Properties", last_verified="2026-10-25"
        ),
        Attraction(
            id="dubai_mall_fountain", city_id="dubai", name="The Dubai Fountain & Lake Show", category="entertainment",
            latitude=25.1953, longitude=55.2784, description="The world's largest choreographed fountain system shooting water 150m high in sync with classical and contemporary music.",
            typical_duration_hours=1.5, open_time="18:00", close_time="23:00", closed_days="", ticket_price_usd=0.0,
            reservation_required=False, rating=4.8, uniqueness_score=0.95,
            tips="Performances run every 30 minutes after 18:00; best views from the Souk Al Bahar bridge.", data_source="Emaar Entertainment", last_verified="2026-10-25"
        ),
        # Norway - Bergen
        Attraction(
            id="bryggen_wharf", city_id="bergen", name="Bryggen Hanseatic Wharf", category="culture",
            latitude=60.3975, longitude=5.3244, description="UNESCO World Heritage series of colorful 14th-century wooden mercantile buildings lining the historic harbour.",
            typical_duration_hours=2.0, open_time="08:00", close_time="20:00", closed_days="", ticket_price_usd=0.0,
            reservation_required=False, rating=4.7, uniqueness_score=0.94,
            tips="Wander through the narrow wooden passageways behind the facades to explore artist workshops.", data_source="Stiftelsen Bryggen", last_verified="2026-10-25"
        ),
        Attraction(
            id="floibanen_funicular", city_id="bergen", name="Fløibanen Funicular & Mount Fløyen", category="viewpoint",
            latitude=60.3963, longitude=5.3283, description="Ascend 320 meters in 6 minutes to panoramic outlooks over Bergen's peninsula, islands, and surrounding blue fjords.",
            typical_duration_hours=2.0, open_time="07:30", close_time="23:00", closed_days="", ticket_price_usd=16.0,
            reservation_required=False, rating=4.8, uniqueness_score=0.93,
            tips="Hike down through the serene mossy Troll Forest back to the city center.", data_source="Fløibanen AS", last_verified="2026-10-25"
        ),
        # Greece - Santorini
        Attraction(
            id="oia_sunset_caldera", city_id="santorini", name="Oia Village & Caldera Viewpoint", category="viewpoint",
            latitude=36.4618, longitude=25.3753, description="The quintessential Greek postcard: whitewashed windmills and Aegean blue domes perched dramatically on volcanic cliffs.",
            typical_duration_hours=2.5, open_time="00:00", close_time="23:59", closed_days="", ticket_price_usd=0.0,
            reservation_required=False, rating=4.9, uniqueness_score=0.98,
            tips="Gather at the Byzantine Castle ruins at least 1 hour before sunset.", data_source="Municipality of Thira", last_verified="2026-10-25"
        ),
        Attraction(
            id="akrotiri_prehistoric", city_id="santorini", name="Prehistoric City of Akrotiri", category="culture",
            latitude=36.3512, longitude=25.4034, description="The 'Minoan Pompeii' — an ancient Bronze Age settlement frozen in time beneath volcanic ash from the 16th century BC.",
            typical_duration_hours=2.0, open_time="08:30", close_time="15:30", closed_days="Tuesday", ticket_price_usd=14.0,
            reservation_required=False, rating=4.7, uniqueness_score=0.96,
            tips="Sheltered under an eco-friendly bioclimatic canopy; excellent shaded visit during midday sun.", data_source="Hellenic Ministry of Culture", last_verified="2026-10-25"
        )
    ]
    db.add_all(attractions)

    # ========================================================
    # 4. ACCOMMODATIONS (AUTHENTIC HOSPITALITY TIERS)
    # ========================================================
    accommodations = [
        # Tokyo
        Accommodation(id="acc_hoshinoya_tokyo", city_id="tokyo", name="Hoshinoya Tokyo (Luxury Ryokan Tower)", tier="luxury", location="Otemachi, Financial District", nightly_price_usd=680.0, amenities="Top-floor onsen, Tatami floors, Michelin Kaiseki", rating=4.9, data_source="Hoshino Resorts", last_verified="2026-10-25"),
        Accommodation(id="acc_richmond_tokyo", city_id="tokyo", name="Richmond Hotel Premier Tokyo", tier="comfort", location="Oshiage (Skytree)", nightly_price_usd=145.0, amenities="Modern design, Japanese breakfast, High-speed Wi-Fi", rating=4.6, data_source="Richmond Hotels", last_verified="2026-10-25"),
        Accommodation(id="acc_khaosan_tokyo", city_id="tokyo", name="Khaosan World Asakusa", tier="budget", location="Asakusa", nightly_price_usd=42.0, amenities="Private budget pods, Social terrace", rating=4.3, data_source="Hostelworld Registry", last_verified="2026-10-25"),
        # Barcelona
        Accommodation(id="acc_hotel_arts", city_id="barcelona", name="Hotel Arts Barcelona (Ritz-Carlton)", tier="luxury", location="Port Olímpic Waterfront", nightly_price_usd=620.0, amenities="Panoramic Mediterranean vistas, 2-Michelin-star Enoteca", rating=4.9, data_source="Marriott Luxury", last_verified="2026-10-25"),
        Accommodation(id="acc_h10_cubik", city_id="barcelona", name="H10 Cubik Hotel", tier="comfort", location="Via Laietana, Gothic Quarter", nightly_price_usd=165.0, amenities="Rooftop plunge pool, Mid-century design", rating=4.7, data_source="H10 Hotels", last_verified="2026-10-25"),
        Accommodation(id="acc_generator_bcn", city_id="barcelona", name="Generator Hostel Barcelona", tier="budget", location="Gràcia Bohemian District", nightly_price_usd=38.0, amenities="Design lounge, Shared & private rooms", rating=4.3, data_source="Generator Hostels", last_verified="2026-10-25"),
        # London
        Accommodation(id="acc_the_savoy", city_id="london", name="The Savoy (Fairmont)", tier="luxury", location="Strand on the River Thames", nightly_price_usd=890.0, amenities="Edwardian & Art Deco prestige, Butler service, American Bar", rating=4.9, data_source="Fairmont Luxury", last_verified="2026-10-25"),
        Accommodation(id="acc_citizenm_london", city_id="london", name="citizenM Tower of London", tier="comfort", location="Directly above Tower Hill Station", nightly_price_usd=185.0, amenities="Rooftop bar overlooking the Tower, XL King beds", rating=4.6, data_source="citizenM Hotels", last_verified="2026-10-25"),
        # Dubai
        Accommodation(id="acc_burj_al_arab", city_id="dubai", name="Burj Al Arab Jumeirah", tier="luxury", location="Private Island, Jumeirah Beach", nightly_price_usd=1400.0, amenities="Duplex suites, 24k gold interior, Private beach, Talise Spa", rating=4.9, data_source="Jumeirah Group", last_verified="2026-10-25"),
        Accommodation(id="acc_rove_downtown", city_id="dubai", name="Rove Downtown Dubai", tier="comfort", location="Downtown near Burj Khalifa", nightly_price_usd=130.0, amenities="Outdoor pool with Burj views, Reel Cinema, High-speed Wi-Fi", rating=4.6, data_source="Rove Hospitality", last_verified="2026-10-25"),
        # Santorini
        Accommodation(id="acc_canaves_oia", city_id="santorini", name="Canaves Oia Suites & Spa", tier="luxury", location="Oia Cliffside", nightly_price_usd=850.0, amenities="Private infinity plunge pools, Caldera sunset vistas", rating=4.9, data_source="Small Luxury Hotels", last_verified="2026-10-25"),
        Accommodation(id="acc_kavalari", city_id="santorini", name="Kavalari Hotel", tier="comfort", location="Fira Clifftop", nightly_price_usd=160.0, amenities="Traditional cave rooms, Sun terrace", rating=4.5, data_source="Santorini Hospitality", last_verified="2026-10-25")
    ]
    db.add_all(accommodations)

    # ========================================================
    # 5. FOOD OPTIONS (AUTHENTIC SPECIALTIES & RESTAURANTS)
    # ========================================================
    foods = [
        # Tokyo
        FoodOption(id="food_ginza_kojyu", city_id="tokyo", name="Ginza Kojyu (Michelin Kaiseki)", category="fine_dining", specialty="Seasonal multi-course Kaiseki featuring charcoal-grilled unagi and matsutake", avg_price_usd=220.0, dietary_options="Advance notification for pescatarian", location="Ginza", data_source="Michelin Tokyo", last_verified="2026-10-25"),
        FoodOption(id="food_afuri_tokyo", city_id="tokyo", name="Afuri Ramen Ebisu", category="casual", specialty="Yuzu Shio Ramen with light chicken-dashi broth", avg_price_usd=13.0, dietary_options="Vegan ramen available", location="Ebisu", data_source="Tokyo Dining Guide", last_verified="2026-10-25"),
        # Barcelona
        FoodOption(id="food_tickets_bar", city_id="barcelona", name="Teatro Kitchen & Tapas Bar", category="fine_dining", specialty="Avant-garde Catalan creative tapas, spherical olives, and Iberian jamón", avg_price_usd=120.0, dietary_options="Gluten-free & seafood selections", location="Avinguda del Paral·lel", data_source="Guía Repsol", last_verified="2026-10-25"),
        FoodOption(id="food_boqueria_stalls", city_id="barcelona", name="Mercat de la Boqueria Tapas Stalls", category="street_market", specialty="Gambas al ajillo, Jamón Ibérico de bellota, Patatas bravas", avg_price_usd=16.0, dietary_options="Seafood, vegetarian pinchos", location="La Rambla", data_source="Mercat de la Boqueria", last_verified="2026-10-25"),
        # London
        FoodOption(id="food_rules_london", city_id="london", name="Rules Restaurant (London's Oldest, 1798)", category="fine_dining", specialty="Classic British roast beef with Yorkshire pudding and game pie", avg_price_usd=85.0, dietary_options="Traditional English menu", location="Maiden Lane, Covent Garden", data_source="Historic London Gastronomy", last_verified="2026-10-25"),
        FoodOption(id="food_borough_market", city_id="london", name="Borough Market Artisan Stalls", category="street_market", specialty="Artisan grilled cheese toasties, Cumberland sausages, English oysters", avg_price_usd=15.0, dietary_options="Extensive vegan & vegetarian options", location="Southwark", data_source="Borough Market Trust", last_verified="2026-10-25"),
        # Dubai
        FoodOption(id="food_at_mosphere", city_id="dubai", name="At.mosphere Burj Khalifa (Level 122)", category="fine_dining", specialty="European fine dining 442 meters above the clouds", avg_price_usd=195.0, dietary_options="Halal certified, vegetarian tasting menus", location="Burj Khalifa", data_source="Dubai Michelin Guide", last_verified="2026-10-25"),
        FoodOption(id="food_al_ustad", city_id="dubai", name="Al Ustad Special Kebab (Since 1978)", category="casual", specialty="Legendary marinated chicken and lamb kebabs with saffron rice", avg_price_usd=14.0, dietary_options="100% Halal certified", location="Al Fahidi, Meena Bazaar", data_source="Heritage Culinary Guide", last_verified="2026-10-25")
    ]
    db.add_all(foods)

    # ========================================================
    # 6. TRANSPORT OPTIONS
    # ========================================================
    transports = [
        TransportOption(id="tr_shinkansen", origin="Tokyo", destination="Kyoto", mode="bullet_train", duration_hours=2.25, cost_usd=96.0, frequency="Every 10-15 mins", notes="320 km/h Shinkansen with Mount Fuji views.", data_source="JR Central", last_verified="2026-10-25"),
        TransportOption(id="tr_ave_barcelona", origin="Madrid", destination="Barcelona", mode="bullet_train", duration_hours=2.5, cost_usd=65.0, frequency="Hourly AVE service", notes="High-speed rail direct between city centers.", data_source="Renfe Operadora", last_verified="2026-10-25"),
        TransportOption(id="tr_eurostar", origin="London", destination="Paris", mode="bullet_train", duration_hours=2.25, cost_usd=88.0, frequency="Frequent daily departures", notes="Channel Tunnel high-speed connection.", data_source="Eurostar International", last_verified="2026-10-25")
    ]
    db.add_all(transports)

    db.commit()
    db.close()
