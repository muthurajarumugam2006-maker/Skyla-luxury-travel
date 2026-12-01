import React, { useState } from 'react';
import { Compass, ArrowRight, MapPin, Wind, Thermometer, Mountain, ChevronRight, ChevronLeft } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

const ODYSSEY_SCENES = [
  {
    id: "norway",
    step: "PHASE 01",
    title: "THE ARCTIC MIRROR FJORDS",
    subtitle: "Glacial Marine Escarpments & Sheer Granite Corridors",
    location: "Geiranger & Western Fjords",
    country: "NORWAY",
    coordinates: "69.6492° N, 18.9553° E",
    elevation: "1,500 m Vertical Walls",
    temperature: "8°C Maritime Sub-Arctic",
    windSpeed: "14 knots Fjord Breeze",
    safetyTier: "TIER-1 EXCELLENCE",
    image: "/videos/norway_4k.jpg",
    badge: "4K ARCTIC DRONE",
    description: "Cruising between sheer granite cliffs carved over two million years by glacial retreat. Emerald sea-lanes reflect crystalline waterfalls tumbling directly into the Arctic ocean.",
    telemetryHighlights: [
      { label: "Water Purity", value: "99.8% Glacial" },
      { label: "Navigational Depth", value: "340 Meters" },
      { label: "Quiet Zone Status", value: "100% Zero-Carbon" }
    ]
  },
  {
    id: "atlantic",
    step: "PHASE 02",
    title: "TITAN OCEAN ESCARPMENTS",
    subtitle: "700-Foot Atlantic Precipices & Wild Coastal Swells",
    location: "Cliffs of Moher & Atlantic Bluffs",
    country: "ATLANTIC OCEAN",
    coordinates: "52.9715° N, -9.4265° W",
    elevation: "214 m Coastal Drop",
    temperature: "14°C Oceanic Breeze",
    windSpeed: "28 knots Coastal Lift",
    safetyTier: "TIER-1 MONITORED",
    image: "/videos/atlantic_4k.jpg",
    badge: "4K ATLANTIC EXPEDITION",
    description: "High-speed aerial trajectory skimming the precipitous edge of the continent. Atlantic billows crash in thunderous plumes against 300-million-year-old limestone sea stacks.",
    telemetryHighlights: [
      { label: "Wave Energy", value: "76 kW/m Shoreline" },
      { label: "Vertical Ridge", value: "702 Feet" },
      { label: "Avian Sanctuary", value: "30,000 Pairs" }
    ]
  },
  {
    id: "london",
    step: "PHASE 03",
    title: "TOWER BRIDGE & HISTORIC MERIDIAN",
    subtitle: "Sovereign River Thames & Architectural Heritage",
    location: "River Thames & City of London",
    country: "UNITED KINGDOM",
    coordinates: "51.5055° N, -0.0754° W",
    elevation: "65 m Bridge Pinnacles",
    temperature: "18°C Temperate Maritime",
    windSpeed: "9 knots Urban Flow",
    safetyTier: "SOVEREIGN HIGH SECURITY",
    image: "/videos/london_4k.jpg",
    badge: "4K SOVEREIGN CRUISE",
    description: "Gliding along the historic serpentine path of the River Thames, soaring past Tower Bridge as royal bascules open. Centuries of empire and ultra-modern glass spires illuminate the twilight.",
    telemetryHighlights: [
      { label: "Tidal Rise", value: "7.0m Semi-Diurnal" },
      { label: "Bascule Weight", value: "1,100 Tons Each" },
      { label: "Airway Clearance", value: "ICAO London City" }
    ]
  },
  {
    id: "swiss",
    step: "PHASE 04",
    title: "THE CROWN OF ALPINE GLACIERS",
    subtitle: "3,500m High-Altitude Glacial Crags & Granular Snowpack",
    location: "Jungfrau & Matterhorn Ridge",
    country: "SWITZERLAND",
    coordinates: "46.5653° N, 8.5604° E",
    elevation: "3,571 m Sphinx Observatory",
    temperature: "-4°C Alpine Glacial",
    windSpeed: "22 knots Katabatic Wind",
    safetyTier: "REGA RESCUE PRE-CLEARED",
    image: "/videos/swiss_4k.jpg",
    badge: "4K ALPINE PEAKS",
    description: "Soaring into the pristine upper troposphere above 3,500-meter glacial ridges. The great Aletsch Glacier stretches 23 kilometers in silent majesty across Europe’s alpine summit.",
    telemetryHighlights: [
      { label: "Glacial Ice Thickness", value: "900 Meters Base" },
      { label: "Atmospheric Albedo", value: "0.85 Solar Reflex" },
      { label: "Oxygen Enrichment", value: "Medical Grade 98%" }
    ]
  },
  {
    id: "santorini",
    step: "PHASE 05",
    title: "CALDERA HORIZON & VOLCANIC CLIFFS",
    subtitle: "Aegean Azure Waters & Cliffside Whitewashed Architecture",
    location: "Oia Caldera & Aegean Basin",
    country: "GREECE",
    coordinates: "36.4618° N, 25.3753° E",
    elevation: "300 m Caldera Rim",
    temperature: "26°C Mediterranean Sun",
    windSpeed: "12 knots Meltemi Wind",
    safetyTier: "MARITIME CLEARANCE",
    image: "/videos/santorini_4k.jpg",
    badge: "4K AEGEAN RETREAT",
    description: "Sun-drenched coastal approach skimming clifftop whitewashed basilicas and sapphire infinity decks suspended 300 meters above submerged volcanic calderas.",
    telemetryHighlights: [
      { label: "Caldera Depth", value: "400 Meters Submerged" },
      { label: "Sunlight Index", value: "300+ Annual Days" },
      { label: "Helipad Transit", value: "Private Oia Heli-deck" }
    ]
  },
  {
    id: "tokyo",
    step: "PHASE 06",
    title: "CYBERPUNK SKYLINE & SACRED APEX",
    subtitle: "Hyper-Metropolitan Neon Matrix to Snow-Crested Mount Fuji",
    location: "Shibuya Sky & Mount Fuji Apex",
    country: "JAPAN",
    coordinates: "35.6595° N, 139.7005° E",
    elevation: "3,776 m Fuji Volcano",
    temperature: "16°C Urban Evening",
    windSpeed: "7 knots Metropolis Draft",
    safetyTier: "IMPERIAL GUARD PROTOCOL",
    image: "/videos/tokyo_4k.jpg",
    badge: "4K TOKYO NIGHTLINE",
    description: "Futuristic descent through illuminated skyscraper canyons into neon-saturated Shibuya corridors, with the majestic snow-capped silhouette of sacred Mount Fuji rising on the dawn horizon.",
    telemetryHighlights: [
      { label: "Bullet Rail Link", value: "320 km/h Shinkansen" },
      { label: "Michelin Star Density", value: "183 Starred Kitchens" },
      { label: "Safety Rating", value: "Rank 1 Global Safest" }
    ]
  },
  {
    id: "dubai",
    step: "PHASE 07",
    title: "GOLDEN DUNES & TOWERING SPIRES",
    subtitle: "Endless Arabian Sands to the Pinnacle of Modern Architecture",
    location: "Burj Khalifa Apex & Rub al Khali",
    country: "UNITED ARAB EMIRATES",
    coordinates: "25.1972° N, 55.2744° E",
    elevation: "828 m Khalifa Spire",
    temperature: "31°C Arabian Sun",
    windSpeed: "11 knots Shamal Wind",
    safetyTier: "VIP CORRIDOR SECURED",
    image: "/videos/dubai_4k.jpg",
    badge: "4K DESERT LUXURY",
    description: "High-contrast flyover tracing the boundary where terracotta desert dunes transition into hyper-futuristic glass monoliths and pristine turquoise private archipelago lagoons.",
    telemetryHighlights: [
      { label: "Spire Height", value: "828 Meters Baseline" },
      { label: "Thermal Regulation", value: "Advanced Passive Cryo" },
      { label: "Private Aviation", value: "Al Maktoum VIP Terminal" }
    ]
  },
  {
    id: "maldives",
    step: "PHASE 08",
    title: "THE EMERALD CORAL LAGOONS",
    subtitle: "Pristine Atoll Sanctuaries & Overwater Horizon Pavilions",
    location: "Baa Atoll UNESCO Biosphere",
    country: "MALDIVES",
    coordinates: "5.1472° N, 73.0858° E",
    elevation: "1.5 m Ocean Baseline",
    temperature: "29°C Tropical Marine",
    windSpeed: "8 knots Trade Wind",
    safetyTier: "PRIVATE ATOLL SECURITY",
    image: "/videos/maldives_4k.jpg",
    badge: "4K REEF SANCTUARY",
    description: "Low-altitude glide across radiant turquoise coral shelves and private sandbanks. Overwater staterooms sit poised above crystalline lagoons teeming with sea turtles and manta rays.",
    telemetryHighlights: [
      { label: "Lagoon Visibility", value: "45 Meters Depth" },
      { label: "Reef Health Index", value: "94% Coral Cover" },
      { label: "Water Temperature", value: "28.5°C Ideal Dive" }
    ]
  }
];

