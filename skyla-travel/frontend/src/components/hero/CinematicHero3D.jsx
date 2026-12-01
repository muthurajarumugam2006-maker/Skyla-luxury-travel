import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause, Compass, MapPin } from 'lucide-react';
import { sound } from '../../utils/soundEngine';

// 15 Master Curated Distinct Ultra-High-Definition Destinations (Zero duplicate clips, zero repeated ocean cliffs)
const DESTINATION_PLAYLIST = [
  {
    id: "united_kingdom",
    countryId: "united_kingdom",
    country: "UNITED KINGDOM",
    shortName: "London",
    flightCode: "LHR • LON",
    flag: "🇬🇧",
    headline: "Tower Bridge & The Historic River Thames",
    caption: "Iconic aerial cruise along the River Thames, soaring past Tower Bridge and the gleaming London skyline.",
    landmark: "Tower Bridge & Westminster",
    coordinates: "51.50° N, 0.07° W",
    color: "#D4AF37",
    videoUrl: "/videos/london_4k.mp4",
    posterUrl: "/videos/london_4k.jpg"
  },
  {
    id: "norway",
    countryId: "norway",
    country: "NORWAY",
    shortName: "Arctic Fjords",
    flightCode: "OSL • FJORD",
    flag: "🇳🇴",
    headline: "Arctic Glacial Fjords & Emerald Waterways",
    caption: "Pristine 4K aerial cruise sweeping through emerald glacial fjords, cascading snowmelt streams, and sheer granite massifs.",
    landmark: "Geiranger & Arctic Fjords",
    coordinates: "69.64° N, 18.95° E",
    color: "#457B9D",
    videoUrl: "/videos/norway_4k.mp4",
    posterUrl: "/videos/norway_4k.jpg"
  },
  {
    id: "usa",
    countryId: "usa",
    country: "UNITED STATES",
    shortName: "New York",
    flightCode: "JFK • NYC",
    flag: "🇺🇸",
    headline: "Midtown Manhattan & Empire Skyline",
    caption: "Ultra-crisp 4K aerial glide above architectural skyscrapers, Central Park greenery, and illuminated Manhattan avenues.",
    landmark: "Midtown Manhattan & Central Park",
    coordinates: "40.75° N, 73.98° W",
    color: "#E63946",
    videoUrl: "/videos/usa_4k.mp4",
    posterUrl: "/videos/usa_4k.jpg"
  },
  {
    id: "france",
    countryId: "france",
    country: "FRANCE",
    shortName: "Paris",
    flightCode: "CDG • PAR",
    flag: "🇫🇷",
    headline: "Paris: The Illuminated Meridian",
    caption: "Magnificent 4K aerial orbit around the iconic Eiffel Tower bathed in golden twilight and illuminated boulevards.",
    landmark: "Tour Eiffel & Champ de Mars",
    coordinates: "48.85° N, 2.29° E",
    color: "#3D5A80",
    videoUrl: "/videos/paris_4k.mp4",
    posterUrl: "/videos/paris_4k.jpg"
  },
  {
    id: "greece",
    countryId: "greece",
    country: "GREECE",
    shortName: "Santorini",
    flightCode: "JTR • SAN",
    flag: "🇬🇷",
    headline: "Santorini: Caldera & Aegean Sun",
    caption: "Pure watermark-free 4K sweep across cliffside whitewashed cave-suites, blue-domed basilicas, and deep volcanic waters.",
    landmark: "Oia Caldera & Aegean Horizon",
    coordinates: "36.46° N, 25.37° E",
    color: "#023E8A",
    videoUrl: "/videos/santorini_4k.mp4",
    posterUrl: "/videos/santorini_4k.jpg"
  },
  {
    id: "japan",
    countryId: "japan",
    country: "JAPAN",
    shortName: "Tokyo",
    flightCode: "HND • TYO",
    flag: "🇯🇵",
    headline: "Tokyo Cyber Metropolis & Mount Fuji Horizon",
    caption: "Dynamic cinematic drone run sweeping over neon-lit Shibuya Crossing, Shinjuku towers, and sacred Mount Fuji.",
    landmark: "Shibuya Crossing & Tokyo Tower",
    coordinates: "35.67° N, 139.65° E",
    color: "#E63946",
    videoUrl: "/videos/tokyo_4k.mp4",
    posterUrl: "/videos/tokyo_4k.jpg"
  },
  {
    id: "switzerland",
    countryId: "switzerland",
    country: "SWITZERLAND",
    shortName: "Alps",
    flightCode: "ZRH • ALP",
    flag: "🇨🇭",
    headline: "Alpine Summits & Glacial Panoramas",
    caption: "Majestic high-altitude flyover of the snow-crested Matterhorn peak, pristine alpine chalets, and azure glacial lakes.",
    landmark: "Matterhorn & Zermatt Massif",
    coordinates: "45.97° N, 7.74° E",
    color: "#00A896",
    videoUrl: "/videos/swiss_4k.mp4",
    posterUrl: "/videos/swiss_4k.jpg"
  },
  {
    id: "uae",
    countryId: "uae",
    country: "UNITED ARAB EMIRATES",
    shortName: "Dubai",
    flightCode: "DXB • UAE",
    flag: "🇦🇪",
    headline: "Dubai: Golden Dunes & Hyper-Skyscrapers",
    caption: "Striking 4K aerial glide above Burj Khalifa apex, glistening Arabian Gulf marinas, and undulating desert sand dunes.",
    landmark: "Burj Khalifa & Palm Jumeirah",
    coordinates: "25.20° N, 55.27° E",
    color: "#D4AF37",
    videoUrl: "/videos/dubai_4k.mp4",
    posterUrl: "/videos/dubai_4k.jpg"
  },
  {
    id: "italy",
    countryId: "italy",
    country: "ITALY",
    shortName: "Amalfi Coast",
    flightCode: "NAP • AMLF",
    flag: "🇮🇹",
    headline: "The Golden Cliffs of Amalfi & Positano",
    caption: "Verdant clifftop terraces and pastel-hued villas cascading into the azure Mediterranean sea beneath golden Italian sun.",
    landmark: "Positano Cliffside Terraces",
    coordinates: "40.62° N, 14.48° E",
    color: "#E07A5F",
    videoUrl: "/videos/italy_4k.mp4",
    posterUrl: "/videos/italy_4k.jpg"
  },
  {
    id: "iceland",
    countryId: "iceland",
    country: "ICELAND",
    shortName: "Aurora Haven",
    flightCode: "KEF • ICE",
    flag: "🇮🇸",
    headline: "Cascading Glacial Waterfalls & Basalt Columns",
    caption: "Emerald Aurora Borealis ribbons dancing over crystalline glacial lagoons, black volcanic sands, and steaming geothermal rifts.",
    landmark: "Skógafoss & Reynisfjara",
    coordinates: "63.53° N, 19.51° W",
    color: "#48CAE4",
    videoUrl: "/videos/iceland_4k.mp4",
    posterUrl: "/videos/iceland_4k.jpg"
  },
  {
    id: "australia",
    countryId: "australia",
    country: "AUSTRALIA",
    shortName: "Sydney",
    flightCode: "SYD • AUS",
    flag: "🇦🇺",
    headline: "Sydney Harbour & Great Barrier Horizons",
    caption: "Majestic aerial orbit past the Sydney Opera House sails, shimmering harbor waters, and golden coastal coastlines.",
    landmark: "Sydney Opera House & Harbour",
    coordinates: "33.85° S, 151.21° E",
    color: "#2D6A4F",
    videoUrl: "/videos/australia_4k.mp4",
    posterUrl: "/videos/australia_4k.jpg"
  },
  {
    id: "atlantic",
    countryId: "united_kingdom",
    country: "ATLANTIC OCEAN",
    shortName: "Titan Cliffs",
    flightCode: "SNN • ATLC",
    flag: "🌊",
    headline: "700-Foot Vertical Oceanic Precipices",
    caption: "Precipitous oceanic cliffs dropping 700 feet into crashing whitecap ocean swells along the dramatic edge of Europe.",
    landmark: "Cliffs of Moher & Atlantic Bluffs",
    coordinates: "52.97° N, 9.42° W",
    color: "#1D3557",
    videoUrl: "/videos/atlantic_4k.mp4",
    posterUrl: "/videos/atlantic_4k.jpg"
  },
  {
    id: "monaco",
    countryId: "france",
    country: "MONACO",
    shortName: "Monte Carlo",
    flightCode: "MCM • MON",
    flag: "🇲🇨",
    headline: "Monte Carlo Harbour & French Riviera",
    caption: "Glamorous aerial glide above superyachts moored in Port Hercules, palatial clifftop estates, and Mediterranean horizons.",
    landmark: "Port Hercules & Casino de Monte-Carlo",
    coordinates: "43.73° N, 7.42° E",
    color: "#D4AF37",
    videoUrl: "/videos/monaco_4k.mp4",
    posterUrl: "/videos/monaco_4k.jpg"
  },
  {
    id: "maldives",
    countryId: "maldives",
    country: "MALDIVES",
    shortName: "Coral Atolls",
    flightCode: "MLE • ATOLL",
    flag: "🇲🇻",
    headline: "The Turquoise Coral Atoll Horizon",
    caption: "Overhead 4K swoop capturing pristine turquoise coral shallows, crystal-clear sandbanks, and radiant ocean reef borders.",
    landmark: "Ari Atoll & Coral Reef Sanctuaries",
    coordinates: "4.17° N, 73.50° E",
    color: "#0077B6",
    videoUrl: "/videos/maldives_4k.mp4",
    posterUrl: "/videos/maldives_4k.jpg"
  },
  {
    id: "portugal",
    countryId: "spain",
    country: "PORTUGAL",
    shortName: "Lisbon",
    flightCode: "LIS • POR",
    flag: "🇵🇹",
    headline: "Lisbon: The Sunlit Atlantic Estuary",
    caption: "Breathtaking coastal and river flight above historic terra-cotta hilltops, Atlantic horizons, and timeless maritime vistas.",
    landmark: "Belém Tower & Tagus Estuary",
    coordinates: "38.72° N, 9.13° W",
    color: "#2A9D8F",
    videoUrl: "/videos/portugal_4k.mp4",
    posterUrl: "/videos/portugal_4k.jpg"
  }
];

