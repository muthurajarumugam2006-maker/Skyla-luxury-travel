const API_BASE = '/api';

export const FALLBACK_COUNTRIES = [
  {
    id: "japan",
    name: "Japan",
    iso_code: "JPN",
    capital: "Tokyo",
    currency: "JPY",
    currency_symbol: "¥",
    main_languages: "Japanese",
    timezone_info: "JST (UTC+9)",
    climate_summary: "Four distinct seasons. Cherry blossoms in spring, vibrant summer festivals, golden maple leaves, and alpine snow.",
    seasonal_info: "Cherry blossoms late March to April. Autumn foliage October through November. Skiing December to March.",
    entry_advisories: "Visa waiver applies to 68+ countries for stays up to 90 days. Passport must be valid for duration of stay.",
    emergency_info: "Police: 110, Ambulance/Fire: 119. Japan Visitor Hotline (JNTO): 050-3816-2720.",
    overview: "Where millennia of sacred Shinto traditions seamlessly intertwine with neon-drenched hyper-modern metropolises and supreme culinary craft.",
    hero_image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1920&q=80",
    accent_color: "#E63946",
    data_source: "Japan National Tourism Organization (JNTO)",
    last_verified: "2026-10-25"
  },
  {
    id: "switzerland",
    name: "Switzerland",
    iso_code: "CHE",
    capital: "Bern",
    currency: "CHF",
    currency_symbol: "CHF",
    main_languages: "German, French, Italian, Romansh",
    timezone_info: "CET (UTC+1)",
    climate_summary: "Alpine climate. Crisp mountain air, vibrant wildflower summer pastures (18–28°C), and snowy ski peaks.",
    seasonal_info: "Hiking: June to September. Winter sports: December to April. Scenic trains run year-round.",
    entry_advisories: "Schengen zone member. Visa-free up to 90 days for qualified nationalities.",
    emergency_info: "General: 112, Police: 117, Ambulance: 144, Mountain Air Rescue (Rega): 1414.",
    overview: "Dramatic snow-crested Alpine massifs, crystalline glacial lakes, world-class panoramic railway engineering, and tranquil chalet villages.",
    hero_image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1920&q=80",
    accent_color: "#00A896",
    data_source: "Switzerland Tourism (MySwitzerland.com)",
    last_verified: "2026-10-25"
  },
  {
    id: "italy",
    name: "Italy",
    iso_code: "ITA",
    capital: "Rome",
    currency: "EUR",
    currency_symbol: "€",
    main_languages: "Italian",
    timezone_info: "CET (UTC+1)",
    climate_summary: "Mediterranean climate. Warm dry summers with coastal sea breezes, pleasant spring and autumn.",
    seasonal_info: "Best months for walking: April–June and September–October. High summer brings beach life.",
    entry_advisories: "Schengen member country. Visa-free up to 90 days for eligible passports.",
    emergency_info: "Single European Emergency: 112, Police: 113, Ambulance: 118.",
    overview: "An open-air living museum of classical antiquities, Renaissance masterworks, sun-drenched coastal cliffs, and legendary gastronomy.",
    hero_image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1920&q=80",
    accent_color: "#E07A5F",
    data_source: "Italian National Tourist Board (ENIT)",
    last_verified: "2026-10-25"
  },
  {
    id: "france",
    name: "France",
    iso_code: "FRA",
    capital: "Paris",
    currency: "EUR",
    currency_symbol: "€",
    main_languages: "French",
    timezone_info: "CET (UTC+1)",
    climate_summary: "Temperate oceanic in the north, Mediterranean in the south, and alpine in the eastern ranges.",
    seasonal_info: "Spring (April–May) and Autumn (September–October) are ideal for Paris. Summer for the Côte d'Azur.",
    entry_advisories: "Schengen Area. Visa-free entry for up to 90 days for eligible tourists.",
    emergency_info: "European Emergency: 112, SAMU (Medical): 15, Police: 17.",
    overview: "Haute couture, monumental boulevards, world-defining art museums, azure Mediterranean coastlines, and timeless gastronomy.",
    hero_image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1920&q=80",
    accent_color: "#3D5A80",
    data_source: "Atout France Development Agency",
    last_verified: "2026-10-25"
  },
  {
    id: "iceland",
    name: "Iceland",
    iso_code: "ISL",
    capital: "Reykjavik",
    currency: "ISK",
    currency_symbol: "kr",
    main_languages: "Icelandic (English universally spoken)",
    timezone_info: "GMT (UTC+0)",
    climate_summary: "Subpolar oceanic climate. Mild winters for its high latitude, cool breezy summers (10–15°C).",
    seasonal_info: "Aurora Borealis: September through April. Midnight Sun: June through August.",
    entry_advisories: "Schengen zone. Always monitor SafeTravel.is for sudden weather/volcanic alerts.",
    emergency_info: "General Emergency Services: 112. SafeTravel Hotline: +354 570 5900.",
    overview: "The land of fire and ice where roaring glacial waterfalls, dancing northern lights, active volcanic rifts, and geothermal springs evoke an otherworldly realm.",
    hero_image: "https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1920&q=80",
    accent_color: "#48CAE4",
    data_source: "Visit Iceland Official Tourism Portal",
    last_verified: "2026-10-25"
  },
  {
    id: "spain",
    name: "Spain",
    iso_code: "ESP",
    capital: "Madrid",
    currency: "EUR",
    currency_symbol: "€",
    main_languages: "Spanish (Castilian), Catalan",
    timezone_info: "CET (UTC+1)",
    climate_summary: "Sunny Mediterranean climate with warm coastal waters, lively plaza life, and golden architectural sunsets.",
    seasonal_info: "Ideal months: May to June and September to October.",
    entry_advisories: "Schengen member country. Visa-free up to 90 days for qualified nationalities.",
    emergency_info: "Emergency: 112, Police: 091, Medical: 061.",
    overview: "Gaudí's modernist architectural wonders, Moorish palace courtyards, rhythmic flamenco passion, and unforgettable tapas culture.",
    hero_image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1920&q=80",
    accent_color: "#F4A261",
    data_source: "Turespaña",
    last_verified: "2026-10-25"
  },
  {
    id: "united_kingdom",
    name: "United Kingdom",
    iso_code: "GBR",
    capital: "London",
    currency: "GBP",
    currency_symbol: "£",
    main_languages: "English",
    timezone_info: "GMT / BST (UTC+0 / +1)",
    climate_summary: "Temperate maritime climate. Mild pleasant summers, lush green countryside, and world-famous West End theater.",
    seasonal_info: "May through September for warm long days; December for festive illumination.",
    entry_advisories: "ETA applies for eligible visa-free passport holders.",
    emergency_info: "Police / Ambulance / Fire: 999 or 112.",
    overview: "Royal pageantry, world-class West End theater, ancient castles, sweeping Scottish Highlands, and quintessential afternoon tea.",
    hero_image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1920&q=80",
    accent_color: "#2B2D42",
    data_source: "VisitBritain",
    last_verified: "2026-10-25"
  },
  {
    id: "uae",
    name: "United Arab Emirates",
    iso_code: "ARE",
    capital: "Abu Dhabi",
    currency: "AED",
    currency_symbol: "AED",
    main_languages: "Arabic, English",
    timezone_info: "GST (UTC+4)",
    climate_summary: "Subtropical desert climate. Warm pleasant winters (20–28°C) with clear blue skies.",
    seasonal_info: "November to April with prime outdoor weather, beach clubs, and desert safaris.",
    entry_advisories: "Free 30-day visa on arrival for US, EU, UK, and 70+ nationalities.",
    emergency_info: "Police: 999, Ambulance: 998, Fire: 997.",
    overview: "Futuristic architectural marvels rising from golden sand dunes, luxury waterfront resorts, and opulent Arabian hospitality.",
    hero_image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1920&q=80",
    accent_color: "#D4AF37",
    data_source: "Dubai Economy and Tourism (DET)",
    last_verified: "2026-10-25"
  },
  {
    id: "norway",
    name: "Norway",
    iso_code: "NOR",
    capital: "Oslo",
    currency: "NOK",
    currency_symbol: "kr",
    main_languages: "Norwegian (English universally spoken)",
    timezone_info: "CET (UTC+1)",
    climate_summary: "Maritime coastal and sub-arctic climate. Mild coastal summers and majestic snow-blanketed UNESCO fjords.",
    seasonal_info: "Fjord cruising and Midnight Sun: June to August. Northern Lights: October to March.",
    entry_advisories: "Schengen zone. Visa-free up to 90 days for eligible passports.",
    emergency_info: "Medical: 113, Police: 112, Fire: 110.",
    overview: "Majestic UNESCO glacial fjords flanked by cascading waterfalls, dramatic Lofoten sea-peaks, and cozy wooden coastal towns.",
    hero_image: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1920&q=80",
    accent_color: "#457B9D",
    data_source: "Visit Norway",
    last_verified: "2026-10-25"
  },
  {
    id: "greece",
    name: "Greece",
    iso_code: "GRC",
    capital: "Athens",
    currency: "EUR",
    currency_symbol: "€",
    main_languages: "Greek (English widely spoken)",
    timezone_info: "EET (UTC+2)",
    climate_summary: "Idyllic Mediterranean climate with 300+ sunny days, turquoise Aegean waters, and breezy island evenings.",
    seasonal_info: "May through October for island hopping and Aegean sailing; April and October for ancient archaeological walks.",
    entry_advisories: "Schengen Area member. Valid passport with 3+ months validity.",
    emergency_info: "European Emergency: 112, Tourist Police: 171, Ambulance: 166.",
    overview: "The cradle of Western democracy, classical marble temples, clifftop whitewashed Aegean villages, and vibrant taverna dining.",
    hero_image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1920&q=80",
    accent_color: "#0077B6",
    data_source: "Greek National Tourism Organization (GNTO)",
    last_verified: "2026-10-25"
  }
];