export const ExpeditionOdysseyStory = ({ onSelectScene, onOpenConcierge }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const activeScene = ODYSSEY_SCENES[currentIdx];

  const handleSelectScene = (idx) => {
    sound.playClick();
    setCurrentIdx(idx);
    if (onSelectScene) onSelectScene(ODYSSEY_SCENES[idx]);
  };

  const handleNext = () => {
    sound.playClick();
    setCurrentIdx((prev) => (prev + 1) % ODYSSEY_SCENES.length);
  };

  const handlePrev = () => {
    sound.playClick();
    setCurrentIdx((prev) => (prev - 1 + ODYSSEY_SCENES.length) % ODYSSEY_SCENES.length);
  };

  return (
    <section
      id="odyssey"
      className="relative w-full bg-[#050505] text-[#FDFBF7] py-28 px-6 sm:px-12 lg:px-16 border-t border-[#D4A64A]/20 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-0 w-[550px] h-[550px] bg-[#D4A64A]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[500px] h-[500px] bg-[#F5D58A]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#D4A64A]/20 pb-8 mb-12 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-[#D4A64A] font-mono text-xs uppercase tracking-[0.3em] mb-2">
              <span className="w-2 h-2 rounded-full bg-[#D4A64A] animate-pulse shadow-[0_0_8px_#D4A64A]" />
              <span>THE 8-STAGE BESPOKE GRAND TOUR // EXPEDITION ODYSSEY</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-[#FDFBF7] uppercase">
              EXPEDITION <span className="bg-gradient-to-r from-[#D4A64A] via-[#F5D58A] to-[#FFD98A] bg-clip-text text-transparent">CHRONICLES</span>
            </h2>
            <p className="text-sm text-[#E8D8B8]/80 font-light mt-2 max-w-xl">
              An 8-stage progressive journey across Earth’s most dramatic terrestrial frontiers, charted in ultra-high-definition 4K aerial clarity.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl border border-[#D4A64A]/30 bg-[#101010] hover:bg-[#1A1A1A] text-[#FDFBF7] hover:border-[#D4A64A] transition-all cursor-pointer"
              title="Previous Stage"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs text-[#D4A64A] px-3 font-bold">
              {String(currentIdx + 1).padStart(2, '0')} / {String(ODYSSEY_SCENES.length).padStart(2, '0')}
            </span>
            <button
              onClick={handleNext}
              className="p-3 rounded-xl border border-[#D4A64A]/30 bg-[#101010] hover:bg-[#1A1A1A] text-[#FDFBF7] hover:border-[#D4A64A] transition-all cursor-pointer"
              title="Next Stage"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 8-Stage Progress Scroller */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {ODYSSEY_SCENES.map((scene, idx) => {
            const isSelected = currentIdx === idx;
            return (
              <button
                key={scene.id}
                onClick={() => handleSelectScene(idx)}
                className={`flex flex-col text-left px-4 py-3 rounded-xl border shrink-0 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] text-[#050505] border-[#D4A64A] font-bold shadow-[0_0_15px_rgba(212,166,74,0.3)] scale-[1.02]'
                    : 'bg-[#101010] hover:bg-[#1A1A1A] border-[#D4A64A]/20 text-[#E8D8B8]/70 hover:text-[#FDFBF7]'
                }`}
              >
                <span className={`text-[10px] font-mono tracking-widest ${isSelected ? 'text-[#050505] font-bold' : 'text-[#D4A64A]'}`}>
                  {scene.step}
                </span>
                <span className="text-xs font-serif font-bold whitespace-nowrap mt-0.5">
                  {scene.country}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Scene Spotlight Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#101010] border border-[#D4A64A]/30 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-2xl shadow-black/80">
          
          {/* Left Visual Column */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden group shadow-2xl border border-[#D4A64A]/30">
            <img
              src={activeScene.image}
              alt={activeScene.title}
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80';
              }}
              className="w-full h-80 sm:h-[420px] object-cover object-center filter brightness-95 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none" />

            {/* Overlays */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#D4A64A]/50 text-[10px] font-mono text-[#F5D58A] uppercase font-bold">
                {activeScene.badge}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#101010]/80 backdrop-blur-md border border-[#D4A64A]/40 text-[10px] font-mono text-[#D4A64A] font-bold">
                {activeScene.safetyTier}
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between font-mono text-[11px] text-[#FDFBF7] bg-black/70 backdrop-blur-md p-3 rounded-xl border border-[#D4A64A]/30">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D4A64A]" />
                <span>{activeScene.coordinates}</span>
              </div>
              <span className="text-[#F5D58A] font-bold">{activeScene.elevation}</span>
            </div>
          </div>

          {/* Right Editorial Dossier Column */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4A64A]/10 border border-[#D4A64A]/30 text-[#D4A64A] text-[10px] font-mono tracking-widest uppercase mb-3">
                <Compass className="w-3 h-3 text-[#D4A64A]" />
                <span>{activeScene.step} • {activeScene.location}</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-serif font-black tracking-tight text-[#FDFBF7] uppercase leading-tight">
                {activeScene.title}
              </h3>
              
              <h4 className="text-xs sm:text-sm font-mono text-[#F5D58A] uppercase tracking-wider mt-1 font-semibold">
                {activeScene.subtitle}
              </h4>

              <p className="text-sm text-[#E8D8B8]/90 font-light leading-relaxed mt-4">
                {activeScene.description}
              </p>
            </div>

            {/* Live Meteorological Telemetry Matrix */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-[#050505] border border-[#D4A64A]/20 text-center">
                <Thermometer className="w-4 h-4 text-[#D4A64A] mx-auto mb-1" />
                <span className="text-[10px] font-mono text-zinc-400 block uppercase">AMBIENT TEMP</span>
                <span className="text-xs sm:text-sm font-mono text-[#FDFBF7] font-bold mt-0.5 block">{activeScene.temperature}</span>
              </div>

              <div className="p-3 rounded-xl bg-[#050505] border border-[#D4A64A]/20 text-center">
                <Wind className="w-4 h-4 text-[#F5D58A] mx-auto mb-1" />
                <span className="text-[10px] font-mono text-zinc-400 block uppercase">WIND SHEAR</span>
                <span className="text-xs sm:text-sm font-mono text-[#F5D58A] font-bold mt-0.5 block">{activeScene.windSpeed}</span>
              </div>

              <div className="p-3 rounded-xl bg-[#050505] border border-[#D4A64A]/20 text-center">
                <Mountain className="w-4 h-4 text-[#D4A64A] mx-auto mb-1" />
                <span className="text-[10px] font-mono text-zinc-400 block uppercase">ELEVATION</span>
                <span className="text-xs sm:text-sm font-mono text-[#FDFBF7] font-bold mt-0.5 block">{activeScene.elevation.split(' ')[0]}</span>
              </div>
            </div>

            {/* Technical Highlights Bar */}
            <div className="bg-[#050505] border border-[#D4A64A]/20 rounded-2xl p-4">
              <span className="text-[10px] font-mono uppercase text-[#D4A64A] tracking-wider block mb-2 font-semibold">
                STAGE KEY METRICS:
              </span>
              <div className="grid grid-cols-3 gap-2">
                {activeScene.telemetryHighlights.map((stat, i) => (
                  <div key={i} className="text-left">
                    <span className="text-[10px] text-zinc-400 font-mono block">{stat.label}</span>
                    <span className="text-xs font-mono text-[#F5D58A] font-bold block">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => {
                  sound.playChime();
                  if (onOpenConcierge) onOpenConcierge();
                }}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4A64A] via-[#F5D58A] to-[#D4A64A] text-[#050505] font-bold text-xs font-mono uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(212,166,74,0.3)] hover:opacity-95 transition-all cursor-pointer active:scale-95"
              >
                <span>INITIATE EXPEDITION CONSULTATION</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleNext}
                className="px-4 py-3 rounded-xl border border-[#D4A64A]/30 hover:border-[#D4A64A] bg-[#050505] text-xs font-mono text-[#E8D8B8] hover:text-[#FDFBF7] transition-all cursor-pointer"
              >
                <span>NEXT STAGE</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
