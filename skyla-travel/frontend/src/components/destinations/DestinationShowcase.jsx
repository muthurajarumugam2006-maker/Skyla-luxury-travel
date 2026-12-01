import React, { useState } from 'react';
import { MapPin, Calendar, ArrowUpRight, Search, Train, Video } from 'lucide-react';
import { formatINR } from '../../utils/currency';

const CITY_VIDEOS = {
  tokyo: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/89/Aerial_views_of_Downtown_Manhattan%2C_New_York_City%2C_USA_at_night_including_Battery_Park%2C_Freedom_Tower%2C_Wall_Street%2C_The_Oculus%2C_West_Side_Highway_and_Hudson_River.webm/Aerial_views_of_Downtown_Manhattan%2C_New_York_City%2C_USA_at_night_including_Battery_Park%2C_Freedom_Tower%2C_Wall_Street%2C_The_Oculus%2C_West_Side_Highway_and_Hudson_River.webm.1080p.vp9.webm",
  kyoto: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Awashima_Island_in_Summer%2C_Japan_-_Aerial_Video.webm",
  zurich: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6f/Aerial_views_of_the_Swiss_Alps.webm/Aerial_views_of_the_Swiss_Alps.webm.1080p.vp9.webm",
  interlaken: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6f/Aerial_views_of_the_Swiss_Alps.webm/Aerial_views_of_the_Swiss_Alps.webm.1080p.vp9.webm",
  rome: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b6/Italy_and_Switzerland_by_Drone.webm/Italy_and_Switzerland_by_Drone.webm.720p.vp9.webm",
  florence: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b6/Italy_and_Switzerland_by_Drone.webm/Italy_and_Switzerland_by_Drone.webm.720p.vp9.webm",
  paris: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/90/Eiffel_Tower_Drone_4k-Qx_c1X3zfEc-313-251.webm/Eiffel_Tower_Drone_4k-Qx_c1X3zfEc-313-251.webm.720p.vp9.webm",
  reykjavik: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/53/007_Volcano_eruption_of_Litli-Hr%C3%BAtur_in_Iceland_in_2023_Video_by_Giles_Laurent.webm/007_Volcano_eruption_of_Litli-Hr%C3%BAtur_in_Iceland_in_2023_Video_by_Giles_Laurent.webm.720p.vp9.webm",
  barcelona: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/05/Drone_video_of_Graciosa_Island%2C_Azores%2C_Portugal.webm/Drone_video_of_Graciosa_Island%2C_Azores%2C_Portugal.webm.720p.vp9.webm",
  london: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a2/Aerial_footage_of_London%2C_United_Kingdom_featuring_London_Tower%2C_Downtown_London%2C_London_Bridge%2C_River_Thames.webm/Aerial_footage_of_London%2C_United_Kingdom_featuring_London_Tower%2C_Downtown_London%2C_London_Bridge%2C_River_Thames.webm.1080p.vp9.webm",
  dubai: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c6/Aerial_view_of_sand_beach._Top_view_sea_waves._Drone_footage.webm/Aerial_view_of_sand_beach._Top_view_sea_waves._Drone_footage.webm.1080p.vp9.webm",
  bergen: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/80/Aerial_imagery_of_fjords_and_rivers_in_Arctic_Norway.webm/Aerial_imagery_of_fjords_and_rivers_in_Arctic_Norway.webm.720p.vp9.webm",
  santorini: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/ba/Tolo_Bay_%2C_Greece.webm/Tolo_Bay_%2C_Greece.webm.1080p.vp9.webm"
};

