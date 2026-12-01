import React from 'react';
import { Compass, ShieldCheck } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#0A0A0A] to-[#050505] border-t border-[#D4A64A]/25 pt-16 pb-12 px-6 md:px-12 text-[#FDFBF7]">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Split */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#D4A64A] to-[#F5D58A] flex items-center justify-center text-[#050505] shadow-[0_0_20px_rgba(212,166,74,0.3)]">
                <Compass className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-wider text-white">
                SKYLA AI <span className="text-[#D4A64A]">TRAVELS</span>
              </span>
            </div>
            <p className="text-xs text-zinc-400 max-w-md font-light leading-relaxed">
              SKYLA AI TRAVELS — The World, Within Your Journey. A cinematic, luxury international travel discovery, route optimization, and transparent Indian Rupee budget estimation platform. Engineered for discerning global travelers seeking bespoke authenticity, geographical precision, and effortless sophistication.
            </p>
            <div className="text-[11px] font-mono text-[#F5D58A] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D4A64A]" />
              <span>Bespoke Global Expeditions • Verified Sovereign Tourism Archives</span>
            </div>
          </div>

          {/* Destination Links */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#D4A64A] font-bold">
              Supported Havens
            </div>
            <ul className="text-xs text-zinc-400 space-y-2 font-light">
              <li><a href="#catalogue" className="hover:text-[#F5D58A] transition-colors">Japan — Tokyo, Kyoto, Mount Fuji</a></li>
              <li><a href="#catalogue" className="hover:text-[#F5D58A] transition-colors">Switzerland — Zurich, Zermatt, Matterhorn</a></li>
              <li><a href="#catalogue" className="hover:text-[#F5D58A] transition-colors">Greece — Santorini, Cyclades, Mykonos</a></li>
              <li><a href="#catalogue" className="hover:text-[#F5D58A] transition-colors">France — Paris, Versailles, French Riviera</a></li>
              <li><a href="#catalogue" className="hover:text-[#F5D58A] transition-colors">Norway — Geiranger Fjord, Lofoten Islands</a></li>
            </ul>
          </div>

          {/* Official Data Attributions */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#D4A64A] font-bold">
              Data & Regulatory Sources
            </div>
            <ul className="text-xs text-zinc-400 space-y-2 font-light">
              <li>Japan National Tourism Org (JNTO)</li>
              <li>Switzerland Tourism (MySwitzerland)</li>
              <li>Italian National Tourist Board (ENIT)</li>
              <li>Atout France Luxury Travel Agency</li>
              <li>Official National Rail & Aviation Archives</li>
            </ul>
          </div>
        </div>

        {/* Legal & Standards Note */}
        <div className="p-4 rounded-2xl bg-[#101010] border border-[#D4A64A]/20 text-[11px] text-zinc-400 leading-relaxed space-y-1">
          <div className="font-semibold text-[#F5D58A]">Global Luxury Standards:</div>
          <p>
            All luxury travel packages, palatial hotel accommodations, private aviation transfers, and Michelin culinary reservations are displayed with transparent pricing. Verified live tariffs.
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <div className="flex items-center gap-3">
            <span>© 2026 SKYLA AI TRAVELS. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#hero" className="hover:text-[#F5D58A] transition-colors">Top of World</a>
            <a href="#odyssey" className="hover:text-[#F5D58A] transition-colors">Chronicles</a>
            <a href="#configurator" className="hover:text-[#F5D58A] transition-colors">Hangar Studio</a>
            <a href="#catalogue" className="hover:text-[#F5D58A] transition-colors">Expeditions</a>
            <a href="#comparator" className="hover:text-[#F5D58A] transition-colors">Comparator Matrix</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