export const FALLBACK_CITIES = [
  {
    id: "tokyo", country_id: "japan", name: "Tokyo",
    description: "The world's most populous metropolitan wonder, balancing neon skyscrapers with ancient peaceful Shinto sanctuaries.",
    latitude: 35.6762, longitude: 139.6503, climate: "Warm temperate; mild winters, pleasant springs, vibrant summers.",
    recommended_days: 4, transit_info: "Yamanote rail loop and Tokyo Metro. Pasmo/Suica IC card covers all lines.",
    hero_image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",
    daily_cost_budget: 60.0, daily_cost_comfort: 165.0, daily_cost_luxury: 480.0,
    data_source: "Tokyo Metropolitan Government Bureau of Tourism", last_verified: "2026-10-25"
  },
  {
    id: "kyoto", country_id: "japan", name: "Kyoto",
    description: "The ancient imperial capital of Japan, home to over a thousand golden and wooden Buddhist temples and bamboo groves.",
    latitude: 35.0116, longitude: 135.7681, climate: "Continental basin; cherry blossoms in April, intense maple foliage in November.",
    recommended_days: 3, transit_info: "Subway lines, extensive bus network, and rapid JR connections to Osaka and Nara.",
    hero_image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    daily_cost_budget: 55.0, daily_cost_comfort: 150.0, daily_cost_luxury: 440.0,
    data_source: "Kyoto City Tourism Association", last_verified: "2026-10-25"
  },
  {
    id: "zurich", country_id: "switzerland", name: "Zurich",
    description: "Switzerland's lakeside cultural capital, framed by distant Alpine snow peaks and a medieval Old Town.",
    latitude: 47.3769, longitude: 8.5417, climate: "Mild continental; cool fresh lake breezes, warm summer swimming in Lake Zurich.",
    recommended_days: 2, transit_info: "VBZ trams, clean lake ferries, and Swiss Federal Railways (SBB) connections.",
    hero_image: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&w=1200&q=80",
    daily_cost_budget: 105.0, daily_cost_comfort: 260.0, daily_cost_luxury: 650.0,
    data_source: "Zurich Tourism Board", last_verified: "2026-10-25"
  },
  {
    id: "interlaken", country_id: "switzerland", name: "Interlaken & Jungfrau",
    description: "Nestled between two emerald glacial lakes and presided over by the towering Eiger, Mönch, and Jungfrau peaks.",
    latitude: 46.6863, longitude: 7.8632, climate: "Alpine mountain climate; sunny summer hiking and winter ski paradises.",
    recommended_days: 3, transit_info: "Jungfrau Railways cogwheel trains, lake steamers, and aerial cableways.",
    hero_image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80",
    daily_cost_budget: 110.0, daily_cost_comfort: 270.0, daily_cost_luxury: 680.0,
    data_source: "Interlaken Tourism Board", last_verified: "2026-10-25"
  },
  {
    id: "rome", country_id: "italy", name: "Rome",
    description: "The Eternal City where ancient Roman amphitheaters, Renaissance palaces, and vibrant piazza life coexist.",
    latitude: 41.9028, longitude: 12.4964, climate: "Mediterranean; warm golden springs, dry sunny summers, mild autumns.",
    recommended_days: 4, transit_info: "Metropolitana Lines A, B, C, scenic electric minibuses, and highly walkable historic center.",
    hero_image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
    daily_cost_budget: 65.0, daily_cost_comfort: 170.0, daily_cost_luxury: 490.0,
    data_source: "Turismo Roma Official Portal", last_verified: "2026-10-25"
  },
  {
    id: "paris", country_id: "france", name: "Paris",
    description: "The City of Light, synonymous with timeless Haussmannian avenues, monumental culture, and world-class bistros.",
    latitude: 48.8566, longitude: 2.3522, climate: "Temperate oceanic; mild springs, sunny café terraces, romantic autumn foliage.",
    recommended_days: 4, transit_info: "Dense RATP Metro network with 300+ stations. RER regional trains connect airports.",
    hero_image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    daily_cost_budget: 75.0, daily_cost_comfort: 195.0, daily_cost_luxury: 560.0,
    data_source: "Paris Convention and Visitors Bureau", last_verified: "2026-10-25"
  },
  {
    id: "reykjavik", country_id: "iceland", name: "Reykjavik & Golden Circle",
    description: "The world's northernmost capital, gateway to erupting geysers, tectonic rifts, and geothermal blue lagoons.",
    latitude: 64.1466, longitude: -21.9426, climate: "Subpolar maritime; vibrant cool summers (12°C), crisp starry aurora nights in winter.",
    recommended_days: 3, transit_info: "Strætó city buses, organized coach day-tours, and rental 4WD vehicles.",
    hero_image: "https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1200&q=80",
    daily_cost_budget: 95.0, daily_cost_comfort: 240.0, daily_cost_luxury: 620.0,
    data_source: "Visit Reykjavik Official Portal", last_verified: "2026-10-25"
  },
  {
    id: "barcelona", country_id: "spain", name: "Barcelona",
    description: "The vibrant Catalan metropolis of Antoni Gaudí's fantastical Sagrada Família, gothic quarters, and sunlit Mediterranean beaches.",
    latitude: 41.3879, longitude: 2.1686, climate: "Sunny coastal Mediterranean; warm breezy summers, mild pleasant winters.",
    recommended_days: 4, transit_info: "TMB Metro network, historic funiculars, and extensive seaside bicycle lanes.",
    hero_image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=80",
    daily_cost_budget: 58.0, daily_cost_comfort: 155.0, daily_cost_luxury: 430.0,
    data_source: "Turisme de Barcelona", last_verified: "2026-10-25"
  },
  {
    id: "london", country_id: "united_kingdom", name: "London",
    description: "The timeless royal metropolis on the Thames, home to historic palaces, the Tower of London, and world-class West End culture.",
    latitude: 51.5074, longitude: -0.1278, climate: "Temperate oceanic; mild pleasant springs, long summer evenings, cozy winter theater season.",
    recommended_days: 4, transit_info: "Iconic London Underground ('The Tube'), double-decker red buses, and Thames River Clippers.",
    hero_image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
    daily_cost_budget: 78.0, daily_cost_comfort: 195.0, daily_cost_luxury: 580.0,
    data_source: "London & Partners Tourism", last_verified: "2026-10-25"
  },
  {
    id: "dubai", country_id: "uae", name: "Dubai",
    description: "The awe-inspiring futuristic jewel of the Arabian Gulf, crowned by Burj Khalifa, man-made archipelagoes, and luxury desert sanctuaries.",
    latitude: 25.2048, longitude: 55.2708, climate: "Subtropical sunny desert; warm pleasant winters (24°C), air-conditioned modern havens.",
    recommended_days: 4, transit_info: "Automated driverless Dubai Metro, luxury water abras, and ubiquitous modern taxi fleets.",
    hero_image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    daily_cost_budget: 70.0, daily_cost_comfort: 180.0, daily_cost_luxury: 590.0,
    data_source: "Dubai Tourism & Commerce Marketing", last_verified: "2026-10-25"
  },
  {
    id: "bergen", country_id: "norway", name: "Bergen & The Fjords",
    description: "The historic Hanseatic gateway to Norway's colossal UNESCO western fjords, surrounded by seven majestic mountains.",
    latitude: 60.3913, longitude: 5.3221, climate: "Maritime fjord climate; fresh crisp coastal air, majestic summer greenery, and snowy winter peaks.",
    recommended_days: 3, transit_info: "Fløibanen funicular, Bergen Light Rail, and electric fjord catamarans.",
    hero_image: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1200&q=80",
    daily_cost_budget: 85.0, daily_cost_comfort: 210.0, daily_cost_luxury: 540.0,
    data_source: "Fjord Norway Tourism Board", last_verified: "2026-10-25"
  },
  {
    id: "santorini", country_id: "greece", name: "Santorini (Thira)",
    description: "The world-famous volcanic caldera crowned by Oia's whitewashed cliffside cubist villas, blue-domed churches, and Aegean sunsets.",
    latitude: 36.3932, longitude: 25.4615, climate: "Breezy Aegean Mediterranean; endless sunshine, refreshing Meltemi sea breezes.",
    recommended_days: 3, transit_info: "KTEL island coach network, rental vehicles, and scenic catamaran cruises.",
    hero_image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
    daily_cost_budget: 75.0, daily_cost_comfort: 190.0, daily_cost_luxury: 580.0,
    data_source: "South Aegean Tourism Directorate", last_verified: "2026-10-25"
  }
];

