import React, { useState, useMemo } from 'react';
import { Search, MapPin, ArrowRight, ShieldCheck, X, CheckCircle2, Compass } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

const CATALOGUE_DATA = [
  {
    id: 'swiss_alps',
    countryId: 'switzerland',
    name: 'Zermatt & Jungfraujoch Glacier',
    country: 'Switzerland',
    terrainCategory: 'ALPINE',
    headline: 'High-Altitude Alpine Chalets & Iconic Matterhorn Views',
    duration: '6 Days / 5 Nights',
    packagePriceINR: '₹4,85,000',
    dailyRateINR: '₹55,000 / day',
    image: '/videos/swiss_4k.jpg',
    overview: 'Pristine 3,500-meter glacial peaks and year-round powdery snow. High-speed panoramic cogwheel railways link secluded chalet sanctuaries overlooking the iconic Matterhorn pyramid.',
    curations: ['Private Glacier Helicopter Tour', 'Exclusive Matterhorn Summit Guide', 'Grand Cru Alpine Fondue Tasting'],
    bestSeason: 'Dec – Apr (Skiing) / Jul – Sep (Hiking)'
  },
  {
    id: 'norway_fjords',
    countryId: 'norway',
    name: 'Geiranger & Lofoten Arctic Mirror',
    country: 'Norway',
    terrainCategory: 'ALPINE',
    headline: 'Sub-Arctic Emerald Fjords & Northern Lights Sanctuary',
    duration: '7 Days / 6 Nights',
    packagePriceINR: '₹5,20,000',
    dailyRateINR: '₹58,000 / day',
    image: '/videos/norway_4k.jpg',
    overview: 'Glacial water corridors sheltered by colossal vertical stone facades. Midnight sun cruising in midsummer and blazing green aurora borealis curtains dancing overhead through the winter.',
    curations: ['Private Hybrid Superyacht Cruise', 'Lofoten Sea Eagle Safari', 'Midnight Sun Sea-Kayak Patrol'],
    bestSeason: 'Jun – Aug (Fjords) / Oct – Mar (Auroras)'
  },
  {
    id: 'atlantic_cliffs',
    countryId: 'united_kingdom',
    name: 'Titan Cliffs of Moher & The Burren',
    country: 'United Kingdom',
    terrainCategory: 'OCEANIC',
    headline: '700-Foot Sheer Ocean Rock Precipices & Historic Estates',
    duration: '5 Days / 4 Nights',
    packagePriceINR: '₹3,75,000',
    dailyRateINR: '₹48,000 / day',
    image: '/videos/atlantic_4k.jpg',
    overview: 'Wild Atlantic swells crash against towering limestone fortifications. Gliding along 8 kilometers of sheer coast, where seabirds ride fierce thermal updrafts above crashing white water.',
    curations: ['Private Coastal Helicopter Tour', 'Historic Castle Estate Stay', 'Private Irish Whiskey Cellar Vault'],
    bestSeason: 'May – Sep (Calm Waters & Sunshine)'
  },
  {
    id: 'santorini_caldera',
    countryId: 'greece',
    name: 'Oia Caldera & Aegean Sun Horizon',
    country: 'Greece',
    terrainCategory: 'OCEANIC',
    headline: 'Volcanic Caldera Clifftop Suites & Aegean Sunsets',
    duration: '6 Days / 5 Nights',
    packagePriceINR: '₹4,40,000',
    dailyRateINR: '₹52,000 / day',
    image: '/videos/santorini_4k.jpg',
    overview: 'Precipitous clifftop cave villas and sapphire-domed basilicas looking down into a 400-meter deep marine caldera. Golden sunsets bathe the Aegean volcanic basin in ethereal light.',
    curations: ['Private Catamaran Caldera Charter', 'Volcanic Soil Assyrtiko Harvest', 'Helicopter Transfer to Mykonos'],
    bestSeason: 'May – Oct (Sun & Sailing)'
  },
  {
    id: 'london_meridian',
    countryId: 'united_kingdom',
    name: 'London Royal Pageantry & River Thames',
    country: 'United Kingdom',
    terrainCategory: 'IMPERIAL',
    headline: 'Royal Pageantry, Michelin Dining & Historic Palaces',
    duration: '5 Days / 4 Nights',
    packagePriceINR: '₹4,10,000',
    dailyRateINR: '₹62,000 / day',
    image: '/videos/london_4k.jpg',
    overview: 'From the Roman walls of the Tower to the neo-Gothic majesty of Tower Bridge and gleaming glass spires of the city, London commands the historical and cultural meridian of the world.',
    curations: ['Private Thames Yacht Charter', 'Crown Jewels After-Hours Access', 'West End Royal Box & Dinner'],
    bestSeason: 'May – Sep (Long Daylight Hours)'
  },
  {
    id: 'tokyo_heritage',
    countryId: 'japan',
    name: 'Tokyo Neon & Kyoto Imperial Sanctum',
    country: 'Japan',
    terrainCategory: 'IMPERIAL',
    headline: 'Hyper-Modern Neon Metropolises & 1000-Year Ancient Shrines',
    duration: '8 Days / 7 Nights',
    packagePriceINR: '₹6,50,000',
    dailyRateINR: '₹65,000 / day',
    image: '/videos/tokyo_4k.jpg',
    overview: 'From the electric pulse of Shibuya to quiet zen bamboo forests in Arashiyama. High-speed Gran Class bullet trains bridge the future with centuries of sacred imperial traditions.',
    curations: ['Private Shinkansen Gran Class Suite', 'Three-Star Michelin Omakase Tour', 'Zen Master Private Meditation Session'],
    bestSeason: 'Mar – May (Cherry Blossom) / Oct – Nov (Autumn Foliage)'
  },
  {
    id: 'paris_riviera',
    countryId: 'france',
    name: 'Paris Haute Joaillerie & Côte d’Azur',
    country: 'France',
    terrainCategory: 'METROPOLIS',
    headline: 'Haute Couture, Versailles Private Access & Riviera Cruising',
    duration: '7 Days / 6 Nights',
    packagePriceINR: '₹5,90,000',
    dailyRateINR: '₹68,000 / day',
    image: '/videos/paris_4k.jpg',
    overview: 'From private salons on Place Vendôme to candlelit dinners overlooking the Seine. High-speed helicopter transfers whisk you down to Cannes, Cap d’Antibes, and Monaco yacht harbors.',
    curations: ['Palace of Versailles After-Hours Tour', 'Private Dom Pérignon Cellar Tasting', 'Monaco Superyacht Day Charter'],
    bestSeason: 'Apr – Oct (Riviera Sun & Paris Culture)'
  },
  {
    id: 'iceland_volcano',
    countryId: 'iceland',
    name: 'Reykjavik Geothermal & Black Sands',
    country: 'Iceland',
    terrainCategory: 'VOLCANIC',
    headline: 'Glacial Ice Caves, Geysers & Ethereal Northern Lights',
    duration: '6 Days / 5 Nights',
    packagePriceINR: '₹4,95,000',
    dailyRateINR: '₹56,000 / day',
    image: '/videos/iceland_4k.jpg',
    overview: 'A surreal realm where subterranean geothermal fires meet crystalline blue glaciers. Superjeep safaris across black volcanic sands and private thermal mineral lagoons beneath the aurora.',
    curations: ['Private Blue Lagoon Retreat Suite', 'Helicopter Glacier Volcano Flight', 'Katla Crystal Ice Cave Expedition'],
    bestSeason: 'Sep – Apr (Northern Lights) / Jun – Aug (Midnight Sun)'
  }
];

