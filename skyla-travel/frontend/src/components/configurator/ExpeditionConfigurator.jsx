import React, { useState } from 'react';
import { Sliders, ArrowRight, CheckCircle2 } from 'lucide-react';
import { sound } from '../../utils/soundEngine';
import { formatINR } from '../../utils/currency';

const FLEET_OPTIONS = [
  {
    id: 'g700',
    name: 'GULFSTREAM G700 ULTRALONG-RANGE',
    category: 'AIRCRAFT',
    rangeNm: 7750,
    speed: 'Mach 0.90 (1,100 km/h)',
    pax: 19,
    serviceCeiling: '51,000 ft (15,545 m)',
    baseValuationUsd: 78000,
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1200&q=80',
    highlights: ['5 Bespoke Living Areas', 'Lowest Cabin Altitude (2,914 ft)', '20 Panoramic Oval Windows']
  },
  {
    id: 'falcon10x',
    name: 'DASSAULT FALCON 10X PRESIDENTIAL',
    category: 'AIRCRAFT',
    rangeNm: 7500,
    speed: 'Mach 0.925 (1,135 km/h)',
    pax: 16,
    serviceCeiling: '51,000 ft (15,545 m)',
    baseValuationUsd: 82000,
    image: 'https://images.unsplash.com/photo-1583073038685-64ce5f2c2702?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Widest Cabin in Business Aviation', 'Private Master Suite with Full Shower', 'NeXus Digital Smart Flight Controls']
  },
  {
    id: 'acj220',
    name: 'AIRBUS ACJ220 EXTRA WIDE MANSION',
    category: 'AIRCRAFT',
    rangeNm: 5650,
    speed: 'Mach 0.82 (1,000 km/h)',
    pax: 18,
    serviceCeiling: '41,000 ft (12,500 m)',
    baseValuationUsd: 95000,
    image: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1200&q=80',
    highlights: ['73 sqm Residential Floor Area', 'King-Size Bedroom & En-Suite Spa', 'High-Speed Ku-Band Connectivity']
  },
  {
    id: 'superyacht',
    name: 'LÜRSSEN 110M TRANSOCCIDENTAL CRUISE',
    category: 'SUPERYACHT',
    rangeNm: 6000,
    speed: '18.5 Knots Cruising',
    pax: 24,
    serviceCeiling: 'Sea Level & Deep Marine Sub',
    baseValuationUsd: 145000,
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Touch-and-Go Heli Deck', 'U-Boat Worx 3-Person Submersible', 'Beach Club & 12m Infinity Pool']
  }
];

const INTERIOR_SUITES = [
  { id: 'executive', name: 'Executive Grand Salon', surcharge: 0, desc: 'Hand-stitched Hermès leather, Macassar ebony woodwork, and biometric conference suite.' },
  { id: 'celestial', name: 'Panoramic Celestial Lounge', surcharge: 12000, desc: 'Acoustically tuned starlight ceiling, floating crystal lounge, and 4K cinema projection.' },
  { id: 'wellness', name: 'High-Altitude Cryo & Spa Pavilion', surcharge: 18000, desc: 'Full pressurised hydrotherapy shower, organic essential oil diffusers, and massage suite.' },
];

const BESPOKE_ADDONS = [
  { id: 'michelin', name: 'Michelin 3-Star Private Chef & Sommelier', cost: 15000, desc: 'Custom 7-course tasting menus paired with Grand Cru Classé vintage wines.' },
  { id: 'heli', name: 'Mountain Heli-Shuttle (Airbus H160)', cost: 22000, desc: 'Direct rooftop to glacier transfers with pre-cleared mountain landing permits.' },
  { id: 'medical', name: 'High-Altitude ICU Medical Officer', cost: 14000, desc: 'Dedicated physician with portable hyperbaric chamber & cardiac resuscitation gear.' },
  { id: 'security', name: 'Tier-1 Sovereign Close Protection Detail', cost: 18000, desc: 'Former elite government protective detail with encrypted satellite links.' }
];

