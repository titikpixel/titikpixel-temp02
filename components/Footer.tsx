"use client";

import { Flame } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900/80 py-16 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Kolom 1: Logo & Manifesto */}
        <div className="md:col-span-4 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
              <Flame className="w-4 h-4 text-black" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-black tracking-tight text-white font-mono">TITIK_PIXEL.</span>
          </div>
          <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">Kami mendesain ulang esensi kuliner Izakaya tradisional Jepang lewat kacamata ilmu gastronomi laboratorium modern dan teknologi sirkular yang etis.</p>
        </div>

        {/* Kolom 2: Navigasi Cepat */}
        <div className="md:col-span-3 space-y-4 text-xs font-mono">
          <h5 className="text-orange-500 font-bold uppercase tracking-widest">// NAVIGATION</h5>
          <ul className="space-y-2 text-zinc-400">
            <li>
              <a href="/" className="hover:text-white hover:underline">
                01 // THE_GRILL
              </a>
            </li>
            <li>
              <a href="/menu" className="hover:text-white hover:underline">
                02 // MOLECULAR_MENU
              </a>
            </li>
            <li>
              <a href="/origin" className="hover:text-white hover:underline"></a>
            </li>
          </ul>
        </div>

        {/* Kolom 3: Kontak & Jam Operasional */}
        <div className="md:col-span-3 space-y-4 text-xs font-mono">
          <h5 className="text-slate-200 font-bold uppercase tracking-widest">// ACCESS_GRID</h5>
          <p className="text-zinc-500 leading-relaxed">Senopati Cyber Corridor 04, Jakarta Selatan, Indonesia</p>
          <p className="text-zinc-500">Sesi Panggang Privat: 17:00 - 02.00 WIB (Reservasi Diperlukan)</p>
        </div>

        {/* Kolom 4: Status Keamanan Resep */}
        <div className="md:col-span-2 space-y-4 text-xs font-mono">
          <h5 className="text-slate-200 font-bold uppercase tracking-widest font-medium">// SYSTEM_STATUS</h5>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-green-500/10 border border-green-500/20 text-green-400 text-[10px]">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
            UMAMI_CORE_SECURE
          </div>
        </div>
      </div>

      {/* Garis Hak Cipta */}
      <div className="max-w-7xl mx-auto border-t border-zinc-900 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] font-mono text-zinc-600">
        <p>© {new Date().getFullYear()} UMAMI_GRID INC. ALL RECIPES ENCRYPTED UNDER LIC. 48B.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition-colors">
            CARBON_DISCLOSURE_STATEMENT
          </a>
          <a href="#" className="hover:text-white transition-colors">
            MOLECULAR_COMPLIANCE
          </a>
        </div>
      </div>
    </footer>
  );
}
