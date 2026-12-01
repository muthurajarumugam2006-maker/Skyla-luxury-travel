import React, { useState } from 'react';
import { Globe, ShieldCheck, Sun, Clock, CreditCard, Languages, AlertTriangle, ArrowRight } from 'lucide-react';

const COUNTRY_VIDEO_MAP = {
  norway: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/8/80/Aerial_imagery_of_fjords_and_rivers_in_Arctic_Norway.webm/Aerial_imagery_of_fjords_and_rivers_in_Arctic_Norway.webm.720p.vp9.webm',
  japan: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/8/89/Aerial_views_of_Downtown_Manhattan%2C_New_York_City%2C_USA_at_night_including_Battery_Park%2C_Freedom_Tower%2C_Wall_Street%2C_The_Oculus%2C_West_Side_Highway_and_Hudson_River.webm/Aerial_views_of_Downtown_Manhattan%2C_New_York_City%2C_USA_at_night_including_Battery_Park%2C_Freedom_Tower%2C_Wall_Street%2C_The_Oculus%2C_West_Side_Highway_and_Hudson_River.webm.1080p.vp9.webm',
  switzerland: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6f/Aerial_views_of_the_Swiss_Alps.webm/Aerial_views_of_the_Swiss_Alps.webm.1080p.vp9.webm',
  italy: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b6/Italy_and_Switzerland_by_Drone.webm/Italy_and_Switzerland_by_Drone.webm.720p.vp9.webm',
  france: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/9/90/Eiffel_Tower_Drone_4k-Qx_c1X3zfEc-313-251.webm/Eiffel_Tower_Drone_4k-Qx_c1X3zfEc-313-251.webm.720p.vp9.webm',
  iceland: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/5/53/007_Volcano_eruption_of_Litli-Hr%C3%BAtur_in_Iceland_in_2023_Video_by_Giles_Laurent.webm/007_Volcano_eruption_of_Litli-Hr%C3%BAtur_in_Iceland_in_2023_Video_by_Giles_Laurent.webm.720p.vp9.webm',
  spain: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/0/05/Drone_video_of_Graciosa_Island%2C_Azores%2C_Portugal.webm/Drone_video_of_Graciosa_Island%2C_Azores%2C_Portugal.webm.720p.vp9.webm',
  united_kingdom: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a2/Aerial_footage_of_London%2C_United_Kingdom_featuring_London_Tower%2C_Downtown_London%2C_London_Bridge%2C_River_Thames.webm/Aerial_footage_of_London%2C_United_Kingdom_featuring_London_Tower%2C_Downtown_London%2C_London_Bridge%2C_River_Thames.webm.1080p.vp9.webm',
  uk: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/6/62/Cliffs_of_Moher_drone-video.webm/Cliffs_of_Moher_drone-video.webm.1080p.vp9.webm',
  uae: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c6/Aerial_view_of_sand_beach._Top_view_sea_waves._Drone_footage.webm/Aerial_view_of_sand_beach._Top_view_sea_waves._Drone_footage.webm.1080p.vp9.webm',
  greece: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/b/ba/Tolo_Bay_%2C_Greece.webm/Tolo_Bay_%2C_Greece.webm.1080p.vp9.webm',
};

