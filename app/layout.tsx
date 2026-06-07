import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "TITIK_PIXEL | Template 02",
  description: "Futuristic molecular Izakaya & sustainable charcoal grill laboratory.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className="scroll-smooth">
      <body className="bg-[#0B0B0C] text-slate-100 min-h-screen flex flex-col justify-between overflow-x-hidden antialiased selection:bg-orange-500/20 selection:text-orange-400">
        {/* Background ambient lighting effects */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] rounded-full bg-orange-950/15 blur-[120px]" />
          <div className="absolute top-1/2 right-10 w-[450px] h-[450px] rounded-full bg-orange-950/5 blur-[140px]" />
        </div>

        <div className="relative z-10 flex flex-col min-h-screen justify-between">
          <Header />
          <main className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-12 py-10 relative z-10">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