export const CinematicHero3D = ({ onEnterPlanner, onExploreWorld }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // High-performance Dual-Buffer Video Engine:
  // Buffer 0 and Buffer 1 stay permanently mounted on the hardware compositor.
  const [activeBuffer, setActiveBuffer] = useState(0);
  const [src0, setSrc0] = useState(DESTINATION_PLAYLIST[0].videoUrl);
  const [src1, setSrc1] = useState(DESTINATION_PLAYLIST[1].videoUrl);
  const [poster0, setPoster0] = useState(DESTINATION_PLAYLIST[0].posterUrl);
  const [poster1, setPoster1] = useState(DESTINATION_PLAYLIST[1].posterUrl);

  const video0Ref = useRef(null);
  const video1Ref = useRef(null);
  const railRef = useRef(null);

  // Play initial video immediately
  useEffect(() => {
    const v0 = video0Ref.current;
    if (v0) {
      v0.muted = true;
      v0.playbackRate = 1.0;
      v0.play().catch(() => {});
    }
  }, []);

  // 6.0s automated rotation through destinations when auto-play is active
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % DESTINATION_PLAYLIST.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  // When currentIndex updates: smoothly load target video into the standby buffer
  useEffect(() => {
    const targetDest = DESTINATION_PLAYLIST[currentIndex];
    if (!targetDest) return;

    if (activeBuffer === 0) {
      setSrc1(targetDest.videoUrl);
      setPoster1(targetDest.posterUrl);
      const v1 = video1Ref.current;
      if (v1) {
        v1.muted = true;
        v1.playbackRate = 1.0;
        v1.play().catch(() => {});
      }
    } else {
      setSrc0(targetDest.videoUrl);
      setPoster0(targetDest.posterUrl);
      const v0 = video0Ref.current;
      if (v0) {
        v0.muted = true;
        v0.playbackRate = 1.0;
        v0.play().catch(() => {});
      }
    }

    // Smoothly glide the active thumbnail card to the center of the rail ONLY
    if (railRef.current) {
      const activeCard = railRef.current.children[currentIndex];
      if (activeCard) {
        const rail = railRef.current;
        const targetScrollLeft = activeCard.offsetLeft - (rail.clientWidth / 2) + (activeCard.clientWidth / 2);
        rail.scrollTo({
          left: Math.max(0, targetScrollLeft),
          behavior: 'smooth'
        });
      }
    }
  }, [currentIndex]);

  const handleBuffer0Playing = () => {
    if (activeBuffer === 1) {
      setActiveBuffer(0);
      if (video1Ref.current) {
        setTimeout(() => {
          if (activeBuffer === 0 && video1Ref.current) {
            video1Ref.current.pause();
          }
        }, 650);
      }
    }
  };

  const handleBuffer1Playing = () => {
    if (activeBuffer === 0) {
      setActiveBuffer(1);
      if (video0Ref.current) {
        setTimeout(() => {
          if (activeBuffer === 1 && video0Ref.current) {
            video0Ref.current.pause();
          }
        }, 650);
      }
    }
  };

  const selectDestination = (idx) => {
    if (idx === currentIndex) return;
    sound.playClick();
    setCurrentIndex(idx);
  };

  const nextDestination = () => {
    sound.playClick();
    setCurrentIndex((prev) => (prev + 1) % DESTINATION_PLAYLIST.length);
  };

  const prevDestination = () => {
    sound.playClick();
    setCurrentIndex((prev) => (prev - 1 + DESTINATION_PLAYLIST.length) % DESTINATION_PLAYLIST.length);
  };

  const currentDest = DESTINATION_PLAYLIST[currentIndex];

  return (
    <div
      className="relative w-full h-screen min-h-[680px] max-h-[1120px] bg-[#050505] overflow-hidden flex flex-col justify-between select-none"
      style={{
        contain: 'paint layout',
        transform: 'translate3d(0, 0, 0)',
        willChange: 'transform'
      }}
    >
      {/* 1. SEAMLESS HARDWARE-COMPOSITED DUAL VIDEO ENGINE */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-black pointer-events-none">
        {/* Video Buffer 0 */}
        <video
          ref={video0Ref}
          src={src0}
          poster={poster0}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onPlaying={handleBuffer0Playing}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
            activeBuffer === 0 ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
          style={{
            transform: 'translate3d(0, 0, 0)',
            backfaceVisibility: 'hidden',
            willChange: 'opacity'
          }}
        />

        {/* Video Buffer 1 */}
        <video
          ref={video1Ref}
          src={src1}
          poster={poster1}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onPlaying={handleBuffer1Playing}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
            activeBuffer === 1 ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
          style={{
            transform: 'translate3d(0, 0, 0)',
            backfaceVisibility: 'hidden',
            willChange: 'opacity'
          }}
        />

        {/* Ultra-Refined Atmospheric Mask */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-[#050505]/40 z-20 pointer-events-none" />
        <div className="absolute inset-y-0 left-0 w-full max-w-2xl bg-gradient-to-r from-[#050505]/80 via-[#050505]/40 to-transparent z-20 pointer-events-none" />
      </div>

      {/* TOP PADDING FOR FLOATING NAVBAR */}
      <div className="relative z-20 pt-24 sm:pt-28 px-6 sm:px-12 max-w-7xl mx-auto w-full pointer-events-none" />

      {/* 2. REFINED COMPACT HERO PRESENTATION */}
      <div className="relative z-30 px-6 sm:px-12 max-w-7xl mx-auto w-full my-auto">
        <div key={currentDest.id} className="max-w-xl space-y-2.5 animate-fadeIn">
          
          {/* Flight Telemetry & Airport Vector Pill - Compact */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#101010]/80 backdrop-blur-md border border-[#D4A64A]/30 text-[#D4A64A] text-[10px] font-mono tracking-wider uppercase shadow-lg">
            <span className="text-sm">{currentDest.flag}</span>
            <span className="font-bold text-[#FDFBF7] tracking-wider">{currentDest.flightCode}</span>
            <span className="w-1 h-1 rounded-full bg-[#D4A64A]/70" />
            <span className="text-[#F5D58A] font-medium hidden sm:inline">{currentDest.coordinates}</span>
          </div>

          {/* Compact Editorial Destination Headline */}
          <div className="space-y-0.5">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold tracking-tight text-[#FDFBF7] leading-tight drop-shadow-[0_2px_15px_rgba(0,0,0,0.95)]">
              {currentDest.country}
            </h1>
            <p className="text-xs sm:text-sm font-mono text-[#D4A64A] font-medium tracking-wide drop-shadow-md flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#D4A64A] stroke-[2]" />
              <span>{currentDest.landmark}</span>
            </p>
          </div>

          {/* Compact Evocative Narrative */}
          <p className="text-[11px] sm:text-xs text-[#E8D8B8]/90 font-light leading-relaxed max-w-md drop-shadow line-clamp-2">
            {currentDest.caption}
          </p>

          {/* Dual Action Compact Luxury CTAs */}
          <div className="flex items-center gap-2.5 pt-1">
            <button
              onClick={() => {
                sound.playClick();
                if (onEnterPlanner) onEnterPlanner(currentDest.countryId);
              }}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] hover:opacity-95 text-[#050505] font-bold text-[11px] font-mono uppercase tracking-wider flex items-center gap-1.5 shadow-[0_2px_15px_rgba(212,166,74,0.35)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <span>Plan Expedition</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>

            <button
              onClick={() => {
                sound.playClick();
                if (onExploreWorld) onExploreWorld();
              }}
              className="px-3.5 py-2 rounded-lg bg-[#101010]/80 hover:bg-[#1A1A1A] text-[#FDFBF7] text-[11px] font-mono border border-[#D4A64A]/30 backdrop-blur-md transition-all hover:border-[#D4A64A] cursor-pointer"
            >
              Explore World
            </button>
          </div>
        </div>
      </div>

      {/* 3. MODERN INTERACTIVE SLIDE CAROUSEL & CONTROLS */}
      <div className="relative z-30 pb-6 px-6 sm:px-12 max-w-7xl mx-auto w-full space-y-3">
        
        {/* Carousel Header Bar */}
        <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="text-[#D4A64A] font-bold">{String(currentIndex + 1).padStart(2, '0')}</span>
            <span className="text-zinc-600">/</span>
            <span>{String(DESTINATION_PLAYLIST.length).padStart(2, '0')}</span>
            <span className="text-zinc-500 hidden sm:inline tracking-wider uppercase ml-2">• GLOBAL EXPEDITION ORBIT</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Play / Pause Toggle */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors cursor-pointer"
              title={isPlaying ? "Pause Rotation" : "Resume Auto-Rotation"}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>

            {/* Prev / Next Slide Arrows */}
            <button
              onClick={prevDestination}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors cursor-pointer"
              title="Previous Destination"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={nextDestination}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors cursor-pointer"
              title="Next Destination"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Sleek Auto-Cycle Timing Progress Line */}
        <div className="w-full h-0.5 bg-white/10 rounded-full overflow-hidden">
          <div
            key={`progress-${currentIndex}-${isPlaying}`}
            className={`h-full bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] rounded-full shadow-[0_0_8px_rgba(212,166,74,0.8)] ${
              isPlaying ? 'animate-clipProgress' : 'w-full'
            }`}
          />
        </div>

        {/* Horizontal Miniature Visual Slide Cards */}
        <div
          ref={railRef}
          className="flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar scroll-smooth"
        >
          {DESTINATION_PLAYLIST.map((dest, idx) => {
            const isActive = currentIndex === idx;
            return (
              <button
                key={dest.id}
                onClick={() => selectDestination(idx)}
                className={`group relative shrink-0 rounded-xl overflow-hidden text-left transition-all duration-300 cursor-pointer flex items-center gap-2.5 p-1.5 border ${
                  isActive
                    ? 'w-44 sm:w-52 bg-white/10 border-[#D4A64A] shadow-[0_0_20px_rgba(212,166,74,0.3)] ring-1 ring-[#D4A64A]'
                    : 'w-28 sm:w-36 bg-black/60 border-white/10 hover:border-white/25 hover:bg-white/5 opacity-70 hover:opacity-100'
                }`}
              >
                {/* Thumbnail Image */}
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg overflow-hidden shrink-0 relative bg-zinc-900">
                  <img
                    src={dest.posterUrl}
                    alt={dest.shortName}
                    onError={(e) => {
                      e.target.src = '/videos/london_4k.jpg';
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  {isActive && (
                    <div className="absolute inset-0 bg-[#D4A64A]/20 mix-blend-overlay" />
                  )}
                </div>

                {/* Country Name & Airport Code */}
                <div className="overflow-hidden pr-1">
                  <div className="flex items-center gap-1">
                    <span className="text-xs">{dest.flag}</span>
                    <span className={`text-xs font-mono font-bold truncate ${
                      isActive ? 'text-[#D4A64A]' : 'text-zinc-300 group-hover:text-white'
                    }`}>
                      {dest.shortName}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 block truncate">
                    {dest.flightCode.split('•')[0].trim()}
                  </span>
                </div>

                {/* Active Indicator Bar */}
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4A64A]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
