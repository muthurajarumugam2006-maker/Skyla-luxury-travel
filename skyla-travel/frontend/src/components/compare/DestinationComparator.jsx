import React, { useState, useEffect } from 'react';
import { compareDestinations } from '../../services/api';
import { Scale, ArrowRight, Sparkles } from 'lucide-react';
import { formatINR } from '../../utils/currency';

export const DestinationComparator = ({
  cities = [],
  onPlanCity
}) => {
  const [city1Id, setCity1Id] = useState('tokyo');
  const [city2Id, setCity2Id] = useState('zurich');
  const [durationDays, setDurationDays] = useState(5);
  const [comparisonData, setComparisonData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchComparison = async () => {
    if (city1Id === city2Id) return;
    setIsLoading(true);
    try {
      const data = await compareDestinations(city1Id, city2Id, durationDays);
      setComparisonData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchComparison();
  }, [city1Id, city2Id, durationDays]);

  return (
    <section id="compare" className="py-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
      <div className="space-y-4 mb-12 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4A64A]/10 border border-[#D4A64A]/20 text-[#D4A64A] text-xs font-mono uppercase tracking-wider">
          <Scale className="w-3.5 h-3.5" />
          <span>Data-Driven Destination Comparison</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif text-[#FDFBF7] font-medium tracking-tight">
          Compare Horizons Side-by-Side
        </h2>
        <p className="text-[#E8D8B8]/80 max-w-2xl text-sm sm:text-base font-light">
          Evaluate two distinct worlds across total travel budgets, ideal pacing, climate profiles, and cultural atmosphere to align with your trip goals.
        </p>
      </div>

      <div className="bg-[#101010] border border-[#D4A64A]/30 rounded-3xl p-6 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div>
            <label className="text-xs font-mono uppercase text-[#E8D8B8]/80 block mb-1.5">First Destination</label>
            <select
              value={city1Id}
              onChange={(e) => setCity1Id(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/10 text-sm text-white focus:outline-none focus:border-[#D4A64A] cursor-pointer"
            >
              {cities.map(c => (
                <option key={c.id} value={c.id} disabled={c.id === city2Id} className="bg-[#050505] text-white">
                  {c.name} ({c.country_id.toUpperCase()})
                </option>
              ))}
            </select>
          </div>

          <div className="text-center">
            <label className="text-xs font-mono uppercase text-[#D4A64A] block mb-1.5 font-semibold">Evaluation Duration</label>
            <select
              value={durationDays}
              onChange={(e) => setDurationDays(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-[#D4A64A]/50 text-sm font-semibold text-[#D4A64A] focus:outline-none cursor-pointer"
            >
              {[3, 5, 7, 10, 14].map(d => (
                <option key={d} value={d} className="bg-[#050505] text-white">
                  {d} Days Benchmark
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-mono uppercase text-[#E8D8B8]/80 block mb-1.5">Second Destination</label>
            <select
              value={city2Id}
              onChange={(e) => setCity2Id(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/10 text-sm text-white focus:outline-none focus:border-[#D4A64A] cursor-pointer"
            >
              {cities.map(c => (
                <option key={c.id} value={c.id} disabled={c.id === city1Id} className="bg-[#050505] text-white">
                  {c.name} ({c.country_id.toUpperCase()})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {comparisonData && (
        <div className="space-y-6 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#0A0A0A] rounded-3xl p-6 sm:p-8 space-y-6 border border-white/10">
              <div className="relative h-48 rounded-2xl overflow-hidden border border-white/10">
                <img
                  src={comparisonData.city1.hero_image}
                  alt={comparisonData.city1.name}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80';
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="text-xs font-mono uppercase text-[#D4A64A]">{comparisonData.city1.country_id}</div>
                  <h3 className="text-3xl font-serif font-bold text-white">{comparisonData.city1.name}</h3>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-400">Estimated {durationDays}-Day Trip Budget</span>
                  <span className="text-base font-bold font-mono text-[#D4A64A]">
                    {formatINR(comparisonData.city1.estimated_total_usd)}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-400">Daily Comfort Budget</span>
                  <span className="text-sm font-semibold font-mono text-white">
                    {formatINR(comparisonData.city1.daily_cost_comfort)}/day
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-400">Recommended Stay</span>
                  <span className="text-sm font-semibold text-white">
                    {comparisonData.city1.recommended_days} Days
                  </span>
                </div>

                <div className="py-2 space-y-1">
                  <span className="text-xs text-zinc-400 block">Climate Overview</span>
                  <p className="text-xs text-zinc-300 font-light leading-relaxed">
                    {comparisonData.city1.climate}
                  </p>
                </div>
              </div>

              <button
                onClick={() => onPlanCity && onPlanCity(comparisonData.city1.id)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] text-[#050505] font-semibold text-xs flex items-center justify-center gap-2 hover:brightness-110 shadow-md cursor-pointer"
              >
                <span>Plan Trip to {comparisonData.city1.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#0A0A0A] rounded-3xl p-6 sm:p-8 space-y-6 border border-white/10">
              <div className="relative h-48 rounded-2xl overflow-hidden border border-white/10">
                <img
                  src={comparisonData.city2.hero_image}
                  alt={comparisonData.city2.name}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80';
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="text-xs font-mono uppercase text-[#D4A64A]">{comparisonData.city2.country_id}</div>
                  <h3 className="text-3xl font-serif font-bold text-white">{comparisonData.city2.name}</h3>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-400">Estimated {durationDays}-Day Trip Budget</span>
                  <span className="text-base font-bold font-mono text-[#D4A64A]">
                    {formatINR(comparisonData.city2.estimated_total_usd)}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-400">Daily Comfort Budget</span>
                  <span className="text-sm font-semibold font-mono text-white">
                    {formatINR(comparisonData.city2.daily_cost_comfort)}/day
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-white/5">
                  <span className="text-xs text-zinc-400">Recommended Stay</span>
                  <span className="text-sm font-semibold text-white">
                    {comparisonData.city2.recommended_days} Days
                  </span>
                </div>

                <div className="py-2 space-y-1">
                  <span className="text-xs text-zinc-400 block">Climate Overview</span>
                  <p className="text-xs text-zinc-300 font-light leading-relaxed">
                    {comparisonData.city2.climate}
                  </p>
                </div>
              </div>

              <button
                onClick={() => onPlanCity && onPlanCity(comparisonData.city2.id)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] text-[#050505] font-semibold text-xs flex items-center justify-center gap-2 hover:brightness-110 shadow-md cursor-pointer"
              >
                <span>Plan Trip to {comparisonData.city2.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-[#101010] p-6 rounded-2xl border border-[#D4A64A]/30 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#D4A64A] font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>Comparative Synthesis & Insights</span>
            </div>
            <div className="space-y-1.5 text-xs text-zinc-300 font-light leading-relaxed">
              {comparisonData.comparison_insights && comparisonData.comparison_insights.map((ins, iIdx) => (
                <div key={iIdx}>• {ins}</div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
