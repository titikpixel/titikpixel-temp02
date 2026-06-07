"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Clock } from "lucide-react";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="relative z-20 border-b border-zinc-800/80 bg-[#0B0B0C]/80 backdrop-blur-md px-6 md:px-12 py-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/10 transition-transform group-hover:scale-105">
            <Flame className="w-5 h-5 text-black" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight text-white font-mono flex items-center gap-1">
              点 <span className="text-orange-500">TITIK_PIXEL</span>
            </span>
            <span className="text-[9px] font-mono tracking-widest text-zinc-500">MOLECULAR IZAKAYA LAB</span>
          </div>
        </Link>

        {/* Next.js Routing Link Navigation */}
        <nav className="flex flex-wrap items-center justify-center gap-1.5 bg-zinc-900/60 p-1 rounded-2xl md:rounded-full border border-zinc-800/60">
          {[
            { path: "/", label: "[01] THE_GRILL" },
            { path: "/menu", label: "[02] MOLECULAR_MENU" },
            { path: "/origin", label: "[03] HYDRO_ORIGIN" },
            { path: "/reservation", label: "[04] RESERVATION" },
          ].map((item) => {
            const active = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`px-4 py-2 rounded-full font-mono text-[10px] font-bold tracking-wider transition-all duration-300 ${active ? "bg-orange-500 text-black shadow-md" : "text-zinc-400 hover:text-white hover:bg-zinc-800/40"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* System Status */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400">
            <Clock className="w-3.5 h-3.5 text-orange-500 animate-spin" style={{ animationDuration: "6s" }} />
            <span>ACTIVE_CHAMBER: ONLINE</span>
          </div>
        </div>
      </div>
    </header>
  );
}
