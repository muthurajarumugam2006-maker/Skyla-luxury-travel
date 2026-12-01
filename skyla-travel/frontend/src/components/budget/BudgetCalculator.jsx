import React, { useState, useEffect } from 'react';
import { calculateBudget } from '../../services/api';
import {
  DollarSign, CreditCard, Plane, Building2, Utensils,
  Train, Shield, Smartphone, AlertCircle, Percent, Sparkles, TrendingDown
} from 'lucide-react';

const ORIGIN_REGIONS = ["North America", "Europe", "Asia / India", "Australia / NZ"];
const CURRENCIES = ["INR", "USD", "EUR", "GBP", "JPY", "CHF", "AUD", "CAD"];

export const BudgetCalculator = ({
  cities = [],
  initialCityId = 'tokyo',
  initialDays = 5,
  initialTravelers = 1,
  initialTier = 'comfort'
}) => {
  const [selectedCityId, setSelectedCityId] = useState(initialCityId);
  const [originRegion, setOriginRegion] = useState('Asia / India');
  const [durationDays, setDurationDays] = useState(initialDays);
  const [travelersCount, setTravelersCount] = useState(initialTravelers);
  const [budgetTier, setBudgetTier] = useState(initialTier);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  const [budgetData, setBudgetData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setSelectedCityId(initialCityId);
    setDurationDays(initialDays);
    setTravelersCount(initialTravelers);
    setBudgetTier(initialTier);
  }, [initialCityId, initialDays, initialTravelers, initialTier]);

  const fetchCalculatedBudget = async () => {
    setIsLoading(true);
    try {
      const res = await calculateBudget({
        destination_city_id: selectedCityId,
        origin_region: originRegion,
        duration_days: durationDays,
        travelers_count: travelersCount,
        budget_tier: budgetTier,
        currency: selectedCurrency
      });
      setBudgetData(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCalculatedBudget();
  }, [selectedCityId, originRegion, durationDays, travelersCount, budgetTier, selectedCurrency]);

  const activeCity = cities.find(c => c.id === selectedCityId);

  return (
    <section id="budget" className="py-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
      <div className="space-y-4 mb-12 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4A64A]/10 border border-[#D4A64A]/20 text-[#D4A64A] text-xs font-mono uppercase tracking-wider">
          <DollarSign className="w-3.5 h-3.5" />
          <span>Full-Spectrum Travel Cost Intelligence</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif text-[#FDFBF7] font-medium tracking-tight">
          Comprehensive Travel Budget Estimator
        </h2>
        <p className="text-[#E8D8B8]/80 max-w-2xl text-sm sm:text-base font-light">
          Calculates transparent end-to-end trip expenses: round-trip flights, nightly accommodations, gastronomy, local transit passes, attraction tickets, insurance, and emergency reserves.
        </p>
      </div>

      <div className="bg-[#101010] border border-[#D4A64A]/30 rounded-3xl p-6 sm:p-8 space-y-6 mb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono uppercase text-[#E8D8B8]/80">Destination</label>
            <select
              value={selectedCityId}
              onChange={(e) => setSelectedCityId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/10 text-sm text-white focus:outline-none focus:border-[#D4A64A] cursor-pointer"
            >
              {cities.map(c => (
                <option key={c.id} value={c.id} className="bg-[#050505] text-white">
                  {c.name} ({c.country_id.toUpperCase()})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono uppercase text-[#E8D8B8]/80">Departure Origin</label>
            <select
              value={originRegion}
              onChange={(e) => setOriginRegion(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/10 text-sm text-white focus:outline-none focus:border-[#D4A64A] cursor-pointer"
            >
              {ORIGIN_REGIONS.map(reg => (
                <option key={reg} value={reg} className="bg-[#050505] text-white">
                  {reg}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono uppercase text-[#E8D8B8]/80">Trip Duration</label>
            <select
              value={durationDays}
              onChange={(e) => setDurationDays(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/10 text-sm text-white focus:outline-none focus:border-[#D4A64A] cursor-pointer"
            >
              {[1, 2, 3, 5, 7, 10, 14].map(d => (
                <option key={d} value={d} className="bg-[#050505] text-white">
                  {d} Days ({d > 1 ? `${d - 1} Nights` : 'Same Day'})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono uppercase text-[#E8D8B8]/80">Travelers</label>
            <select
              value={travelersCount}
              onChange={(e) => setTravelersCount(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-white/10 text-sm text-white focus:outline-none focus:border-[#D4A64A] cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6].map(t => (
                <option key={t} value={t} className="bg-[#050505] text-white">
                  {t} Traveler{t > 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono uppercase text-[#D4A64A] font-semibold">Display Currency</label>
            <select
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050505] border border-[#D4A64A]/50 text-sm font-semibold text-[#D4A64A] focus:outline-none cursor-pointer"
            >
              {CURRENCIES.map(curr => (
                <option key={curr} value={curr} className="bg-[#050505] text-white">
                  {curr}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs font-mono uppercase text-[#E8D8B8]/80">
            Select Budget Tier Profile:
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {[
              { id: 'budget', label: 'Budget Tier', desc: 'Hostels, transit passes, market eats' },
              { id: 'comfort', label: 'Comfort Tier', desc: 'Boutique hotels, dining, high-speed rail' },
              { id: 'luxury', label: 'Luxury Tier', desc: '5-star heritage, Kaiseki/Michelin, private transfers' }
            ].map(tier => {
              const isActive = budgetTier === tier.id;
              return (
                <button
                  key={tier.id}
                  onClick={() => setBudgetTier(tier.id)}
                  className={`flex-1 sm:flex-initial px-5 py-2 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[#D4A64A] text-[#050505] font-bold shadow-md'
                      : 'bg-[#050505] text-[#E8D8B8]/80 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tier.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {budgetData && (
        <div className="space-y-8 animate-fadeIn">
          <div className="bg-[#101010] border border-[#D4A64A]/30 rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#D4A64A]">
                Estimated Total Trip Cost ({budgetData.currency})
              </span>
              <div className="text-4xl sm:text-6xl font-serif font-bold text-white mt-2 flex items-baseline gap-2">
                <span>{budgetData.currency_symbol}{budgetData.total_cost_converted.toLocaleString()}</span>
                <span className="text-sm font-sans font-normal text-zinc-400">
                  (~${budgetData.total_cost_usd.toLocaleString()} USD)
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                For {travelersCount} traveler(s) • {durationDays} days in {budgetData.destination_name} ({budgetTier.toUpperCase()} tier)
              </p>
            </div>

            <div className="flex items-center gap-4 sm:gap-6 w-full lg:w-auto border-t lg:border-t-0 lg:border-l border-white/10 pt-4 lg:pt-0 lg:pl-8">
              <div className="space-y-1">
                <div className="text-[11px] font-mono uppercase text-zinc-400">Cost Per Person</div>
                <div className="text-xl sm:text-2xl font-bold font-mono text-[#D4A64A]">
                  {budgetData.currency_symbol}{budgetData.cost_per_person_converted.toLocaleString()}
                </div>
              </div>

              <div className="w-px h-10 bg-white/10" />

              <div className="space-y-1">
                <div className="text-[11px] font-mono uppercase text-zinc-400">Cost Per Day</div>
                <div className="text-xl sm:text-2xl font-bold font-mono text-white">
                  {budgetData.currency_symbol}{budgetData.cost_per_day_converted.toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {budgetData.breakdowns.map((cat, idx) => (
              <div key={idx} className="bg-[#0A0A0A] p-5 rounded-2xl border border-white/5 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-mono uppercase text-white font-medium">
                      {cat.category}
                    </span>
                    <span className="text-xs font-mono text-[#D4A64A] font-bold">
                      {cat.percentage}%
                    </span>
                  </div>

                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] rounded-full"
                      style={{ width: `${Math.min(100, Math.max(5, cat.percentage))}%` }}
                    />
                  </div>

                  <div className="text-xl font-serif font-bold text-white">
                    {budgetData.currency_symbol}{cat.amount_converted.toLocaleString()}
                  </div>
                </div>

                <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
                  {cat.details}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[#0A0A0A] p-6 rounded-2xl border border-[#D4A64A]/30 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#D4A64A] font-semibold">
              <TrendingDown className="w-4 h-4 text-emerald-400" />
              <span>Smart Savings Recommendations for {budgetData.destination_name}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              {budgetData.saving_tips.map((tip, tIdx) => (
                <div key={tIdx} className="p-3.5 rounded-xl bg-[#121212] border border-white/5 text-xs text-zinc-300 font-light leading-relaxed">
                  {tip}
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-2.5 text-[11px] text-zinc-400">
            <AlertCircle className="w-4 h-4 text-[#D4A64A] shrink-0 mt-0.5" />
            <span>{budgetData.disclaimer}</span>
          </div>
        </div>
      )}
    </section>
  );
};