export const WorldExplorer3D = ({
  countries = [],
  selectedCountry,
  onSelectCountry,
  onPlanCountry
}) => {
  const activeCountry = selectedCountry || countries[0];
  const [activeSeasonTab, setActiveSeasonTab] = useState('overview');

  return (
    <section id="explore" className="py-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
      <div className="space-y-4 mb-14 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4A64A]/10 border border-[#D4A64A]/20 text-[#D4A64A] text-xs font-mono uppercase tracking-wider">
          <Globe className="w-3.5 h-3.5" />
          <span>Interactive Geographical Dossier</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif text-[#FDFBF7] font-medium tracking-tight">
          Explore the World's Premier Havens
        </h2>
        <p className="text-[#E8D8B8]/80 max-w-2xl text-sm sm:text-base font-light">
          Deep geographic intelligence, verified climate windows, currency benchmarks, and official entry protocols for the world's most breathtaking international journeys.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">
            Select Country to Inspect
          </div>

          <div className="space-y-3">
            {countries.map(c => {
              const isSelected = activeCountry?.id === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => onSelectCountry && onSelectCountry(c)}
                  className={`w-full p-4 rounded-2xl text-left border transition-all flex items-center justify-between group cursor-pointer ${
                    isSelected
                      ? 'bg-[#121212] border-[#D4A64A] shadow-[0_0_20px_rgba(212,166,74,0.2)]'
                      : 'bg-[#0A0A0A] border-white/5 hover:border-white/20 hover:bg-[#121212]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-xl bg-cover bg-center border border-white/10 shrink-0"
                      style={{ backgroundImage: `url(${c.hero_image})` }}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-serif text-base font-semibold text-white group-hover:text-[#D4A64A] transition-colors">
                          {c.name}
                        </h4>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-zinc-400">
                          {c.iso_code}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 truncate max-w-[200px] sm:max-w-xs mt-0.5">
                        {c.capital}
                      </p>
                    </div>
                  </div>

                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    isSelected ? 'bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] text-[#050505]' : 'text-zinc-500 group-hover:text-white'
                  }`}>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {activeCountry && (
          <div className="lg:col-span-7 bg-[#101010] border border-[#D4A64A]/30 rounded-3xl p-6 sm:p-8 space-y-6 animate-fadeIn">
            <div className="relative h-60 sm:h-72 rounded-2xl overflow-hidden border border-white/10 shadow-lg group">
              {COUNTRY_VIDEO_MAP[activeCountry.id] ? (
                <video
                  key={activeCountry.id}
                  src={COUNTRY_VIDEO_MAP[activeCountry.id]}
                  poster={activeCountry.hero_image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover brightness-90 transition-transform duration-1000 group-hover:scale-105"
                />
              ) : (
                <img
                  src={activeCountry.hero_image}
                  alt={activeCountry.name}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80';
                  }}
                  className="w-full h-full object-cover brightness-90"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/45 to-transparent" />
              
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-[#D4A64A]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Motion
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end gap-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#D4A64A] px-2.5 py-1 rounded-md bg-black/80 border border-[#D4A64A]/30">
                    {activeCountry.iso_code} • {activeCountry.capital}
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-serif font-bold text-white mt-2">
                    {activeCountry.name}
                  </h3>
                </div>

                <button
                  onClick={() => onPlanCountry && onPlanCountry(activeCountry.id)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] text-[#050505] font-bold text-xs sm:text-sm flex items-center gap-1.5 hover:brightness-110 shadow-lg transition-all active:scale-95 shrink-0 cursor-pointer"
                >
                  <span>Plan Trip</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              {activeCountry.overview}
            </p>

            <div className="flex border-b border-white/10 pb-2 gap-4">
              <button
                onClick={() => setActiveSeasonTab('overview')}
                className={`text-xs uppercase font-mono tracking-wider pb-1 transition-all cursor-pointer ${
                  activeSeasonTab === 'overview'
                    ? 'text-[#D4A64A] border-b-2 border-[#D4A64A] font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Key Travel Metrics
              </button>
              <button
                onClick={() => setActiveSeasonTab('climate')}
                className={`text-xs uppercase font-mono tracking-wider pb-1 transition-all cursor-pointer ${
                  activeSeasonTab === 'climate'
                    ? 'text-[#D4A64A] border-b-2 border-[#D4A64A] font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Seasons & Climate
              </button>
              <button
                onClick={() => setActiveSeasonTab('entry')}
                className={`text-xs uppercase font-mono tracking-wider pb-1 transition-all cursor-pointer ${
                  activeSeasonTab === 'entry'
                    ? 'text-[#D4A64A] border-b-2 border-[#D4A64A] font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Entry Protocols & Safety
              </button>
            </div>

            {activeSeasonTab === 'overview' && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                <div className="bg-[#121212] p-3.5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[11px] text-zinc-400 font-mono uppercase flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5 text-[#D4A64A]" />
                    <span>Currency</span>
                  </div>
                  <div className="text-sm font-semibold text-white">
                    ₹ Included
                  </div>
                </div>

                <div className="bg-[#121212] p-3.5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[11px] text-zinc-400 font-mono uppercase flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#D4A64A]" />
                    <span>Timezone</span>
                  </div>
                  <div className="text-sm font-semibold text-white truncate">
                    {activeCountry.timezone_info}
                  </div>
                </div>

                <div className="bg-[#121212] p-3.5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[11px] text-zinc-400 font-mono uppercase flex items-center gap-1.5">
                    <Languages className="w-3.5 h-3.5 text-[#D4A64A]" />
                    <span>Language(s)</span>
                  </div>
                  <div className="text-sm font-semibold text-white truncate">
                    {activeCountry.main_languages}
                  </div>
                </div>
              </div>
            )}

            {activeSeasonTab === 'climate' && (
              <div className="space-y-3 bg-[#121212] p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#D4A64A]">
                  <Sun className="w-4 h-4" />
                  <span>Climate & Optimum Travel Windows</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {activeCountry.climate_summary}
                </p>
                <div className="text-xs text-[#F5D58A] font-medium pt-1">
                  Peak Seasonal Windows: {activeCountry.seasonal_info}
                </div>
              </div>
            )}

            {activeSeasonTab === 'entry' && (
              <div className="space-y-3 bg-[#121212] p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#D4A64A]">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Entry Advisories & Consular Information</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {activeCountry.entry_advisories}
                </p>
                <div className="text-xs font-mono text-zinc-400 pt-1">
                  Emergency Contacts: {activeCountry.emergency_info}
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between text-[11px] text-zinc-500 border-t border-white/5 gap-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Source: {activeCountry.data_source}</span>
              </div>
              <div className="font-mono">
                Verified: {activeCountry.last_verified}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
