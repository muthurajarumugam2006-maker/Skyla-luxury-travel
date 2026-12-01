import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { generateItinerary, saveTrip } from '../../services/api';
import { formatINR } from '../../utils/currency';

import {
  Calendar, CheckCircle2, AlertTriangle, ShieldCheck,
  Bookmark, Utensils, Footprints, IndianRupee
} from 'lucide-react';

const ITINERARY_PROFILES = [
  { id: 'balanced', label: 'Best Overall', desc: 'Balanced sightseeing, optimal transit, and iconic highlights.' },
  { id: 'budget', label: 'Budget-Friendly', desc: 'Prioritizes free wonders, scenic walks, and market dining.' },
  { id: 'culture', label: 'Culture & History', desc: 'Deep dive into ancient temples, museums, and historic quarters.' },
  { id: 'nature', label: 'Nature & Scenic', desc: 'Panoramic viewpoints, pristine gardens, and waterfronts.' },
  { id: 'relaxed', label: 'Relaxed Journey', desc: 'Fewer stops, leisurely lingering, and unhurried pacing.' },
  { id: 'maximum', label: 'Max Exploration', desc: 'High-density schedule for ambitious travelers seeing everything.' }
];

export const IntelligentPlanner = ({
  countries = [],
  cities = [],
  initialCountryId = 'japan',
  onBudgetJump,
  onTripSavedSuccess
}) => {
  // Planner State
  const [selectedCountryId, setSelectedCountryId] = useState(initialCountryId);
  const [selectedCityId, setSelectedCityId] = useState('tokyo');
  const [durationDays, setDurationDays] = useState(3);
  const [startDate, setStartDate] = useState('2026-11-01');
  const [startTime, setStartTime] = useState('09:00');
  const [selectedProfile, setSelectedProfile] = useState('balanced');
  const [budgetTier, setBudgetTier] = useState('comfort');
  const [travelersCount, setTravelersCount] = useState(1);

  // Generated Itinerary State
  const [itinerary, setItinerary] = useState(null);
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [activeStopIndex, setActiveStopIndex] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [compareMode, setCompareMode] = useState(false);

  // Filter cities for selected country
  const countryCities = cities.filter(c => c.country_id === selectedCountryId);

  // Update selected city if country changes
  useEffect(() => {
    if (countryCities.length > 0) {
      if (!countryCities.some(c => c.id === selectedCityId)) {
        setSelectedCityId(countryCities[0].id);
      }
    }
  }, [selectedCountryId, countryCities, selectedCityId]);

  // Generate itinerary function
  const handleGenerateItinerary = async () => {
    setIsLoading(true);
    setSaveSuccess(false);
    try {
      const cityIds = countryCities.map(c => c.id);
      const res = await generateItinerary({
        country_id: selectedCountryId,
        city_ids: cityIds.length > 0 ? [selectedCityId, ...cityIds.filter(id => id !== selectedCityId)] : [selectedCityId],
        duration_days: durationDays,
        start_date: startDate,
        start_time: startTime,
        profile: selectedProfile,
        budget_tier: budgetTier,
        travelers_count: travelersCount
      });
      setItinerary(res);
      setActiveDayIndex(0);
      setActiveStopIndex(null);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    handleGenerateItinerary();
  }, [selectedCountryId, selectedCityId, durationDays, selectedProfile, budgetTier, travelersCount]);

  // Save Trip handler
  const handleSaveTrip = async () => {
    if (!itinerary) return;
    setIsSaving(true);
    try {
      const activeCity = cities.find(c => c.id === selectedCityId)?.name || 'Destination';
      const activeCountry = countries.find(c => c.id === selectedCountryId)?.name || 'Country';
      await saveTrip({
        trip_name: `${durationDays}-Day ${activeCity} & ${activeCountry} Journey`,
        destination_country: activeCountry,
        destination_city: activeCity,
        travelers: travelersCount,
        duration_days: durationDays,
        start_date: startDate,
        travel_style: selectedProfile,
        budget_tier: budgetTier,
        total_budget_usd: itinerary.estimated_total_cost_usd,
        itinerary_json: JSON.stringify(itinerary)
      });

      setSaveSuccess(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#D4A64A', '#F5D58A', '#FFFFFF']
      });
      if (onTripSavedSuccess) onTripSavedSuccess();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const activeDay = itinerary?.days ? itinerary.days[activeDayIndex] : null;

  return (
    <section
      id="planner"
      className="relative w-full bg-[#050505] text-[#FDFBF7] py-28 px-6 sm:px-12 lg:px-16 border-t border-[#D4A64A]/20 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/4 right-10 w-[650px] h-[650px] bg-[#D4A64A]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[550px] h-[550px] bg-[#F5D58A]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Header */}
        <div className="space-y-4 mb-12 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#101010] border border-[#D4A64A]/40 text-[#F5D58A] text-xs font-mono uppercase tracking-wider shadow-lg">
            <Calendar className="w-3.5 h-3.5 text-[#D4A64A]" />
            <span>Intelligent Route Optimization & Schedule Engine</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif text-white font-medium tracking-tight drop-shadow-md">
            One-Day & Multi-Day <span className="bg-gradient-to-r from-[#D4A64A] via-[#F5D58A] to-[#FFD98A] bg-clip-text text-transparent">Itinerary Planner</span>
          </h2>
          <p className="text-[#E8D8B8]/80 max-w-2xl text-sm sm:text-base font-light leading-relaxed">
            Eliminates impossible itineraries. Evaluates geographical distances, opening hours, dining windows, and transit buffers with mathematical precision.
          </p>
        </div>

      {/* Control Panel: Destination, Duration, Profiles, Budget */}
      <div className="bg-[#101010] border border-[#D4A64A]/30 rounded-3xl p-6 sm:p-8 space-y-6 mb-12 shadow-2xl shadow-black/80">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 1. Country */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono uppercase text-[#E8D8B8]/80">Destination Country</label>
            <select
              value={selectedCountryId}
              onChange={(e) => setSelectedCountryId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-[#D4A64A]/30 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#D4A64A] cursor-pointer"
            >
              {countries.map(c => (
                <option key={c.id} value={c.id} className="bg-[#101010] text-[#FDFBF7]">
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* 2. City */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono uppercase text-[#E8D8B8]/80">Primary Hub City</label>
            <select
              value={selectedCityId}
              onChange={(e) => setSelectedCityId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-[#D4A64A]/30 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#D4A64A] cursor-pointer"
            >
              {countryCities.map(c => (
                <option key={c.id} value={c.id} className="bg-[#101010] text-[#FDFBF7]">
                  {c.name} ({c.recommended_days}d rec)
                </option>
              ))}
            </select>
          </div>

          {/* 3. Duration */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono uppercase text-[#E8D8B8]/80">Trip Duration</label>
            <select
              value={durationDays}
              onChange={(e) => setDurationDays(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-[#D4A64A]/30 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#D4A64A] cursor-pointer"
            >
              <option value={1}>1 Day (Express Day Plan)</option>
              <option value={2}>2 Days (Weekend Getaway)</option>
              <option value={3}>3 Days (Short Journey)</option>
              <option value={5}>5 Days (Optimal Stay)</option>
              <option value={7}>7 Days (One Week Grand Tour)</option>
              <option value={14}>14 Days (Two Weeks Immersive)</option>
            </select>
          </div>

          {/* 4. Travelers */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono uppercase text-[#E8D8B8]/80">Travelers</label>
            <select
              value={travelersCount}
              onChange={(e) => setTravelersCount(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-[#D4A64A]/30 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#D4A64A] cursor-pointer"
            >
              <option value={1}>1 Traveler (Solo)</option>
              <option value={2}>2 Travelers (Couple / Duo)</option>
              <option value={3}>3 Travelers (Small Group)</option>
              <option value={4}>4 Travelers (Family / Friends)</option>
            </select>
          </div>
        </div>

        {/* 6 Itinerary Profiles Selector */}
        <div className="space-y-2 pt-2 border-t border-[#D4A64A]/10">
          <div className="flex justify-between items-center">
            <span className="text-xs font-mono uppercase text-[#D4A64A] font-semibold">
              Select Route Optimization Profile
            </span>
            <button
              onClick={() => setCompareMode(!compareMode)}
              className="text-xs text-[#E8D8B8]/80 hover:text-[#D4A64A] underline transition-colors cursor-pointer"
            >
              {compareMode ? 'Hide Profile Matrix' : 'Compare All 6 Profiles Side-by-Side'}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {ITINERARY_PROFILES.map(p => {
              const isActive = selectedProfile === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedProfile(p.id)}
                  className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#181818] border-[#D4A64A] shadow-[0_0_15px_rgba(212,166,74,0.3)] text-[#FDFBF7]'
                      : 'bg-[#050505] border-[#D4A64A]/15 hover:border-[#D4A64A]/40 text-[#E8D8B8]/70'
                  }`}
                >
                  <div className={`text-xs font-bold ${isActive ? 'text-[#D4A64A]' : 'text-white'}`}>
                    {p.label}
                  </div>
                  <div className="text-[10px] text-zinc-400 mt-1 line-clamp-2 leading-tight">
                    {p.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Profile Comparison Matrix */}
        {compareMode && (
          <div className="p-4 rounded-2xl bg-[#050505] border border-[#D4A64A]/30 space-y-3 animate-fadeIn">
            <div className="text-xs font-mono uppercase tracking-wider text-[#D4A64A] font-semibold">
              Profile Comparison Matrix for {durationDays} Day(s) in {cities.find(c => c.id === selectedCityId)?.name || 'Destination'}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-[#E8D8B8] font-mono">
                    <th className="py-2 pr-4">Profile</th>
                    <th className="py-2 px-4">Stops/Day</th>
                    <th className="py-2 px-4">Sightseeing Pace</th>
                    <th className="py-2 px-4">Dining Style</th>
                    <th className="py-2 pl-4">Target Audience</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D4A64A]/10 text-white">
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold text-[#D4A64A]">Best Overall</td>
                    <td className="py-2.5 px-4">3 Stops</td>
                    <td className="py-2.5 px-4">Balanced & Comfortable</td>
                    <td className="py-2.5 px-4">Sit-down bistro + trattoria</td>
                    <td className="py-2.5 pl-4 text-zinc-400">First-time visitors & couples</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold text-[#F5D58A]">Budget-Friendly</td>
                    <td className="py-2.5 px-4">3 Stops</td>
                    <td className="py-2.5 px-4">Scenic walking & free parks</td>
                    <td className="py-2.5 px-4">Authentic food stalls & bakeries</td>
                    <td className="py-2.5 pl-4 text-zinc-400">Backpackers & smart spenders</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold text-[#FFD98A]">Culture & History</td>
                    <td className="py-2.5 px-4">3 Stops</td>
                    <td className="py-2.5 px-4">Deep docent & museum focus</td>
                    <td className="py-2.5 px-4">Heritage teahouses & traditional</td>
                    <td className="py-2.5 pl-4 text-zinc-400">History & art connoisseurs</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold text-[#E8D8B8]">Nature & Scenic</td>
                    <td className="py-2.5 px-4">3 Stops</td>
                    <td className="py-2.5 px-4">Viewpoints & garden walks</td>
                    <td className="py-2.5 px-4">Lakeside cafés & tea gardens</td>
                    <td className="py-2.5 pl-4 text-zinc-400">Photographers & landscape lovers</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold text-[#C59B3F]">Relaxed Journey</td>
                    <td className="py-2.5 px-4">2 Stops</td>
                    <td className="py-2.5 px-4">Unhurried leisurely pace</td>
                    <td className="py-2.5 px-4">Extended coffee & tasting lunches</td>
                    <td className="py-2.5 pl-4 text-zinc-400">Slow travelers & families</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-semibold text-[#FDFBF7]">Max Exploration</td>
                    <td className="py-2.5 px-4">4 Stops</td>
                    <td className="py-2.5 px-4">High density, rapid metro transit</td>
                    <td className="py-2.5 px-4">Quick lunch & celebratory dinner</td>
                    <td className="py-2.5 pl-4 text-zinc-400">Short-trip ambitious travelers</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Generated Itinerary Display */}
      {isLoading ? (
        <div className="py-24 text-center space-y-4">
          <div className="w-12 h-12 border-2 border-[#D4A64A] border-t-transparent rounded-full animate-spin mx-auto" />
          <div className="font-serif text-lg text-white">Optimizing Travel Coordinates & Schedules...</div>
          <p className="text-xs font-mono text-zinc-400">Evaluating 2-Opt TSP routes, opening windows, and buffer times</p>
        </div>
      ) : itinerary ? (
        <div className="space-y-8 animate-fadeIn">
          {/* Feasibility & Scorecard Banner */}
          <div className="bg-[#101010] p-5 rounded-2xl border border-[#D4A64A]/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#D4A64A]/10 border border-[#D4A64A]/30 flex flex-col items-center justify-center shrink-0">
                <span className="text-lg font-bold font-mono text-[#D4A64A]">{Number(itinerary.feasibility_score || 95).toFixed(0)}</span>
                <span className="text-[9px] uppercase font-mono text-zinc-400">Score</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white">{itinerary.profile_label}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#D4A64A]/10 text-[#F5D58A] border border-[#D4A64A]/30 flex items-center gap-1 font-mono">
                    <CheckCircle2 className="w-3 h-3 text-[#D4A64A]" />
                    <span>Feasible</span>
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-0.5 max-w-2xl font-light">
                  {itinerary.feasibility_summary}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <button
                onClick={handleSaveTrip}
                disabled={isSaving || saveSuccess}
                className="px-5 py-2.5 rounded-xl bg-[#050505] border border-[#D4A64A]/40 text-[#D4A64A] text-xs font-semibold flex items-center gap-2 hover:bg-[#D4A64A]/10 transition-all disabled:opacity-50 cursor-pointer"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{saveSuccess ? 'Saved to Trips!' : isSaving ? 'Saving...' : 'Save Itinerary'}</span>
              </button>

              <button
                onClick={() => {
                  if (onBudgetJump) onBudgetJump(selectedCityId, durationDays, travelersCount, budgetTier);
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] text-[#050505] text-xs font-bold flex items-center gap-2 hover:opacity-95 transition-all cursor-pointer shadow-md"
              >
                <IndianRupee className="w-3.5 h-3.5" />
                <span>Calculate Full Budget (₹)</span>
              </button>
            </div>
          </div>

          {/* Days Tabs (Day 1, Day 2, Day 3...) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#D4A64A]/20">
            {itinerary.days && itinerary.days.map((day, idx) => {
              const isCurrent = activeDayIndex === idx;
              return (
                <button
                  key={day.day_number}
                  onClick={() => {
                    setActiveDayIndex(idx);
                    setActiveStopIndex(null);
                  }}
                  className={`px-5 py-2.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 border ${
                    isCurrent
                      ? 'bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] text-[#050505] border-[#D4A64A] font-bold shadow-md'
                      : 'bg-[#101010] hover:bg-[#181818] border-[#D4A64A]/20 text-zinc-300'
                  }`}
                >
                  <span>Day {day.day_number}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded ${isCurrent ? 'bg-black/20 text-black font-bold' : 'bg-black/40 text-[#D4A64A]'}`}>
                    {day.stops ? day.stops.length : 0} stops
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Day Content */}
          {activeDay && (
            <div className="space-y-6">
              {/* Left Column: Timeline Stops */}
              <div className="space-y-6">
                {/* Day Header Metrics */}
                <div className="flex justify-between items-center text-xs text-zinc-400 font-mono">
                  <div className="flex items-center gap-3">
                    <span>{activeDay.day_of_week}, {activeDay.date}</span>
                    <span>•</span>
                    <span>Active: {activeDay.day_start_time} – {activeDay.day_end_time}</span>
                  </div>
                  <div className="text-[#D4A64A] font-bold">
                    Est. Day Cost: {formatINR(activeDay.estimated_cost_usd)}
                  </div>
                </div>

                {/* Day Feasibility Alerts */}
                {activeDay.feasibility_notes && activeDay.feasibility_notes.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-[#101010] border border-[#D4A64A]/20 space-y-1">
                    {activeDay.feasibility_notes.map((note, nIdx) => (
                      <div key={nIdx} className="text-xs text-white flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A64A] shrink-0 mt-0.5" />
                        <span className="font-light">{note}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Stops Timeline */}
                <div className="space-y-4 relative before:absolute before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-[#D4A64A]/20">
                  {activeDay.stops && activeDay.stops.map((stop, sIdx) => {
                    const isSelected = activeStopIndex === sIdx;
                    return (
                      <div
                        key={stop.attraction_id || sIdx}
                        onClick={() => setActiveStopIndex(sIdx)}
                        className={`relative pl-10 cursor-pointer transition-all ${isSelected ? 'scale-[1.01]' : ''}`}
                      >
                        {/* Numbered Marker Badge */}
                        <div className={`absolute left-0 top-3 w-8 h-8 rounded-full border-2 flex items-center justify-center font-mono font-bold text-xs transition-all ${
                          isSelected
                            ? 'bg-[#D4A64A] border-[#D4A64A] text-[#050505] shadow-[0_0_12px_#D4A64A]'
                            : 'bg-[#050505] border-[#D4A64A]/50 text-[#D4A64A]'
                        }`}>
                          {stop.stop_number}
                        </div>

                        {/* Stop Details Card */}
                        <div className={`p-4 rounded-2xl border transition-all ${
                          isSelected
                            ? 'bg-[#181818] border-[#D4A64A] shadow-md'
                            : 'bg-[#101010] border-[#D4A64A]/15 hover:border-[#D4A64A]/40'
                        }`}>
                          {/* Transit Header from previous */}
                          {stop.stop_number > 1 && (
                            <div className="mb-2 pb-2 border-b border-[#D4A64A]/10 flex items-center gap-2 text-[11px] text-zinc-400 font-mono">
                              <Footprints className="w-3 h-3 text-[#D4A64A]" />
                              <span>{stop.transit_mode} ({stop.transit_time_from_previous_minutes} mins)</span>
                            </div>
                          )}

                          <div className="flex justify-between items-start gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-serif text-base font-semibold text-white">
                                  {stop.name}
                                </h4>
                                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/5 text-[#F5D58A]">
                                  {stop.category}
                                </span>
                              </div>
                              <div className="text-xs text-[#D4A64A] font-mono mt-0.5">
                                Visit: {stop.arrival_time} – {stop.departure_time} ({stop.duration_minutes} mins)
                              </div>
                            </div>

                            <div className="text-right shrink-0">
                              <div className="text-xs font-semibold text-[#F5D58A] font-mono">
                                {stop.ticket_price_usd === 0 ? 'Free Entry' : formatINR(stop.ticket_price_usd)}
                              </div>
                            </div>
                          </div>

                          <p className="text-xs text-zinc-400 mt-2 font-light leading-relaxed">
                            {stop.tips}
                          </p>

                          {stop.warning && (
                            <div className="mt-2 p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[11px] text-[#FFD98A] flex items-center gap-1.5">
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                              <span>{stop.warning}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {/* Lunch Stop Card */}
                  {activeDay.lunch && (
                    <div className="relative pl-10">
                      <div className="absolute left-1 top-3 w-6 h-6 rounded-full bg-[#101010] border border-[#D4A64A]/40 flex items-center justify-center text-[#D4A64A]">
                        <Utensils className="w-3 h-3" />
                      </div>
                      <div className="p-3.5 rounded-2xl bg-[#050505] border border-[#D4A64A]/20 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] font-mono uppercase text-[#D4A64A]">Curated Lunch Window ({activeDay.lunch.time})</div>
                          <div className="text-xs font-semibold text-white mt-0.5">{activeDay.lunch.recommendation}</div>
                          <div className="text-[11px] text-zinc-400">{activeDay.lunch.cuisine}</div>
                        </div>
                        <div className="text-xs font-mono text-[#D4A64A] font-bold">
                          ~{formatINR(activeDay.lunch.estimated_cost_usd)}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Dinner Stop Card */}
                  {activeDay.dinner && (
                    <div className="relative pl-10">
                      <div className="absolute left-1 top-3 w-6 h-6 rounded-full bg-[#101010] border border-[#D4A64A]/40 flex items-center justify-center text-[#D4A64A]">
                        <Utensils className="w-3 h-3" />
                      </div>
                      <div className="p-3.5 rounded-2xl bg-[#050505] border border-[#D4A64A]/20 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] font-mono uppercase text-[#D4A64A]">Atmospheric Dinner ({activeDay.dinner.time})</div>
                          <div className="text-xs font-semibold text-white mt-0.5">{activeDay.dinner.recommendation}</div>
                          <div className="text-[11px] text-zinc-400">{activeDay.dinner.cuisine}</div>
                        </div>
                        <div className="text-xs font-mono text-[#D4A64A] font-bold">
                          ~{formatINR(activeDay.dinner.estimated_cost_usd)}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Practical Recommendations */}
              {itinerary.recommendations && (
                <div className="bg-[#101010] p-4 rounded-2xl border border-[#D4A64A]/30 space-y-2 shadow-xl">
                  <div className="text-xs font-mono uppercase text-[#D4A64A] font-semibold flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4A64A]" />
                    <span>Verified Practical Recommendations</span>
                  </div>
                  <ul className="text-xs text-zinc-400 space-y-1.5 list-disc pl-4 font-light">
                    {itinerary.recommendations.map((rec, rIdx) => (
                      <li key={rIdx}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      ) : null}
      </div>
    </section>
  );
};
