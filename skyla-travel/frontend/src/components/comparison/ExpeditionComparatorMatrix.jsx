import React, { useState } from 'react';
import { Sliders, ArrowRight, Shield, Mountain, Clock, Utensils, Plane } from 'lucide-react';
import { sound } from '../../utils/soundEngine';
import { formatINR } from '../../utils/currency';

const DESTINATIONS = [
  {
    id: 'swiss',
    name: 'Swiss Alpine Glaciers',
    country: 'Switzerland',
    image: '/videos/swiss_4k.jpg',
    elevation: '3,883 m (Klein Matterhorn)',
    flightTime: '1h 45m Direct Charter',
    climate: 'Alpine Glacial (-2°C to 16°C)',
    michelinStars: 38,
    securityRating: 'Sovereign Rank 1 (Neutral)',
    helipadClearance: 'Certified Glacial Landing H1',
    visaProtocol: 'Schengen Tier 1 Pre-Clear',
    dailyEstimate: 4200
  },
  {
    id: 'tokyo',
    name: 'Tokyo Cyber Metropolis',
    country: 'Japan',
    image: '/videos/tokyo_4k.jpg',
    elevation: '634 m (Skytree Apex)',
    flightTime: '11h 30m Ultra Long-Range',
    climate: 'Temperate (6°C to 28°C)',
    michelinStars: 183,
    securityRating: 'Global Safest Metropolis',
    helipadClearance: 'Mori Building Heliport R1',
    visaProtocol: 'Visa-Waiver Sovereign Fast-Track',
    dailyEstimate: 4800
  },
  {
    id: 'norway',
    name: 'Arctic Mirror Fjords',
    country: 'Norway',
    image: '/videos/norway_4k.jpg',
    elevation: '1,500 m Granite Walls',
    flightTime: '2h 15m Private Charter',
    climate: 'Maritime Sub-Arctic (4°C to 18°C)',
    michelinStars: 14,
    securityRating: 'Nordic Sovereign Peace Rank 1',
    helipadClearance: 'Fjord Yacht Helideck D-Value',
    visaProtocol: 'Schengen Tier 1 Automated',
    dailyEstimate: 3900
  },
  {
    id: 'santorini',
    name: 'Santorini Volcanic Caldera',
    country: 'Greece',
    image: '/videos/santorini_4k.jpg',
    elevation: '300 m Caldera Rim',
    flightTime: '3h 45m Direct Charter',
    climate: 'Aegean Mediterranean (18°C to 31°C)',
    michelinStars: 26,
    securityRating: 'EU Maritime Protected Zone',
    helipadClearance: 'Oia Luxury Helipad H2',
    visaProtocol: 'Schengen Tier 1 Pre-Clear',
    dailyEstimate: 3600
  },
  {
    id: 'london',
    name: 'London Sovereign Meridian',
    country: 'United Kingdom',
    image: '/videos/london_4k.jpg',
    elevation: '65 m River Baseline',
    flightTime: 'Hub Origin',
    climate: 'Temperate Maritime (8°C to 24°C)',
    michelinStars: 72,
    securityRating: 'Metropolitan High Security',
    helipadClearance: 'Battersea Heliport EGLW',
    visaProtocol: 'ETA Diplomatic Fast-Track',
    dailyEstimate: 4500
  }
];