const TERRAIN_TABS = [
  { id: 'ALL', label: 'All Destinations' },
  { id: 'ALPINE', label: 'Alpine Glaciers' },
  { id: 'OCEANIC', label: 'Oceanic Coastal' },
  { id: 'IMPERIAL', label: 'Imperial Heritage' },
  { id: 'METROPOLIS', label: 'Luxury Metropolises' },
  { id: 'VOLCANIC', label: 'Volcanic Wilderness' },
];

export const ExpeditionCatalogue = ({
  onPlanTrip,
  onOpenConcierge
}) => {
  const [selectedTerrain, setSelectedTerrain] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDossier, setActiveDossier] = useState(null);

  const filteredExpeditions = useMemo(() => {
    return CATALOGUE_DATA.filter((exp) => {
      const matchesTerrain = selectedTerrain === 'ALL' || exp.terrainCategory === selectedTerrain;
      const matchesSearch =
        exp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exp.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exp.headline.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTerrain && matchesSearch;
    });
  }, [selectedTerrain, searchQuery]);

  const handleTabChange = (terrainId) => {
    sound.playClick();
    setSelectedTerrain(terrainId);
  };

  const openDossier = (exp) => {
    sound.playChime();
    setActiveDossier(exp);
  };

  const closeDossier = () => {
    sound.playClick();
    setActiveDossier(null);
  };

  return (
    <section
      id="catalogue"
      className="relative w-full bg-[#050505] text-[#FDFBF7] py-28 px-6 sm:px-12 lg:px-16 border-t border-[#D4A64A]/20 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#D4A64A]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#D4A64A]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#D4A64A]/20 pb-8 mb-10 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-[#D4A64A] font-mono text-xs uppercase tracking-[0.3em] mb-2 font-bold">
              <span className="w-2 h-2 rounded-full bg-[#D4A64A] animate-pulse" />
              <span>THE GLOBAL PORTFOLIO // EXPEDITION DOSSIER CATALOGUE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-white uppercase drop-shadow-md">
              EXPEDITION <span className="bg-gradient-to-r from-[#D4A64A] via-[#F5D58A] to-[#FFD98A] bg-clip-text text-transparent">CATALOGUE</span>
            </h2>
            <p className="text-sm text-[#E8D8B8]/80 font-light mt-2 max-w-xl leading-relaxed">
              Explore our master archive of planetary expeditions, curated with complete travel itineraries, bespoke experiences, and transparent Indian Rupee (₹ / INR) package pricing.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#D4A64A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by country, destination..."
              className="w-full bg-[#101010] border border-[#D4A64A]/30 focus:border-[#D4A64A] rounded-xl pl-10 pr-4 py-2.5 text-xs font-mono text-white placeholder-zinc-500 focus:outline-none transition-all shadow-inner"
            />
          </div>
        </div>

        {/* Terrain Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10 pb-2">
          {TERRAIN_TABS.map((tab) => {
            const isSelected = selectedTerrain === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider uppercase transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] text-[#050505] border-[#D4A64A] font-bold shadow-[0_4px_20px_rgba(212,166,74,0.3)] scale-[1.02]'
                    : 'bg-[#101010] hover:bg-[#181818] border-[#D4A64A]/20 text-zinc-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Expeditions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExpeditions.map((exp) => (
            <div
              key={exp.id}
              className="group rounded-2xl bg-[#101010] border border-[#D4A64A]/20 hover:border-[#D4A64A]/60 overflow-hidden transition-all duration-500 flex flex-col justify-between shadow-xl shadow-black/60 hover:shadow-[0_10px_35px_rgba(212,166,74,0.15)] backdrop-blur-sm hover:scale-[1.01]"
            >
              {/* Card Image */}
              <div className="relative h-56 overflow-hidden border-b border-[#D4A64A]/20">
                <img
                  src={exp.image}
                  alt={exp.name}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80';
                  }}
                  className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-black/20 to-transparent pointer-events-none" />

                <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur-md border border-[#D4A64A]/40 text-[9px] font-mono text-[#F5D58A] uppercase font-bold">
                  {exp.terrainCategory}
                </div>

                <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] text-[#050505] text-[10px] font-mono font-bold shadow-md">
                  {exp.packagePriceINR}
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-white/90">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#D4A64A]" />
                    <span>{exp.country}</span>
                  </span>
                  <span className="text-[#F5D58A] font-semibold">{exp.duration}</span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-serif font-bold text-white group-hover:text-[#F5D58A] transition-colors leading-snug">
                    {exp.name}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light mt-1.5 line-clamp-2 leading-relaxed">
                    {exp.headline}
                  </p>
                </div>

                {/* Pricing & Duration Bar */}
                <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-[#D4A64A]/15 text-[10px] font-mono">
                  <div>
                    <span className="text-zinc-500 block text-[9px] uppercase">TOTAL PACKAGE</span>
                    <span className="text-[#D4A64A] font-bold text-xs">{exp.packagePriceINR}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[9px] uppercase">ESTIMATED PACE</span>
                    <span className="text-[#F5D58A] font-semibold">{exp.dailyRateINR}</span>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-5 pt-4 border-t border-[#D4A64A]/15 flex items-center justify-between gap-2">
                  <button
                    onClick={() => openDossier(exp)}
                    className="px-3 py-2 rounded-lg bg-[#181818] hover:bg-[#202020] border border-[#D4A64A]/25 text-xs font-mono text-zinc-300 hover:text-white transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>VIEW DOSSIER</span>
                  </button>

                  <button
                    onClick={() => {
                      sound.playChime();
                      if (onOpenConcierge) onOpenConcierge(exp.name);
                    }}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#D4A64A] via-[#F5D58A] to-[#D4A64A] hover:brightness-110 text-[#050505] font-bold text-xs font-mono uppercase tracking-wider flex items-center gap-1 shadow-md shadow-[#D4A64A]/20 transition-all cursor-pointer active:scale-95"
                  >
                    <span>BOOK EXPEDITION</span>
                    <ArrowRight className="w-3 h-3 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Expanded Dossier Modal */}
      {activeDossier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-[#0F0F0F] border border-[#D4A64A]/40 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={closeDossier}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4A64A]/10 border border-[#D4A64A]/30 text-[#D4A64A] text-[10px] font-mono tracking-widest uppercase mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>OFFICIAL EXPEDITION DOSSIER // {activeDossier.country}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif font-black text-white uppercase tracking-tight">
              {activeDossier.name}
            </h3>
            <p className="text-xs text-[#F5D58A] font-mono mt-1 font-semibold">
              {activeDossier.headline}
            </p>

            <div className="mt-5 rounded-2xl overflow-hidden h-48 border border-[#D4A64A]/20 relative">
              <img
                src={activeDossier.image}
                alt={activeDossier.name}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80';
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 text-xs font-mono font-bold text-[#F5D58A]">
                PACKAGE PRICE: {activeDossier.packagePriceINR} ({activeDossier.duration})
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <h4 className="text-xs font-mono uppercase text-[#D4A64A] tracking-wider font-bold mb-1">
                  EXPEDITION OVERVIEW
                </h4>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  {activeDossier.overview}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase text-[#D4A64A] tracking-wider font-bold mb-2">
                  CURATED BESPOKE EXPERIENCES
                </h4>
                <div className="space-y-1.5">
                  {activeDossier.curations.map((c, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-mono text-zinc-300 bg-white/[0.03] p-2 rounded-lg border border-white/5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A64A]" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-mono">
                <div className="p-3 rounded-xl bg-black/40 border border-[#D4A64A]/20">
                  <span className="text-zinc-500 block text-[9px]">BEST SEASON</span>
                  <span className="text-white font-bold">{activeDossier.bestSeason}</span>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-[#D4A64A]/20">
                  <span className="text-zinc-500 block text-[9px]">PRICE GUARANTEE</span>
                  <span className="text-[#D4A64A] font-bold">100% Transparent Pricing</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                {onPlanTrip && (
                  <button
                    onClick={() => {
                      closeDossier();
                      onPlanTrip(activeDossier.countryId || activeDossier.country.toLowerCase());
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#141414] hover:bg-[#1E1E1E] border border-[#D4A64A]/40 text-xs font-mono text-[#F5D58A] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#D4A64A]" />
                    <span>Plan Route in Planner</span>
                  </button>
                )}
                <button
                  onClick={() => {
                    closeDossier();
                    if (onOpenConcierge) onOpenConcierge(activeDossier.name);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] text-[#050505] font-bold text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 shadow-lg shadow-[#D4A64A]/20 cursor-pointer ml-auto"
                >
                  <span>Book This Expedition</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
