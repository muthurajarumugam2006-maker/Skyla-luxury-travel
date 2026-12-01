import React, { useState, useEffect } from 'react';
import { Compass, Bot, Bookmark, Menu, X, ArrowRight } from 'lucide-react';

export const Navbar = ({
  onOpenAI,
  onOpenSavedTrips,
  savedTripsCount,
  onOpenConcierge,
  onOpenDatabaseInspector
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Cinematic Orbit", href: "#hero" },
    { label: "Odyssey Chronicles", href: "#odyssey" },
    { label: "Bespoke Studio", href: "#configurator" },
    { label: "Expedition Catalogue", href: "#catalogue" },
    { label: "Comparator Matrix", href: "#comparator" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled
        ? 'py-3.5 bg-[#050505]/95 backdrop-blur-xl border-b border-[#D4A64A]/25 shadow-[0_10px_35px_rgba(0,0,0,0.8)]'
        : 'py-5 bg-gradient-to-b from-[#050505]/95 via-[#050505]/60 to-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Brand Logo - SKYLA AI TRAVELS */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4A64A] via-[#F5D58A] to-[#9E7628] p-0.5 flex items-center justify-center shadow-[0_0_20px_rgba(212,166,74,0.3)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#050505] rounded-[10px] flex items-center justify-center text-[#D4A64A]">
              <Compass className="w-5 h-5 stroke-[2.2] animate-pulse-slow" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-bold tracking-wider text-[#FDFBF7] group-hover:text-[#F5D58A] transition-colors">
              SKYLA AI
            </span>
            <span className="text-[9px] uppercase font-mono tracking-widest text-[#D4A64A] -mt-1 font-bold">
              LUXURY TRAVELS & EXPEDITIONS
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center space-x-1 p-1.5 rounded-full bg-[#101010]/80 border border-[#D4A64A]/25 backdrop-blur-xl">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-1.5 rounded-full text-xs font-mono tracking-wider text-zinc-300 hover:text-[#050505] hover:bg-gradient-to-r hover:from-[#D4A64A] hover:to-[#F5D58A] transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-3">
          
          {/* Saved Trips Trigger */}
          <button
            onClick={onOpenSavedTrips}
            className="p-2.5 rounded-xl bg-[#101010] hover:bg-[#181818] border border-[#D4A64A]/30 text-[#D4A64A] hover:text-[#F5D58A] transition-all relative cursor-pointer"
            title="Saved Expeditions"
          >
            <Bookmark className="w-4 h-4" />
            {savedTripsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-tr from-[#D4A64A] to-[#F5D58A] text-[#050505] text-[10px] font-bold font-mono flex items-center justify-center shadow-md">
                {savedTripsCount}
              </span>
            )}
          </button>

          {/* Book Expedition Button */}
          {onOpenConcierge && (
            <button
              onClick={onOpenConcierge}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4A64A] via-[#F5D58A] to-[#D4A64A] text-[#050505] font-bold text-xs font-mono tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(212,166,74,0.3)] hover:brightness-110 active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <span>BOOK EXPEDITION</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          )}

        </div>

        {/* Mobile Hamburger Button */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={onOpenSavedTrips}
            className="p-2 rounded-lg bg-[#101010] border border-[#D4A64A]/30 text-[#D4A64A] relative"
          >
            <Bookmark className="w-4 h-4" />
            {savedTripsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D4A64A] text-black text-[9px] font-bold flex items-center justify-center">
                {savedTripsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-[#101010] border border-[#D4A64A]/30 text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0A0A] border-b border-[#D4A64A]/30 px-6 py-6 space-y-4 animate-fadeIn">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-lg text-sm font-mono text-zinc-300 hover:text-black hover:bg-[#D4A64A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            {onOpenConcierge && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConcierge();
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4A64A] via-[#F5D58A] to-[#D4A64A] text-[#050505] font-bold text-xs font-mono uppercase tracking-wider shadow-lg shadow-[#D4A64A]/20"
              >
                BOOK EXPEDITION
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
