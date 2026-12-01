import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Calendar, Phone, Mail, User, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../../utils/soundEngine';
import { createBooking } from '../../services/api';

export const VIPConciergeModal = ({
  isOpen,
  onClose,
  initialInterest = 'Bespoke Global Expedition Consultation'
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [transitMode, setTransitMode] = useState('Gulfstream G700 Private Charter');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName || !email) return;

    sound.playChime();
    const code = `SKYLA-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmationCode(code);
    setIsSubmitted(true);

    // Save directly to MongoDB bookings collection
    try {
      await createBooking({
        fullName,
        email,
        phone,
        preferredDate,
        transitMode,
        notes,
        confirmationCode: code,
        destination: initialInterest
      });
    } catch (err) {
      console.warn('Booking insertion error:', err);
    }

    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#D4A64A', '#F5D58A', '#FFFFFF']
      });
    } catch {
      // Confetti fallback
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-xl bg-[#0A0A0A] border border-[#D4A64A]/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(212,166,74,0.2)] overflow-hidden max-h-[95vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4A64A]/10 border border-[#D4A64A]/30 text-[#D4A64A] text-[10px] font-mono tracking-widest uppercase mb-3 font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>EXPEDITION RESERVATION // SKYLA BESPOKE TRAVEL</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif font-black text-white uppercase tracking-tight">
              BOOK YOUR <span className="text-[#D4A64A]">EXPEDITION</span>
            </h2>
            <p className="text-xs text-zinc-400 font-light mt-1">
              Direct private consultation with our Senior Expedition Architect. Encrypted and strictly confidential.
            </p>

            {initialInterest && (
              <div className="mt-4 p-3 rounded-xl bg-white/[0.03] border border-[#D4A64A]/25 text-xs font-mono text-[#F5D58A]">
                EXPEDITION FOCUS: <span className="text-white font-bold">{initialInterest}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider block mb-1">
                  FULL NAME / PRINCIPAL
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Vikramaditya Singhania"
                    className="w-full bg-[#121212] border border-white/10 focus:border-[#D4A64A] rounded-xl pl-9 pr-4 py-2.5 text-xs font-mono text-white placeholder-zinc-600 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider block mb-1">
                    CONFIDENTIAL EMAIL
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="principal@familyoffice.in"
                      className="w-full bg-[#121212] border border-white/10 focus:border-[#D4A64A] rounded-xl pl-9 pr-4 py-2.5 text-xs font-mono text-white placeholder-zinc-600 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider block mb-1">
                    TELEPHONE / WHATSAPP (INDIA / INT'L)
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98200 12345"
                      className="w-full bg-[#121212] border border-white/10 focus:border-[#D4A64A] rounded-xl pl-9 pr-4 py-2.5 text-xs font-mono text-white placeholder-zinc-600 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider block mb-1">
                    ESTIMATED TRAVEL WINDOW
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-[#121212] border border-white/10 focus:border-[#D4A64A] rounded-xl pl-9 pr-4 py-2.5 text-xs font-mono text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider block mb-1">
                    PREFERRED TRANSIT CLASS
                  </label>
                  <select
                    value={transitMode}
                    onChange={(e) => setTransitMode(e.target.value)}
                    className="w-full bg-[#121212] border border-white/10 focus:border-[#D4A64A] rounded-xl px-3 py-2.5 text-xs font-mono text-white focus:outline-none"
                  >
                    <option value="Gulfstream G700 Private Charter">Gulfstream G700 Ultra Long-Range (₹32 Lakh+)</option>
                    <option value="Dassault Falcon 10X Presidential">Dassault Falcon 10X Presidential (₹28 Lakh+)</option>
                    <option value="Airbus ACJ220 Sky Suite">Airbus ACJ220 Sky Suite (₹35 Lakh+)</option>
                    <option value="Lürssen 110m Superyacht">Lürssen 110m Superyacht Charter (₹85 Lakh+)</option>
                    <option value="Commercial First Class (Emirates/Air France)">Commercial First Class Suite (₹8.5 Lakh+)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider block mb-1">
                  BESPOKE PROTOCOLS / EXPEDITION PREFERENCES
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Private chef dietary requirements, tarmac arrival, five-star heritage suites..."
                  className="w-full bg-[#121212] border border-white/10 focus:border-[#D4A64A] rounded-xl p-3 text-xs font-mono text-white placeholder-zinc-600 focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D4A64A] via-[#F5D58A] to-[#D4A64A] hover:brightness-110 text-[#050505] font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(212,166,74,0.3)] transition-all cursor-pointer active:scale-95"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>CONFIRM RESERVATION</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-6 text-center animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-[#D4A64A]/10 border border-[#D4A64A] text-[#D4A64A] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-serif font-black text-white uppercase tracking-tight">
              RESERVATION CONFIRMED
            </h3>
            <p className="text-xs text-zinc-300 font-light mt-2 max-w-md mx-auto">
              Your expedition brief has been registered in our reservation system. Our Senior Concierge will deliver an encrypted itinerary breakdown within 2 hours.
            </p>

            <div className="my-6 p-4 rounded-2xl bg-[#141414] border border-[#D4A64A]/30 inline-block">
              <span className="text-[10px] font-mono uppercase text-zinc-400 block font-bold">
                RESERVATION REFERENCE CODE
              </span>
              <span className="text-xl font-mono text-[#F5D58A] font-bold tracking-widest mt-1 block">
                {confirmationCode}
              </span>
            </div>

            <div>
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-xl border border-[#D4A64A]/40 bg-[#121212] hover:bg-[#1A1A1A] text-xs font-mono text-[#F5D58A] transition-all cursor-pointer font-bold"
              >
                CLOSE CONSOLE
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