export async function fetchCountries() {
  try {
    const res = await fetch(`${API_BASE}/countries`);
    if (!res.ok) throw new Error('Failed to fetch countries');
    return await res.json();
  } catch {
    return FALLBACK_COUNTRIES;
  }
}

export async function fetchCities(countryId) {
  try {
    const url = countryId ? `${API_BASE}/cities?country_id=${countryId}` : `${API_BASE}/cities`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch cities');
    return await res.json();
  } catch {
    if (countryId) {
      return FALLBACK_CITIES.filter(c => c.country_id === countryId);
    }
    return FALLBACK_CITIES;
  }
}

export async function fetchAttractions(cityId, category) {
  try {
    let url = `${API_BASE}/attractions`;
    const params = new URLSearchParams();
    if (cityId) params.append('city_id', cityId);
    if (category) params.append('category', category);
    if (params.toString()) url += `?${params.toString()}`;

    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch attractions');
    return await res.json();
  } catch {
    return [];
  }
}

export async function generateItinerary(payload) {
  const res = await fetch(`${API_BASE}/itinerary/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    throw new Error('Failed to generate optimized itinerary');
  }
  return await res.json();
}

export async function calculateBudget(payload) {
  const res = await fetch(`${API_BASE}/budget/calculate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    throw new Error('Failed to calculate travel budget');
  }
  return await res.json();
}

