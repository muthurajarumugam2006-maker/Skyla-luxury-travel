import React from 'react';
import { X, Calendar, Users, Trash2, ArrowRight, Download, Compass } from 'lucide-react';
import { formatINR } from '../../utils/currency';

export const SavedTripsDrawer = ({
  isOpen,
  onClose,
  trips = [],
  onDeleteTrip,
  onLoadTrip
}) => {
  if (!isOpen) return null;

  const handleExportJSON = (trip) => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(trip, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${trip.trip_name.replace(/\s+/g, '_')}_SKYLA_Itinerary.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/85 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md h-full bg-[#0A0A0A] border-l border-[#D4A64A]/30 flex flex-col justify-between shadow-[0_0_50px_rgba(0,0,0,0.9)]">
        {/* Header */}
        <div className="p-6 border-b border-[#D4A64A]/20 flex justify-between items-center bg-[#050505]">
          <div>
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#D4A64A]" />
              <h3 className="font-serif text-xl font-bold text-white">Saved Expeditions</h3>
            </div>
            <p className="text-xs text-zinc-400 font-light mt-0.5">
              {trips.length} Saved Travel Plans
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Trips List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {trips.length === 0 ? (
            <div className="text-center py-20 space-y-3">
              <Compass className="w-10 h-10 text-zinc-600 mx-auto" />
              <div className="text-sm font-serif text-white">No Expeditions Saved Yet</div>
              <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                Generate an itinerary in the planner and click "Save Itinerary" to store it here with full INR breakdown.
              </p>
            </div>
          ) : (
            trips.map(trip => (
              <div
                key={trip.id}
                className="p-5 rounded-2xl bg-[#121212] border border-[#D4A64A]/20 hover:border-[#D4A64A]/60 transition-all space-y-3 shadow-lg"
              >
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-[#D4A64A] font-bold">
                      {trip.destination_country}
                    </span>
                    <h4 className="font-serif text-base font-bold text-white">
                      {trip.trip_name}
                    </h4>
                  </div>
                  <button
                    onClick={() => onDeleteTrip(trip.id)}
                    className="text-zinc-500 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                    title="Delete trip"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2 text-[11px] text-zinc-300 font-mono py-2 border-y border-white/5">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#D4A64A]" />
                    <span>{trip.duration_days}d</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#D4A64A]" />
                    <span>{trip.travelers} Pax</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#F5D58A] font-bold">
                    <span>{formatINR(trip.total_budget_usd)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => {
                      onLoadTrip(trip);
                      onClose();
                    }}
                    className="flex-1 py-2 rounded-lg bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] text-[#050505] text-xs font-bold flex items-center justify-center gap-1.5 hover:brightness-110 shadow-sm cursor-pointer"
                  >
                    <span>Open in Planner</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleExportJSON(trip)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white text-xs border border-white/10 cursor-pointer"
                    title="Export as JSON"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 bg-[#050505] border-t border-[#D4A64A]/20 text-center text-xs font-mono text-zinc-500">
          SKYLA AI TRAVELS • All amounts in Indian Rupees (₹)
        </div>
      </div>
    </div>
  );
};