export const ExpeditionComparatorMatrix = ({ onOpenConcierge }) => {
  const [destAId, setDestAId] = useState('swiss');
  const [destBId, setDestBId] = useState('tokyo');

  const destA = DESTINATIONS.find(d => d.id === destAId) || DESTINATIONS[0];
  const destB = DESTINATIONS.find(d => d.id === destBId) || DESTINATIONS[1];

  const handleSelectA = (id) => {
    sound.playClick();
    setDestAId(id);
  };

  const handleSelectB = (id) => {
    sound.playClick();
    setDestBId(id);
  };

  const METRICS = [
    { label: 'ELEVATION / ALTITUDE', icon: Mountain, valA: destA.elevation, valB: destB.elevation },
    { label: 'DIRECT TRANSIT DURATION', icon: Clock, valA: destA.flightTime, valB: destB.flightTime },
    { label: 'METEOROLOGICAL CLIMATE', icon: Sliders, valA: destA.climate, valB: destB.climate },
    { label: 'MICHELIN STAR DENSITY', icon: Utensils, valA: `${destA.michelinStars} Starred Establishments`, valB: `${destB.michelinStars} Starred Establishments` },
    { label: 'SOVEREIGN SECURITY TIER', icon: Shield, valA: destA.securityRating, valB: destB.securityRating },
    { label: 'HELIPAD & ROTARY CLEARANCE', icon: Plane, valA: destA.helipadClearance, valB: destB.helipadClearance },
    { label: 'VISA DIPLOMATIC PROTOCOL', icon: Shield, valA: destA.visaProtocol, valB: destB.visaProtocol },
    { label: 'DAILY BESPOKE CHARTER ESTIMATE', icon: Sliders, valA: `${formatINR(destA.dailyEstimate)} / day`, valB: `${formatINR(destB.dailyEstimate)} / day` },
  ];

  return (
    <section
      id="comparator"
      className="relative w-full bg-[#050505] text-[#FDFBF7] py-28 px-6 sm:px-12 lg:px-16 border-t border-[#D4A64A]/20 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-10 w-[600px] h-[600px] bg-[#D4A64A]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#F5D58A]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-[#FFD98A]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#D4A64A]/20 pb-8 mb-12 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-[#D4A64A] font-mono text-xs uppercase tracking-[0.3em] mb-2">
              <span className="w-2 h-2 rounded-full bg-[#D4A64A] animate-pulse shadow-[0_0_8px_#D4A64A]" />
              <span>HEAD-TO-HEAD EXPEDITION TELEMETRY // COMPARISON MATRIX</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-[#FDFBF7] uppercase drop-shadow-md">
              TELEMETRY <span className="bg-gradient-to-r from-[#D4A64A] via-[#F5D58A] to-[#FFD98A] bg-clip-text text-transparent">COMPARATOR</span>
            </h2>
            <p className="text-sm text-[#E8D8B8]/80 font-light mt-2 max-w-xl leading-relaxed">
              Conduct granular technical comparisons between any two global expedition destinations across aeronautical, culinary, and geopolitical metrics.
            </p>
          </div>

          <div className="font-mono text-xs text-[#F5D58A] bg-[#101010] px-4 py-2 rounded-full border border-[#D4A64A]/40 shadow-lg shadow-black/60 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A64A]" />
            <span>SIDE-BY-SIDE AUDIT ACTIVE</span>
          </div>
        </div>

        {/* Destination Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          
          {/* Selector A */}
          <div className="bg-[#101010] border border-[#D4A64A]/30 rounded-2xl p-5 backdrop-blur-md shadow-xl shadow-black/80 hover:border-[#D4A64A]/60 transition-all">
            <span className="text-[10px] font-mono uppercase text-[#D4A64A] tracking-widest block mb-2 font-bold">
              EXPEDITION ALPHA:
            </span>
            <div className="flex items-center gap-4">
              <img
                src={destA.image}
                alt={destA.name}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80';
                }}
                className="w-20 h-16 rounded-xl object-cover border border-[#D4A64A]/30 shadow-md"
              />
              <div className="flex-1">
                <select
                  value={destAId}
                  onChange={(e) => handleSelectA(e.target.value)}
                  className="w-full bg-[#050505] border border-[#D4A64A]/40 rounded-xl px-3 py-2 text-xs font-mono text-[#FDFBF7] focus:outline-none focus:border-[#D4A64A] cursor-pointer shadow-inner"
                >
                  {DESTINATIONS.map(d => (
                    <option key={d.id} value={d.id} className="bg-[#101010] text-[#FDFBF7]">
                      {d.name} ({d.country})
                    </option>
                  ))}
                </select>
                <span className="text-[11px] font-mono text-[#F5D58A] block mt-1 font-semibold">
                  ESTIMATE: {formatINR(destA.dailyEstimate)} / day
                </span>
              </div>
            </div>
          </div>

          {/* Selector B */}
          <div className="bg-[#101010] border border-[#D4A64A]/30 rounded-2xl p-5 backdrop-blur-md shadow-xl shadow-black/80 hover:border-[#D4A64A]/60 transition-all">
            <span className="text-[10px] font-mono uppercase text-[#F5D58A] tracking-widest block mb-2 font-bold">
              EXPEDITION BETA:
            </span>
            <div className="flex items-center gap-4">
              <img
                src={destB.image}
                alt={destB.name}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80';
                }}
                className="w-20 h-16 rounded-xl object-cover border border-[#D4A64A]/30 shadow-md"
              />
              <div className="flex-1">
                <select
                  value={destBId}
                  onChange={(e) => handleSelectB(e.target.value)}
                  className="w-full bg-[#050505] border border-[#D4A64A]/40 rounded-xl px-3 py-2 text-xs font-mono text-[#FDFBF7] focus:outline-none focus:border-[#D4A64A] cursor-pointer shadow-inner"
                >
                  {DESTINATIONS.map(d => (
                    <option key={d.id} value={d.id} className="bg-[#101010] text-[#FDFBF7]">
                      {d.name} ({d.country})
                    </option>
                  ))}
                </select>
                <span className="text-[11px] font-mono text-[#F5D58A] block mt-1 font-semibold">
                  ESTIMATE: {formatINR(destB.dailyEstimate)} / day
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Matrix Comparison Table */}
        <div className="bg-[#101010] border border-[#D4A64A]/30 rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl shadow-black/90">
          <div className="grid grid-cols-12 bg-[#050505] p-4 font-mono text-xs text-[#E8D8B8] border-b border-[#D4A64A]/20">
            <div className="col-span-4 uppercase tracking-wider text-[#D4A64A] font-bold">TECHNICAL SPECIFICATION</div>
            <div className="col-span-4 text-[#F5D58A] font-bold uppercase tracking-wider">{destA.name}</div>
            <div className="col-span-4 text-[#FFD98A] font-bold uppercase tracking-wider">{destB.name}</div>
          </div>

          <div className="divide-y divide-[#D4A64A]/10 text-xs font-mono">
            {METRICS.map((row, idx) => {
              const Icon = row.icon;
              return (
                <div key={idx} className="grid grid-cols-12 p-4 items-center hover:bg-[#D4A64A]/5 transition-colors">
                  <div className="col-span-4 flex items-center gap-2 text-[#E8D8B8]/80 font-light">
                    <Icon className="w-3.5 h-3.5 text-[#D4A64A] shrink-0" />
                    <span>{row.label}</span>
                  </div>

                  <div className="col-span-4 text-[#FDFBF7] font-medium pr-2">
                    {row.valA}
                  </div>

                  <div className="col-span-4 text-[#FDFBF7] font-medium pl-2">
                    {row.valB}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 p-6 rounded-2xl bg-[#101010] border border-[#D4A64A]/30 backdrop-blur-md shadow-xl shadow-black/80">
          <span className="text-xs font-mono text-[#E8D8B8]/80">
            READY TO BOOK YOUR EXPEDITION?
          </span>

          <button
            onClick={() => {
              sound.playChime();
              if (onOpenConcierge) onOpenConcierge(destA.name, destB.name);
            }}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4A64A] via-[#F5D58A] to-[#D4A64A] hover:opacity-95 text-[#050505] font-bold text-xs font-mono uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(212,166,74,0.35)] transition-all cursor-pointer active:scale-95"
          >
            <span>BOOK EXPEDITION CONSULTATION</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

      </div>
    </section>
  );
};
