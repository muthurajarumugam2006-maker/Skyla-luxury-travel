import React, { useState, useEffect } from 'react';
import { Bot, Database } from 'lucide-react';
import { fetchSavedTrips, deleteSavedTrip } from './services/api';

// Core Navigation & Layout
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/footer/Footer';

// 1. 4K Cinematic Hero Experience
import { CinematicHero3D } from './components/hero/CinematicHero3D';

// 2. The 8-Stage Progressive World Chronicles
import { ExpeditionOdysseyStory } from './components/storytelling/ExpeditionOdysseyStory';

// 3. Bespoke Aviation & Superyacht Hangar Configurator
import { ExpeditionConfigurator } from './components/configurator/ExpeditionConfigurator';

// 4. Global Expedition Dossier Catalogue
import { ExpeditionCatalogue } from './components/catalogue/ExpeditionCatalogue';

// 5. Side-by-Side Telemetry Comparator Matrix
import { ExpeditionComparatorMatrix } from './components/comparison/ExpeditionComparatorMatrix';

// Executive Modals & Drawers
import { VIPConciergeModal } from './components/concierge/VIPConciergeModal';
import { AITravelAssistant } from './components/assistant/AITravelAssistant';
import { SavedTripsDrawer } from './components/trips/SavedTripsDrawer';

// Database Access Console (Ctrl + Shift + A)
import { DatabaseInspectorModal } from './components/admin/DatabaseInspectorModal';

