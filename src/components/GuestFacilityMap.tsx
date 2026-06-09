import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Shield, ShieldAlert, Crosshair, Layers, MapPin, Zap } from 'lucide-react';

const GuestFacilityMap = ({ activeCrisis }: { activeCrisis?: any }) => {
  return (
    <div className="flex flex-col items-center w-full h-full gap-6 max-w-7xl mx-auto">
      {/* Emergency Status Banner */}
      {activeCrisis && (
        <div className="w-full bg-error text-on-error rounded-xl p-4 md:p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="bg-white/20 p-3 rounded-full flex-shrink-0 animate-pulse">
              <ShieldAlert className="w-8 h-8 fill-white/20" />
            </div>
            <div>
              <h1 className="font-headline font-black text-2xl tracking-tight uppercase">Evacuate Immediately</h1>
              <p className="font-body text-sm font-medium text-white/90">Follow the marked route to the nearest exit.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 w-full md:w-auto justify-around md:justify-end bg-black/10 px-6 py-3 rounded-lg">
            <div className="flex flex-col items-center">
              <span className="font-headline font-bold text-xl">150 ft</span>
              <span className="font-label text-xs uppercase tracking-wider text-white/80">Distance</span>
            </div>
            <div className="h-8 w-px bg-white/20"></div>
            <div className="flex flex-col items-center">
              <span className="font-headline font-bold text-xl">45 sec</span>
              <span className="font-label text-xs uppercase tracking-wider text-white/80">Est. Time</span>
            </div>
          </div>
        </div>
      )}
      
      {/* Map Container */}
      <div className="w-full flex-1 bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm flex flex-col relative min-h-[400px]">
        {/* Contextual Map Tools */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          <button className="bg-surface/90 backdrop-blur-md text-on-surface p-3 rounded-full shadow-sm hover:bg-surface-container-low transition-colors outline outline-1 outline-outline-variant/20">
            <Crosshair className="w-5 h-5" />
          </button>
          <button className="bg-surface/90 backdrop-blur-md text-on-surface p-3 rounded-full shadow-sm hover:bg-surface-container-low transition-colors outline outline-1 outline-outline-variant/20">
            <Layers className="w-5 h-5" />
          </button>
        </div>
        
        {/* The Map Graphic */}
        <div className="flex-grow w-full relative bg-slate-100 h-full min-h-[300px] flex items-center justify-center p-4 overflow-hidden">
          
          {activeCrisis ? (
            <>
              {/* External blueprint map during crisis */}
              <img 
                alt="Floor plan map" 
                className="w-full h-full object-cover opacity-60 mix-blend-multiply absolute inset-0" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7iOPzgNv53IGH1PiloPqEI2yQhMg4cGQJVi8DwskW0aWcvJmfQut1MlriKvxUDCC8B9QrzLYMCgisBcfJGuLSQwvnnid8A_de2WkC4mFXG47ZSeiF8MhetHaxyMjWHwYaoRee64dEhO05R3bvZfx92-pky_Y_aS54gB0STYsbuRsoIX-OKmG_uUPMDPZeOJapf2Xs0J0gJU0_jD1NFr8oLngJfPHrYuJor_gnMIy7Rgm6kY_QT-epYtqQ81eJrhuVEyZGhRSrTWzA" 
              />
              <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path className="animate-[dash_2s_linear_infinite]" d="M 20 80 L 20 50 L 60 50 L 60 20 L 80 20" fill="none" stroke="#ef4444" strokeDasharray="2,2" strokeWidth="1.5"></path>
                {/* Exit Node */}
                <circle cx="80" cy="20" fill="#22c55e" r="2.5"></circle>
                <path d="M 78 18 L 82 22 M 82 18 L 78 22" stroke="#ffffff" strokeWidth="0.5"></path>
                {/* Current Location Node */}
                <circle cx="20" cy="80" fill="#0f172a" r="2" stroke="#ffffff" strokeWidth="0.5"></circle>
                <circle className="animate-ping" cx="20" cy="80" fill="none" r="3.5" stroke="#0f172a" strokeWidth="0.5"></circle>
              </svg>
            </>
          ) : (
            <svg className="w-full h-full drop-shadow-sm" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
              {/* Premium Informative Floor Plan SVG (Matches User Reference) */}
              {/* Floor base */}
              <rect x="0" y="0" width="100" height="100" fill="#f8fafc" rx="4" />
              
              {/* Top Left Title */}
              <text x="5" y="8" fontSize="4" fontWeight="900" fill="#1e293b">4TH FLOOR</text>
              <text x="5" y="12" fontSize="2.5" fill="#64748b">In case of emergency, use stairs.</text>

              {/* Corridors */}
              <rect x="20" y="55" width="65" height="8" fill="#e2e8f0" rx="1" />
              <rect x="22" y="47" width="8" height="9" fill="#e2e8f0" />
              <rect x="53" y="43" width="8" height="13" fill="#e2e8f0" />
              <rect x="74" y="43" width="8" height="13" fill="#e2e8f0" />
              <rect x="14" y="62" width="7" height="7" fill="#e2e8f0" />
              <rect x="43" y="62" width="7" height="7" fill="#e2e8f0" />
              <rect x="74" y="62" width="7" height="7" fill="#e2e8f0" />
              <rect x="18" y="56" width="4" height="6" fill="#e2e8f0" />
              <rect x="84" y="55" width="10" height="8" fill="#e2e8f0" rx="1" />

              {/* Rooms & Zones */}
              {/* Lounge */}
              <rect x="5" y="18" width="40" height="30" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" rx="2" />
              <text x="25" y="35" fontSize="3.5" fill="#334155" textAnchor="middle" fontWeight="bold">Lounge</text>
              <g transform="translate(22, 23) scale(0.25)" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" />
                <path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                <path d="M4 18v2" />
                <path d="M20 18v2" />
                <path d="M12 4v7" />
              </g>
              <g transform="translate(8, 38) scale(0.25)" fill="none" stroke="#94a3b8" strokeWidth="1.5">
                <path d="M 5 10 L 2 2 M 5 10 L 8 2 M 5 10 L 5 1" />
                <path d="M 2 10 L 8 10 L 7 15 L 3 15 Z" />
              </g>

              {/* Reception */}
              <rect x="5" y="52" width="15" height="15" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" rx="1" />
              <text x="12.5" y="63" fontSize="2.5" fill="#64748b" textAnchor="middle" fontWeight="bold">Reception</text>
              <g transform="translate(10, 54) scale(0.25)" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </g>

              {/* Elevator */}
              <rect x="49" y="24" width="15" height="20" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" rx="2" />
              <text x="56.5" y="41" fontSize="2.5" fill="#64748b" textAnchor="middle" fontWeight="bold">Elevator</text>
              <g transform="translate(53, 27) scale(0.3)">
                <path d="M 8 10 L 8 4 L 5 7 M 8 4 L 11 7" stroke="#94a3b8" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M 16 4 L 16 10 L 13 7 M 16 10 L 19 7" stroke="#94a3b8" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="8" cy="15" r="2" fill="#94a3b8" />
                <path d="M 5 22 L 5 18 C 5 17 6 17 8 17 C 10 17 11 17 11 18 L 11 22" fill="#94a3b8" />
                <circle cx="16" cy="15" r="2" fill="#94a3b8" />
                <path d="M 13 22 L 13 18 C 13 17 14 17 16 17 C 18 17 19 17 19 18 L 19 22" fill="#94a3b8" />
              </g>

              {/* Stairs */}
              <rect x="69" y="24" width="18" height="20" fill="#f0fdf4" stroke="#22c55e" strokeWidth="1" strokeDasharray="1.5,1.5" rx="2" />
              <text x="78" y="41" fontSize="3.5" fill="#16a34a" textAnchor="middle" fontWeight="bold">STAIRS</text>
              <g transform="translate(73.5, 26) scale(0.45)">
                <path d="M 2 22 L 2 18 L 7 18 L 7 13 L 12 13 L 12 8 L 17 8 L 17 3 L 22 3 L 22 22 Z" fill="none" stroke="#22c55e" strokeWidth="1.5" />
                <path d="M 2 13 L 12 3" stroke="#22c55e" strokeWidth="1.5" />
                <path d="M 7 18 L 7 22 M 12 13 L 12 22 M 17 8 L 17 22" stroke="#22c55e" strokeWidth="1" />
              </g>

              {/* Room 401 */}
              <rect x="5" y="68" width="25" height="27" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" rx="2" />
              <text x="17.5" y="85" fontSize="3.5" fill="#334155" textAnchor="middle" fontWeight="bold">Room 401</text>
              <g transform="translate(14.5, 71) scale(0.25)" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9" />
              </g>
              <circle cx="17.5" cy="91" r="2" fill="#0f172a" />

              {/* Room 402 */}
              <rect x="34" y="68" width="25" height="27" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" rx="2" />
              <text x="46.5" y="85" fontSize="3.5" fill="#334155" textAnchor="middle" fontWeight="bold">Room 402</text>
              <g transform="translate(43.5, 71) scale(0.25)" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9" />
              </g>

              {/* Suite */}
              <rect x="63" y="68" width="28" height="27" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" rx="2" />
              <text x="77" y="85" fontSize="3.5" fill="#334155" textAnchor="middle" fontWeight="bold">Suite</text>
              <g transform="translate(74, 71) scale(0.25)" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9" />
              </g>

              {/* Doors */}
              <rect x="15.5" y="67" width="4" height="2" fill="#94a3b8" />
              <rect x="44.5" y="67" width="4" height="2" fill="#94a3b8" />
              <rect x="75.5" y="67" width="4" height="2" fill="#94a3b8" />
              <rect x="24" y="47" width="4" height="2" fill="#94a3b8" />
              <rect x="55" y="43" width="4" height="2" fill="#cbd5e1" />
              <rect x="76" y="43" width="4" height="2" fill="#22c55e" />
              <rect x="19" y="57" width="2" height="4" fill="#cbd5e1" />

              {/* Safety Equipment (Extinguishers & First Aid) */}
              <g transform="translate(37, 49) scale(0.18)">
                <rect x="0" y="0" width="20" height="24" rx="4" fill="#ef4444" />
                <rect x="6" y="8" width="8" height="12" rx="2" fill="#ffffff" />
                <path d="M 8 6 L 12 6 L 12 8 L 8 8 Z" fill="#ffffff" />
                <path d="M 10 4 L 10 6" stroke="#ffffff" strokeWidth="2" />
                <path d="M 14 6 L 16 6 L 16 14" fill="none" stroke="#ffffff" strokeWidth="1.5" />
              </g>
              <g transform="translate(51, 64) scale(0.18)">
                <rect x="0" y="0" width="20" height="24" rx="4" fill="#ef4444" />
                <rect x="6" y="8" width="8" height="12" rx="2" fill="#ffffff" />
                <path d="M 8 6 L 12 6 L 12 8 L 8 8 Z" fill="#ffffff" />
                <path d="M 10 4 L 10 6" stroke="#ffffff" strokeWidth="2" />
                <path d="M 14 6 L 16 6 L 16 14" fill="none" stroke="#ffffff" strokeWidth="1.5" />
              </g>
              <g transform="translate(66, 49) scale(0.18)">
                <rect x="0" y="0" width="20" height="24" rx="4" fill="#ef4444" />
                <rect x="6" y="8" width="8" height="12" rx="2" fill="#ffffff" />
                <path d="M 8 6 L 12 6 L 12 8 L 8 8 Z" fill="#ffffff" />
                <path d="M 10 4 L 10 6" stroke="#ffffff" strokeWidth="2" />
                <path d="M 14 6 L 16 6 L 16 14" fill="none" stroke="#ffffff" strokeWidth="1.5" />
              </g>
              <g transform="translate(86, 54) scale(0.2)">
                <rect x="0" y="0" width="20" height="20" rx="4" fill="#22c55e" />
                <path d="M 10 5 L 10 15 M 5 10 L 15 10" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
              </g>

              {/* Emergency Exit Sign */}
              <g transform="translate(71, 10) scale(0.25)">
                <rect x="0" y="0" width="60" height="25" rx="4" fill="#22c55e" />
                <polygon points="30,25 27,29 33,29" fill="#22c55e" />
                <text x="22" y="11" fontSize="8" fill="#ffffff" fontWeight="bold">EMERGENCY</text>
                <text x="22" y="21" fontSize="8" fill="#ffffff" fontWeight="bold">EXIT</text>
                <path d="M 10 18 L 13 14 L 11 11 L 14 8 M 12 11 L 16 11 L 18 15" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="15" cy="6" r="1.5" fill="#ffffff" />
                <rect x="4" y="4" width="8" height="16" fill="none" stroke="#ffffff" strokeWidth="1.5" />
                <path d="M 4 12 L 2 12 L 2 10 L 5 10" stroke="#ffffff" strokeWidth="1" fill="none" />
              </g>

              {/* Emergency Route (Dashed Path & Arrows) */}
              <path d="M 17.5 66 L 17.5 59 L 76 59 L 76 45" fill="none" stroke="#22c55e" strokeWidth="1" strokeDasharray="2,2" strokeLinecap="round" />
              <polygon points="17.5,63 16,65 19,65" fill="#22c55e" />
              <polygon points="35,59 33,57.5 33,60.5" fill="#22c55e" />
              <polygon points="55,59 53,57.5 53,60.5" fill="#22c55e" />
              <polygon points="76,48 74.5,50 77.5,50" fill="#22c55e" />
            </svg>
          )}
        </div>
        
        {/* Map Legend/Key */}
        <div className="bg-surface px-6 py-4 flex flex-wrap items-center justify-center gap-4 text-center shrink-0 border-t border-outline-variant/10">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-on-surface border-2 border-white"></div>
            <span className="font-label text-[10px] uppercase tracking-wider text-on-surface-variant font-bold">You Are Here</span>
          </div>
          {activeCrisis && (
            <>
              <div className="flex items-center gap-2">
                <div className="w-8 h-1 bg-error border-y border-dashed border-white/50"></div>
                <span className="font-label text-[10px] uppercase tracking-wider text-on-surface-variant font-bold">Evacuation Route</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-tertiary-fixed-dim flex items-center justify-center text-on-tertiary-fixed-variant text-[10px] font-bold">X</div>
                <span className="font-label text-[10px] uppercase tracking-wider text-on-surface-variant font-bold">Nearest Exit</span>
              </div>
            </>
          )}
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes dash {
          to { stroke-dashoffset: -12; }
        }
      `}} />
    </div>
  );
};

export default GuestFacilityMap;