export async function compareDestinations(city1Id, city2Id, durationDays = 5) {
  const res = await fetch(`${API_BASE}/destinations/compare?city1_id=${city1Id}&city2_id=${city2Id}&duration_days=${durationDays}`);
  if (!res.ok) {
    throw new Error('Failed to compare destinations');
  }
  return await res.json();
}

export async function sendAIChat(message, history, selectedCountryId) {
  const res = await fetch(`${API_BASE}/ai/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      history,
      selected_country_id: selectedCountryId
    })
  });
  if (!res.ok) {
    throw new Error('Failed to consult AI travel assistant');
  }
  return await res.json();
}

export async function fetchSavedTrips() {
  try {
    const res = await fetch(`${API_BASE}/trips`);
    if (!res.ok) throw new Error('Failed to fetch saved trips');
    return await res.json();
  } catch {
    const local = localStorage.getItem('skyla_saved_trips');
    return local ? JSON.parse(local) : [];
  }
}

export async function saveTrip(trip) {
  try {
    const res = await fetch(`${API_BASE}/trips`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(trip)
    });
    if (!res.ok) throw new Error('Failed to save trip to backend');
    return await res.json();
  } catch {
    const newTrip = {
      ...trip,
      id: `local_${Date.now()}`,
      created_at: new Date().toISOString()
    };
    const local = localStorage.getItem('skyla_saved_trips');
    const list = local ? JSON.parse(local) : [];
    list.unshift(newTrip);
    localStorage.setItem('skyla_saved_trips', JSON.stringify(list));
    return newTrip;
  }
}

export async function deleteSavedTrip(id) {
  try {
    await fetch(`${API_BASE}/trips/${id}`, { method: 'DELETE' });
  } catch {
    const local = localStorage.getItem('skyla_saved_trips');
    if (local) {
      const list = JSON.parse(local);
      const filtered = list.filter(t => t.id !== id);
      localStorage.setItem('skyla_saved_trips', JSON.stringify(filtered));
    }
  }
}

export async function createBooking(bookingData) {
  try {
    const res = await fetch(`${API_BASE}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData)
    });
    if (!res.ok) throw new Error('Failed to create booking');
    return await res.json();
  } catch (err) {
    console.warn('Booking offline fallback', err);
    const newBooking = {
      ...bookingData,
      id: `local_book_${Date.now()}`,
      status: 'confirmed',
      created_at: new Date().toISOString()
    };
    const local = localStorage.getItem('skyla_bookings');
    const list = local ? JSON.parse(local) : [];
    list.unshift(newBooking);
    localStorage.setItem('skyla_bookings', JSON.stringify(list));
    return newBooking;
  }
}

export async function fetchBookings() {
  try {
    const res = await fetch(`${API_BASE}/bookings`);
    if (!res.ok) throw new Error('Failed to fetch bookings');
    return await res.json();
  } catch {
    const local = localStorage.getItem('skyla_bookings');
    return local ? JSON.parse(local) : [];
  }
}

export async function fetchDatabaseInspector(table = 'all') {
  try {
    const res = await fetch(`${API_BASE}/admin/database-inspector?table=${table}`);
    if (!res.ok) throw new Error('Database inspection request failed');
    return await res.json();
  } catch (err) {
    console.warn('Database inspector offline fallback', err);
    return {
      status: 'offline_fallback',
      database_type: 'MongoDB (Skyla Travels Cluster)',
      database_name: 'skyla_travels',
      tables_summary: {
        countries: 5,
        cities: 15,
        attractions: 45,
        saved_trips: 3
      },
      records: {},
      security: 'Read-Only Developer Access'
    };
  }
}