export const ExpeditionConfigurator = ({ onOpenConcierge }) => {
  const [selectedVesselId, setSelectedVesselId] = useState('g700');
  const [selectedSuiteId, setSelectedSuiteId] = useState('executive');
  const [selectedAddons, setSelectedAddons] = useState(['michelin', 'heli']);

  const currentVessel = FLEET_OPTIONS.find(v => v.id === selectedVesselId) || FLEET_OPTIONS[0];
  const currentSuite = INTERIOR_SUITES.find(s => s.id === selectedSuiteId) || INTERIOR_SUITES[0];

  const toggleAddon = (id) => {
    sound.playClick();
    setSelectedAddons(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSelectVessel = (id) => {
    sound.playChime();
    setSelectedVesselId(id);
  };

  const handleSelectSuite = (id) => {
    sound.playClick();
    setSelectedSuiteId(id);
  };

  const totalAddonCost = selectedAddons.reduce((acc, id) => {
    const item = BESPOKE_ADDONS.find(a => a.id === id);
    return acc + (item ? item.cost : 0);
  }, 0);

  const totalEstimate = currentVessel.baseValuationUsd + currentSuite.surcharge + totalAddonCost;

  const handleReserve = () => {
    sound.playChime();
    if (onOpenConcierge) {
      const summary = `${currentVessel.name} with ${currentSuite.name} (${selectedAddons.length} bespoke curations)`;
      onOpenConcierge(summary);
    }
  };

  return (
    <section
      id="configurator"
      className="relative w-full bg-[#050505] text-[#FDFBF7] py-28 px-6 sm:px-12 lg:px-16 border-t border-[#D4A64A]/20 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/4 right-0 w-[650px] h-[650px] bg-[#D4A64A]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-[#F5D58A]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#D4A64A]/20 pb-8 mb-12 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-[#D4A64A] font-mono text-xs uppercase tracking-[0.3em] mb-2">
              <span className="w-2 h-2 rounded-full bg-[#D4A64A] animate-pulse shadow-[0_0_8px_#D4A64A]" />
              <span>BESPOKE AVIATION & EXPEDITION HANGAR CONFIGURATOR</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-[#FDFBF7] uppercase drop-shadow-md">
              EXPEDITION <span className="bg-gradient-to-r from-[#D4A64A] via-[#F5D58A] to-[#FFD98A] bg-clip-text text-transparent">STUDIO</span>
            </h2>
            <p className="text-sm text-[#E8D8B8]/80 font-light mt-2 max-w-xl leading-relaxed">
              Engineer your custom private long-range aviation or transoceanic superyacht expedition with real-time telemetry calculations.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-[#F5D58A] bg-[#101010] px-4 py-2 rounded-full border border-[#D4A64A]/40 shadow-lg shadow-black/60">
            <Sliders className="w-3.5 h-3.5 text-[#D4A64A]" />
            <span>REAL-TIME TELEMETRY ENGINE</span>
          </div>
        </div>

        {/* 1. Vessel Selection Cards */}
        <div className="mb-12">
          <span className="text-xs font-mono uppercase text-[#D4A64A] tracking-widest font-semibold block mb-4">
            STEP 01 // SELECT FLAGSHIP FLEET VESSEL
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FLEET_OPTIONS.map((vessel) => {
              const isSelected = selectedVesselId === vessel.id;
              return (
                <div
                  key={vessel.id}
                  onClick={() => handleSelectVessel(vessel.id)}
                  className={`rounded-2xl border p-4 transition-all duration-300 cursor-pointer flex flex-col justify-between backdrop-blur-md ${
                    isSelected
                      ? 'bg-[#101010] border-[#D4A64A] shadow-[0_0_25px_rgba(212,166,74,0.3)] ring-1 ring-[#D4A64A] scale-[1.02]'
                      : 'bg-[#101010]/60 hover:bg-[#181818] border-[#D4A64A]/20 hover:border-[#D4A64A]/50'
                  }`}
                >
                  <div className="relative rounded-xl overflow-hidden h-36 mb-3 border border-[#D4A64A]/20">
                    <img
                      src={vessel.image}
                      alt={vessel.name}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1200&q=80';
                      }}
                      className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md text-[9px] font-mono text-[#F5D58A] uppercase border border-[#D4A64A]/40 font-bold">
                      {vessel.category}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-serif font-bold text-white tracking-tight leading-snug">
                      {vessel.name}
                    </h4>

                    <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] font-mono text-[#E8D8B8]/70 border-t border-[#D4A64A]/15 pt-2">
                      <div>
                        <span className="text-zinc-500 block text-[9px]">RANGE</span>
                        <span className="text-[#FDFBF7] font-semibold">{vessel.rangeNm.toLocaleString()} nm</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[9px]">VELOCITY</span>
                        <span className="text-[#FDFBF7] font-semibold">{vessel.speed.split(' ')[0]}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#D4A64A]/20 flex items-center justify-between">
                    <span className="text-xs font-mono text-[#D4A64A] font-bold">
                      {formatINR(vessel.baseValuationUsd)} / leg
                    </span>
                    <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? 'border-[#D4A64A] bg-[#D4A64A]' : 'border-white/20'}`}>
                      {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#050505]" />}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Suite Environment & 3. Add-ons Configuration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Left: Suite Architecture */}
          <div className="lg:col-span-6 bg-[#101010] border border-[#D4A64A]/30 rounded-2xl p-6 backdrop-blur-md shadow-xl shadow-black/80">
            <span className="text-xs font-mono uppercase text-[#D4A64A] tracking-widest font-semibold block mb-4">
              STEP 02 // INTERIOR SUITE ARCHITECTURE
            </span>
            <div className="space-y-3">
              {INTERIOR_SUITES.map((suite) => {
                const isSelected = selectedSuiteId === suite.id;
                return (
                  <div
                    key={suite.id}
                    onClick={() => handleSelectSuite(suite.id)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#181818] border-[#D4A64A] shadow-md ring-1 ring-[#D4A64A]/50'
                        : 'bg-[#0A0A0A] hover:bg-[#141414] border-[#D4A64A]/15'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-serif font-bold text-white">{suite.name}</span>
                        {suite.surcharge > 0 && (
                          <span className="text-[10px] font-mono text-[#F5D58A] bg-[#D4A64A]/15 px-2 py-0.5 rounded border border-[#D4A64A]/40 font-bold">
                            +{formatINR(suite.surcharge)}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#E8D8B8]/80 font-light mt-1 leading-relaxed">
                        {suite.desc}
                      </p>
                    </div>

                    <div className={`w-4 h-4 rounded-full border shrink-0 mt-1 flex items-center justify-center ${isSelected ? 'border-[#D4A64A] bg-[#D4A64A]' : 'border-white/20'}`}>
                      {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#050505]" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Bespoke Curations */}
          <div className="lg:col-span-6 bg-[#101010] border border-[#D4A64A]/30 rounded-2xl p-6 backdrop-blur-md shadow-xl shadow-black/80">
            <span className="text-xs font-mono uppercase text-[#D4A64A] tracking-widest font-semibold block mb-4">
              STEP 03 // BESPOKE EXPEDITION CURATIONS
            </span>
            <div className="space-y-3">
              {BESPOKE_ADDONS.map((addon) => {
                const isChecked = selectedAddons.includes(addon.id);
                return (
                  <div
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      isChecked
                        ? 'bg-[#181818] border-[#D4A64A] shadow-md ring-1 ring-[#D4A64A]/50'
                        : 'bg-[#0A0A0A] hover:bg-[#141414] border-[#D4A64A]/15'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-serif font-bold text-white">{addon.name}</span>
                        <span className="text-[10px] font-mono text-[#F5D58A] bg-[#D4A64A]/15 px-2 py-0.5 rounded border border-[#D4A64A]/40 font-bold">
                          +{formatINR(addon.cost)}
                        </span>
                      </div>
                      <p className="text-xs text-[#E8D8B8]/80 font-light mt-1 leading-relaxed">
                        {addon.desc}
                      </p>
                    </div>

                    <div className={`w-4 h-4 rounded border shrink-0 mt-1 flex items-center justify-center ${isChecked ? 'border-[#D4A64A] bg-[#D4A64A]' : 'border-white/20'}`}>
                      {isChecked && <CheckCircle2 className="w-3.5 h-3.5 text-[#050505] stroke-[3]" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* 4. Live Telemetry Summary & Valuation Bar */}
        <div className="bg-[#101010] border border-[#D4A64A]/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/90 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div>
              <span className="text-[10px] font-mono uppercase text-[#F5D58A] tracking-widest block font-bold">
                FLAGSHIP CONFIGURATION
              </span>
              <span className="text-lg sm:text-xl font-serif font-bold text-white mt-0.5 block">
                {currentVessel.name.split(' ')[0]} {currentVessel.name.split(' ')[1]}
              </span>
              <span className="text-xs font-mono text-[#D4A64A]">
                {currentSuite.name} • {selectedAddons.length} Curations Active
              </span>
            </div>

            <div className="hidden sm:block h-10 w-px bg-[#D4A64A]/20" />

            <div className="flex items-center gap-6 text-xs font-mono">
              <div>
                <span className="text-[10px] text-zinc-400 uppercase block">DIRECT RANGE</span>
                <span className="text-white font-bold">{currentVessel.rangeNm.toLocaleString()} NM</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 uppercase block">CRUISE ALTITUDE</span>
                <span className="text-[#FDFBF7] font-bold">{currentVessel.serviceCeiling.split(' ')[0]}</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 uppercase block">GUEST QUOTA</span>
                <span className="text-[#F5D58A] font-bold">{currentVessel.pax} VIPs</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 w-full lg:w-auto justify-between lg:justify-end border-t lg:border-t-0 border-[#D4A64A]/20 pt-4 lg:pt-0">
            <div className="text-left lg:text-right">
              <span className="text-[10px] font-mono uppercase text-[#F5D58A] tracking-wider block font-bold">
                ESTIMATED EXPEDITION VALUATION
              </span>
              <span className="text-2xl sm:text-3xl font-mono text-[#D4A64A] font-black tracking-tight drop-shadow">
                {formatINR(totalEstimate)}
              </span>
            </div>

            <button
              onClick={handleReserve}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] hover:opacity-95 text-[#050505] font-bold text-xs font-mono uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(212,166,74,0.35)] transition-all cursor-pointer active:scale-95"
            >
              <span>LOCK CONFIGURATION</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