export const DestinationShowcase = ({
  cities = [],
  onSelectCity,
  onPlanCity
}) => {
  const [filterQuery, setFilterQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [hoveredCityId, setHoveredCityId] = useState(null);

  const filteredCities = cities.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
                          c.description.toLowerCase().includes(filterQuery.toLowerCase());
    if (selectedTag === 'all') return matchesSearch;
    return matchesSearch && c.country_id === selectedTag;
  });

  return (
    <section id="destinations" className="py-20 px-6 sm:px-12 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4A64A]/10 border border-[#D4A64A]/20 text-[#D4A64A] text-xs font-mono uppercase tracking-wider">
            <Video className="w-3.5 h-3.5" />
            <span>Cinematic Destination Showcase (Video Preview)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#FDFBF7] font-bold tracking-tight">
            Curated International Havens
          </h2>
          <p className="text-[#E8D8B8]/80 max-w-xl text-xs sm:text-sm font-light">
            Each destination comes alive with real motion video clips, bespoke regional atmosphere, and verified daily travel costs.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Search destination..."
              className="pl-8 pr-3 py-1.5 rounded-xl bg-[#050505] border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D4A64A] w-full sm:w-44"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {['all', 'japan', 'switzerland', 'italy', 'france', 'iceland', 'spain', 'united_kingdom', 'uae', 'norway', 'greece'].map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium uppercase tracking-wider font-mono transition-all whitespace-nowrap cursor-pointer ${
                  selectedTag === tag
                    ? 'bg-[#D4A64A] text-[#050505] font-bold'
                    : 'bg-[#0A0A0A] text-zinc-400 hover:text-white'
                }`}
              >
                {tag.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCities.map((city) => {
          const videoSrc = CITY_VIDEOS[city.id] || CITY_VIDEOS.tokyo;

          return (
            <div
              key={city.id}
              onMouseEnter={() => setHoveredCityId(city.id)}
              onMouseLeave={() => setHoveredCityId(null)}
              className="group bg-[#0A0A0A] rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4A64A]/50 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-black">
                  <video
                    src={videoSrc}
                    poster={city.hero_image}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-black/30 pointer-events-none" />

                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-mono uppercase text-[#D4A64A] border border-[#D4A64A]/30">
                      {city.country_id.toUpperCase()}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-black/60 text-[10px] font-mono text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>MOTION</span>
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-mono text-white flex items-center gap-1 border border-white/10">
                      <Calendar className="w-3 h-3 text-[#D4A64A]" />
                      <span>{city.recommended_days}d Ideal</span>
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-xl font-serif font-bold text-white group-hover:text-[#D4A64A] transition-colors">
                      {city.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                      <MapPin className="w-3 h-3 text-[#D4A64A] shrink-0" />
                      <span className="font-mono">{city.latitude?.toFixed(2)}°N, {city.longitude?.toFixed(2)}°E</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <p className="text-xs text-zinc-400 font-light leading-relaxed line-clamp-2">
                    {city.description}
                  </p>

                  <div className="p-2.5 rounded-xl bg-[#050505] border border-white/5 flex items-center gap-2 text-[11px] text-white">
                    <Train className="w-3.5 h-3.5 text-[#D4A64A] shrink-0" />
                    <span className="font-light truncate">{city.transit_info}</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/5 text-center">
                    <div className="p-1.5 rounded-lg bg-white/[0.02]">
                      <div className="text-[9px] uppercase font-mono text-zinc-400">Budget</div>
                      <div className="text-xs font-semibold text-white font-mono">{formatINR(city.daily_cost_budget)}/d</div>
                    </div>
                    <div className="p-1.5 rounded-lg bg-[#D4A64A]/10 border border-[#D4A64A]/20">
                      <div className="text-[9px] uppercase font-mono text-[#D4A64A] font-bold">Comfort</div>
                      <div className="text-xs font-bold text-[#F5D58A] font-mono">{formatINR(city.daily_cost_comfort)}/d</div>
                    </div>
                    <div className="p-1.5 rounded-lg bg-white/[0.02]">
                      <div className="text-[9px] uppercase font-mono text-zinc-400">Luxury</div>
                      <div className="text-xs font-semibold text-white font-mono">{formatINR(city.daily_cost_luxury)}/d</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 pt-0 flex items-center gap-2">
                <button
                  onClick={() => onPlanCity && onPlanCity(city.id)}
                  className="flex-1 py-2 rounded-lg bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] text-[#050505] font-bold text-xs flex items-center justify-center gap-1.5 hover:brightness-110 shadow-sm cursor-pointer"
                >
                  <span>Plan Trip</span>
                  <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                </button>

                <button
                  onClick={() => onSelectCity && onSelectCity(city)}
                  className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white hover:text-[#D4A64A] text-xs border border-white/10 transition-colors cursor-pointer"
                >
                  Dossier
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
