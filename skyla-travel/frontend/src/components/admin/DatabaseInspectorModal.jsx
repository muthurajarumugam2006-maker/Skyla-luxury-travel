import React, { useState, useEffect } from 'react';
import { Database, Table, Search, X, Shield, RefreshCw, CheckCircle, FileText, Lock, KeyRound } from 'lucide-react';
import { fetchDatabaseInspector } from '../../services/api';

export const DatabaseInspectorModal = ({ isOpen, onClose }) => {
  const [data, setData] = useState(null);
  const [activeTable, setActiveTable] = useState('countries');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  const ADMIN_PASSWORDS = ['admin', 'skyla2026', 'admin123', 'skyla@admin'];

  const handleLogin = (e) => {
    e.preventDefault();
    if (ADMIN_PASSWORDS.includes(passwordInput.trim().toLowerCase()) || ADMIN_PASSWORDS.includes(passwordInput.trim())) {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid Admin Password. Access Denied.');
    }
  };

  const loadData = async () => {
    setIsLoading(true);
    try {
      const res = await fetchDatabaseInspector('all');
      setData(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && isAuthenticated) {
      loadData();
    }
  }, [isOpen, isAuthenticated]);

  if (!isOpen) return null;

  // Admin Password Gate
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fadeIn">
        <div className="relative w-full max-w-md bg-[#0A0A0A] border border-[#D4A64A]/40 rounded-3xl p-8 shadow-[0_0_50px_rgba(212,166,74,0.25)] text-white">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center space-y-3 mb-6">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-[#D4A64A] to-[#F5D58A] flex items-center justify-center text-[#050505] shadow-lg">
              <Lock className="w-7 h-7 stroke-[2.2]" />
            </div>
            <h3 className="font-serif text-2xl font-bold tracking-wide text-[#FDFBF7]">
              ADMIN CONSOLE ACCESS
            </h3>
            <p className="text-xs font-mono text-[#D4A64A]">
              SKYLA AI TRAVELS • MONGODB SECURITY GATE
            </p>
            <p className="text-xs text-zinc-400 font-light">
              Enter the authorized administrator password to view database records, client bookings, and API telemetry.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                Admin Security Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    setAuthError('');
                  }}
                  placeholder="Enter admin password (e.g. admin or skyla2026)"
                  className="w-full px-4 py-3 pl-11 rounded-xl bg-[#050505] border border-[#D4A64A]/40 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#D4A64A] transition-all"
                  autoFocus
                />
                <KeyRound className="w-4 h-4 text-[#D4A64A] absolute left-3.5 top-3.5" />
              </div>
              {authError && (
                <p className="text-xs font-mono text-red-400 mt-2 flex items-center gap-1.5">
                  <span>⚠</span> {authError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D4A64A] via-[#F5D58A] to-[#D4A64A] text-[#050505] font-bold text-xs font-mono uppercase tracking-wider shadow-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer"
            >
              UNLOCK DATABASE CONSOLE
            </button>

            <div className="text-center pt-2">
              <span className="text-[11px] font-mono text-zinc-500">
                Default Access Password: <strong className="text-[#D4A64A]">admin</strong> or <strong className="text-[#D4A64A]">skyla2026</strong>
              </span>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const currentRecords = data?.records?.[activeTable] || [];
  const filteredRecords = currentRecords.filter((rec) =>
    JSON.stringify(rec).toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tableKeys = [
    { id: 'countries', label: 'Countries Collection', count: data?.tables_summary?.countries ?? '-' },
    { id: 'cities', label: 'Cities Collection', count: data?.tables_summary?.cities ?? '-' },
    { id: 'attractions', label: 'Attractions Collection', count: data?.tables_summary?.attractions ?? '-' },
    { id: 'accommodations', label: 'Hotels Collection', count: data?.tables_summary?.accommodations ?? '-' },
    { id: 'food_options', label: 'Dining Collection', count: data?.tables_summary?.food_options ?? '-' },
    { id: 'transport_options', label: 'Transit Collection', count: data?.tables_summary?.transport_options ?? '-' },
    { id: 'saved_trips', label: 'Saved Trips Collection', count: data?.tables_summary?.saved_trips ?? '-' },
    { id: 'bookings', label: 'Client Bookings Collection', count: data?.tables_summary?.bookings ?? '-' },
  ];

  const columns = currentRecords.length > 0 ? Object.keys(currentRecords[0]) : [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-5xl h-[88vh] bg-[#0A0A0A] border border-[#D4A64A]/40 rounded-2xl shadow-[0_0_50px_rgba(212,166,74,0.15)] flex flex-col overflow-hidden text-white">
        
        {/* Top Header */}
        <div className="p-5 border-b border-[#D4A64A]/20 bg-[#050505] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#D4A64A] to-[#F5D58A] text-[#050505] flex items-center justify-center font-bold shadow-md">
              <Database className="w-5 h-5 stroke-[2.4]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-lg font-bold text-white tracking-wide">
                  SKYLA AI TRAVELS <span className="text-[#D4A64A]">// MONGODB DATABASE MANAGEMENT CONSOLE</span>
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#D4A64A]/10 border border-[#D4A64A]/30 text-[#F5D58A]">
                  CTRL + SHIFT + A
                </span>
              </div>
              <p className="text-xs font-mono text-zinc-400">
                Connected to <span className="text-white font-semibold">MongoDB (skyla_travels database)</span> • Read-Only Collection & Document Inspection
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={loadData}
              disabled={isLoading}
              className="p-2 rounded-lg bg-[#141414] hover:bg-[#1E1E1E] border border-white/10 text-zinc-300 hover:text-[#D4A64A] transition-all cursor-pointer"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-[#141414] hover:bg-[#1E1E1E] border border-white/10 text-zinc-300 hover:text-white transition-all cursor-pointer"
              title="Close Console"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Database Status Ribbon */}
        <div className="bg-[#101010] px-5 py-2.5 border-b border-[#D4A64A]/15 flex items-center justify-between text-xs font-mono text-zinc-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>MONGODB CONNECTION ACTIVE</span>
            </span>
            <span>STORAGE ENGINE: <strong className="text-white">MONGODB DOCUMENT STORE (CRUD)</strong></span>
          </div>
          <span className="text-[11px] text-zinc-500">
            Secure Developer Access • Non-Destructive Inspection
          </span>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* Left Table Selector Sidebar */}
          <div className="w-full md:w-64 bg-[#070707] border-r border-[#D4A64A]/15 p-3 flex md:flex-col gap-1.5 overflow-x-auto md:overflow-y-auto">
            <span className="text-[10px] font-mono uppercase text-[#D4A64A] tracking-wider px-2 py-1 font-bold hidden md:block">
              MONGODB COLLECTIONS:
            </span>
            {tableKeys.map((tbl) => (
              <button
                key={tbl.id}
                onClick={() => {
                  setActiveTable(tbl.id);
                  setSearchQuery('');
                }}
                className={`w-full px-3 py-2.5 rounded-xl text-left text-xs font-mono transition-all flex items-center justify-between cursor-pointer border ${
                  activeTable === tbl.id
                    ? 'bg-gradient-to-r from-[#D4A64A]/20 to-transparent border-[#D4A64A]/60 text-white font-bold'
                    : 'bg-transparent border-transparent text-zinc-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <Table className="w-3.5 h-3.5 text-[#D4A64A] shrink-0" />
                  <span className="truncate">{tbl.label}</span>
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/60 border border-white/10 text-[#F5D58A] shrink-0">
                  {tbl.count}
                </span>
              </button>
            ))}
          </div>

          {/* Right Records View */}
          <div className="flex-1 flex flex-col bg-[#050505] overflow-hidden">
            
            {/* Search Filter Bar */}
            <div className="p-3 border-b border-white/5 flex items-center justify-between gap-4">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Search documents in ${activeTable} collection...`}
                  className="w-full bg-[#121212] border border-white/10 focus:border-[#D4A64A] rounded-xl pl-9 pr-3 py-2 text-xs font-mono text-white placeholder-zinc-500 focus:outline-none transition-colors"
                />
              </div>
              <span className="text-xs font-mono text-zinc-500 whitespace-nowrap">
                Showing <strong className="text-[#D4A64A]">{filteredRecords.length}</strong> documents
              </span>
            </div>

            {/* Table View */}
            <div className="flex-1 overflow-auto p-3">
              {filteredRecords.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-zinc-500 text-xs font-mono">
                  <FileText className="w-8 h-8 stroke-1 mb-2 opacity-50" />
                  <span>No documents found matching query</span>
                </div>
              ) : (
                <div className="border border-white/10 rounded-xl overflow-hidden bg-[#0A0A0A]">
                  <table className="w-full text-left text-xs font-mono border-collapse">
                    <thead>
                      <tr className="bg-[#121212] border-b border-[#D4A64A]/20 text-[#F5D58A]">
                        {columns.map((col) => (
                          <th key={col} className="p-3 uppercase font-semibold text-[11px] tracking-wider whitespace-nowrap">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredRecords.map((row, idx) => (
                        <tr key={idx} className="hover:bg-white/[0.03] transition-colors">
                          {columns.map((col) => {
                            const val = row[col];
                            const isPrice = col.includes('inr');
                            return (
                              <td key={col} className={`p-3 whitespace-nowrap text-zinc-300 ${isPrice ? 'text-[#D4A64A] font-bold' : ''}`}>
                                {isPrice ? `₹${Number(val).toLocaleString('en-IN')}` : String(val !== null && typeof val === 'object' ? JSON.stringify(val) : (val ?? ''))}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="p-3 bg-[#050505] border-t border-[#D4A64A]/20 flex items-center justify-between text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-2 text-zinc-400">
            <Shield className="w-3.5 h-3.5 text-[#D4A64A]" />
            <span>SKYLA AI TRAVELS MongoDB Console • Safe Read-Only Mode</span>
          </div>
          <span className="text-zinc-500">
            Press <kbd className="px-1.5 py-0.5 bg-black border border-white/20 rounded text-[#F5D58A]">Esc</kbd> or <kbd className="px-1.5 py-0.5 bg-black border border-white/20 rounded text-[#F5D58A]">Ctrl+Shift+A</kbd> to close
          </span>
        </div>

      </div>
    </div>
  );
};
