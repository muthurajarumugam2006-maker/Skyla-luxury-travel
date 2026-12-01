import React, { useState } from 'react';
import { sendAIChat } from '../../services/api';
import { formatINR } from '../../utils/currency';
import {
  Sparkles, Send, Bot, User, X, ArrowRight, ShieldCheck,
  CheckCircle2, AlertTriangle, Compass, RefreshCw
} from 'lucide-react';

const QUICK_PROMPTS = [
  "I have 5 days in Japan from India, luxury travel, love food and authentic culture.",
  "Plan 3 days in Switzerland focusing on private alpine rail and panoramic lakes.",
  "Weekend in Rome for a couple, interested in private tours and Michelin dining.",
  "7 days in Iceland exploring private glaciers, geothermal springs and aurora."
];

export const AITravelAssistant = ({
  isOpen,
  onClose,
  onApplyPlan,
  currentCountryId = 'japan'
}) => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Welcome to **SKYLA AI TRAVELS**. I am your personal AI travel co-pilot. Tell me where you wish to journey, your trip duration, departure origin, and travel preferences, and I will validate feasibility, curate sovereign itineraries, and calculate your complete expedition investment.",
      actions: QUICK_PROMPTS
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || isLoading) return;

    const newMessages = [...messages, { role: 'user', content: query }];
    setMessages(newMessages);
    setInputMessage('');
    setIsLoading(true);

    try {
      const historyPayload = newMessages.map(m => ({ role: m.role, content: m.content }));
      const response = await sendAIChat(query, historyPayload, currentCountryId);

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: response.reply,
          actions: response.suggested_actions,
          trip: response.recommended_trip,
          attribution: response.source_attribution
        }
      ]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: "I apologize, I encountered a temporary network delay. However, our deterministic planning engine is fully operational — please use the Travel Planner section below."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#101010] rounded-3xl w-full max-w-3xl h-[85vh] flex flex-col justify-between overflow-hidden shadow-2xl border border-[#D4A64A]/40">
        {/* Header */}
        <div className="p-5 border-b border-[#D4A64A]/20 flex justify-between items-center bg-[#050505]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#D4A64A] to-[#F5D58A] flex items-center justify-center text-[#050505] shadow-md font-bold">
              <Bot className="w-5 h-5 stroke-[2.4]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-lg font-bold text-[#FDFBF7]">SKYLA AI Travel Assistant</h3>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#D4A64A]/15 text-[#F5D58A] border border-[#D4A64A]/40 flex items-center gap-1 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4A64A] animate-pulse" />
                  STATUS: ONLINE
                </span>
              </div>
              <p className="text-xs text-[#E8D8B8]/80 font-light">
                Enterprise Co-Pilot • Ready to Architect Your Journey
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-[#101010] hover:bg-[#1A1A1A] text-[#FDFBF7] border border-[#D4A64A]/30 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-lg bg-[#D4A64A]/10 border border-[#D4A64A]/30 flex items-center justify-center text-[#D4A64A] shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-[85%] rounded-2xl p-4.5 space-y-3 ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] text-[#050505] font-semibold text-sm rounded-tr-none shadow-md'
                  : 'bg-[#050505] border border-[#D4A64A]/25 text-[#FDFBF7] text-xs sm:text-sm font-light rounded-tl-none'
              }`}>
                {/* Content with markdown-like parsing */}
                <div className="whitespace-pre-wrap leading-relaxed space-y-2">
                  {msg.content}
                </div>

                {/* If Assistant Generated an Actionable Itinerary */}
                {msg.trip && (
                  <div className="mt-3 p-3.5 rounded-xl bg-[#101010] border border-[#D4A64A]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-mono uppercase text-[#D4A64A] font-semibold">
                        Optimized Candidate Generated
                      </div>
                      <div className="text-sm font-bold text-[#FDFBF7] mt-0.5">
                        {msg.trip.duration_days} Days in {msg.trip.country_name} ({formatINR(msg.trip.total_cost_usd || 3200)})
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        onApplyPlan(msg.trip);
                        onClose();
                      }}
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] text-[#050505] text-xs font-bold flex items-center gap-1.5 hover:opacity-95 shadow-md shrink-0 cursor-pointer"
                    >
                      <span>Load into Planner</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Attribution Source */}
                {msg.attribution && (
                  <div className="text-[10px] text-[#E8D8B8]/70 font-mono flex items-center gap-1 pt-1 border-t border-[#D4A64A]/10">
                    <ShieldCheck className="w-3 h-3 text-[#D4A64A]" />
                    <span>{msg.attribution}</span>
                  </div>
                )}

                {/* Suggested Action Prompts */}
                {msg.actions && msg.actions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {msg.actions.map((act, aIdx) => (
                      <button
                        key={aIdx}
                        onClick={() => handleSendMessage(act)}
                        className="text-[11px] px-3 py-1.5 rounded-lg bg-[#101010] hover:bg-[#1A1A1A] text-[#F5D58A] border border-[#D4A64A]/30 hover:border-[#D4A64A] transition-all text-left cursor-pointer"
                      >
                        {act}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-[#101010] border border-[#D4A64A]/30 flex items-center justify-center text-[#D4A64A] shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3 text-xs text-[#D4A64A] font-mono animate-pulse">
              <Bot className="w-4 h-4" />
              <span>SKYLA AI Travel Assistant is synthesizing route matrix & calculating INR estimates...</span>
            </div>
          )}
        </div>

        {/* Input Footer */}
        <div className="p-4 border-t border-[#D4A64A]/20 bg-[#050505] flex items-center gap-3">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="e.g. 5 days in Japan with partner, luxury travel, interested in nature and food..."
            className="flex-1 px-4 py-3 rounded-xl bg-[#101010] border border-[#D4A64A]/30 text-xs sm:text-sm text-[#FDFBF7] placeholder:text-[#E8D8B8]/40 focus:outline-none focus:border-[#D4A64A]"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputMessage.trim() || isLoading}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#D4A64A] to-[#F5D58A] text-[#050505] font-bold text-xs sm:text-sm flex items-center gap-2 hover:opacity-95 disabled:opacity-50 transition-all shadow-md shrink-0 cursor-pointer"
          >
            <span>Ask AI</span>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