export const App = () => {
  const [savedTrips, setSavedTrips] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);

  // Modal toggles
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [conciergeInterest, setConciergeInterest] = useState('Bespoke Global Expedition Consultation');
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [isSavedTripsOpen, setIsSavedTripsOpen] = useState(false);
  const [isDatabaseInspectorOpen, setIsDatabaseInspectorOpen] = useState(false);
  const [showDevShortcutToast, setShowDevShortcutToast] = useState(false);

  // Load saved trips
  useEffect(() => {
    const loadData = async () => {
      try {
        const tripsData = await fetchSavedTrips();
        setSavedTrips(tripsData);
      } catch (err) {
        console.warn('Backend load warning, running in offline fallback:', err);
      }
    };
    loadData();
  }, []);

  // Keyboard Shortcut: Ctrl + Shift + A — DB Console
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setIsDatabaseInspectorOpen(prev => !prev);
        setShowDevShortcutToast(true);
        setTimeout(() => setShowDevShortcutToast(false), 4500);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenConcierge = (interest = 'Bespoke Global Expedition Consultation') => {
    setConciergeInterest(interest);
    setIsConciergeOpen(true);
  };

  const handleHeroExploreWorld = () => {
    const catalogueElem = document.getElementById('catalogue');
    if (catalogueElem) catalogueElem.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeleteTrip = async (id) => {
    await deleteSavedTrip(id);
    setSavedTrips(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#FDFBF7] flex flex-col justify-between selection:bg-[#D4A64A] selection:text-[#050505] antialiased overflow-x-hidden">
      
      {/* Navbar */}
      <Navbar
        onOpenAI={() => setIsAIOpen(true)}
        onOpenSavedTrips={() => setIsSavedTripsOpen(true)}
        savedTripsCount={savedTrips.length}
        onOpenConcierge={() => handleOpenConcierge('General Executive Concierge')}
      />

      {/* Main Experience Flow */}
      <main className="flex-1 w-full flex flex-col">
        {/* Section 1: Cinematic 4K Hero */}
        <section id="hero">
          <CinematicHero3D
            onEnterPlanner={handleHeroExploreWorld}
            onExploreWorld={handleHeroExploreWorld}
          />
        </section>

        {/* Section 2: 8-Stage World Chronicles */}
        <ExpeditionOdysseyStory
          onOpenConcierge={() => handleOpenConcierge('8-Stage Grand Tour Expedition')}
        />

        {/* Section 3: Bespoke Aviation & Superyacht Configurator */}
        <ExpeditionConfigurator
          onOpenConcierge={(summary) => handleOpenConcierge(summary)}
        />

        {/* Section 4: Expedition Dossier Catalogue */}
        <ExpeditionCatalogue
          onPlanTrip={() => {}}
          onOpenConcierge={(destName) => handleOpenConcierge(`Bespoke Itinerary for ${destName}`)}
        />

        {/* Section 5: Head-to-Head Comparator Matrix */}
        <ExpeditionComparatorMatrix
          onOpenConcierge={(destA, destB) => handleOpenConcierge(`Comparative Expedition: ${destA} vs ${destB}`)}
        />
      </main>

      {/* Expedition Booking Modal */}
      <VIPConciergeModal
        isOpen={isConciergeOpen}
        onClose={() => setIsConciergeOpen(false)}
        initialInterest={conciergeInterest}
      />

      {/* Global AI Assistant Modal */}
      <AITravelAssistant
        isOpen={isAIOpen}
        onClose={() => setIsAIOpen(false)}
        onApplyPlan={(trip) => {
          const elem = document.getElementById('catalogue');
          if (elem) elem.scrollIntoView({ behavior: 'smooth' });
        }}
        currentCountryId={selectedCountry?.id || 'japan'}
      />

      {/* Saved Trips Slide-over Drawer */}
      <SavedTripsDrawer
        isOpen={isSavedTripsOpen}
        onClose={() => setIsSavedTripsOpen(false)}
        trips={savedTrips}
        onDeleteTrip={handleDeleteTrip}
        onLoadTrip={(_trip) => {
          const elem = document.getElementById('catalogue');
          if (elem) elem.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Database Access & Management Inspector Modal (Triggered by Ctrl + Shift + A) */}
      <DatabaseInspectorModal
        isOpen={isDatabaseInspectorOpen}
        onClose={() => setIsDatabaseInspectorOpen(false)}
      />

      {/* Dev Environment Active Notification Toast */}
      {showDevShortcutToast && (
        <div className="fixed top-24 right-6 z-50 bg-[#101010] border border-[#D4A64A]/60 rounded-2xl p-4 shadow-[0_0_35px_rgba(212,166,74,0.3)] text-white flex items-center gap-3 backdrop-blur-xl animate-fadeIn">
          <div className="w-8 h-8 rounded-lg bg-[#D4A64A] text-[#050505] flex items-center justify-center font-bold">
            <Database className="w-4 h-4 stroke-[2.4]" />
          </div>
          <div>
            <div className="text-xs font-mono font-bold text-[#F5D58A]">
              DEVELOPMENT & DATABASE ENVIRONMENT ACTIVE
            </div>
            <div className="text-[11px] font-mono text-zinc-400">
              SKYLA AI TRAVELS Console opened via <span className="text-[#D4A64A] font-bold">Ctrl + Shift + A</span>
            </div>
          </div>
        </div>
      )}

      {/* Floating AI Expedition Assistant Trigger */}
      <button
        onClick={() => setIsAIOpen(true)}
        className="fixed bottom-6 right-6 z-40 px-3.5 py-2.5 rounded-full bg-[#0A0A0A]/95 hover:bg-[#141414] border border-[#D4A64A]/60 text-[#D4A64A] shadow-[0_4px_24px_rgba(212,166,74,0.25)] hover:scale-105 active:scale-95 transition-all group flex items-center gap-2.5 backdrop-blur-xl focus:outline-none cursor-pointer"
        title="Open SKYLA AI Travel Assistant"
        aria-label="AI Travel Assistant"
      >
        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#D4A64A] to-[#F5D58A] flex items-center justify-center text-[#050505] shadow-md">
          <Bot className="w-4 h-4 stroke-[2.4]" />
        </div>
        <span className="text-xs font-mono font-bold tracking-wider text-white hidden sm:inline">
          AI TRAVEL ASSISTANT
        </span>
        <span className="w-2 h-2 rounded-full bg-[#D4A64A] animate-pulse" />
      </button>

      {/* Editorial Footer (Deep Black & Metallic Gold) */}
      <Footer />
    </div>
  );
};
