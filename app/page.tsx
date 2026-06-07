"use client";

import { useState } from "react";
import { Wind, ChevronRight, Layers, Dna, Thermometer, Flame, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SkewerType {
  id: string;
  name: string;
  jpName: string;
  description: string;
  glutamateDensity: string;
  maillardIndex: string;
  moistureRetention: string;
  phenolicCompound: string;
  pairing: string;
  tempRequired: number;
  infusionTime: string;
  unsplashUrl: string;
}

const SKEWER_TEMPLATES: SkewerType[] = [
  {
    id: "wagyu-cube",
    name: "A5 Wagyu Truffle Cube",
    jpName: "A5和牛トリュフ",
    description: "Potongan daging sapi A5 Miyazaki premium yang diinjeksi dengan minyak truffle hitam molekular, menghasilkan tekstur meleleh instan saat bersentuhan dengan bara.",
    glutamateDensity: "1,420 mg / 100g",
    maillardIndex: "8.9 / 10.0 [Intense]",
    moistureRetention: "74% [Ultra-Juicy Core]",
    phenolicCompound: "Guaiacol // 14 ppm",
    pairing: "Shisui Oak Sake // Batch 09",
    tempRequired: 420,
    infusionTime: "180s Rapid",
    unsplashUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "shiitake-glaze",
    name: "Smoked Shiitake Koji",
    jpName: "椎茸麹焼き",
    description: "Jamur shiitake organik yang difermentasi dengan ragi Koji selama 48 jam, dipanggang lambat dengan glasir kedelai kelapa manis untuk mengekstraksi asam amino alami.",
    glutamateDensity: "2,110 mg / 100g",
    maillardIndex: "6.4 / 10.0 [Caramelized]",
    moistureRetention: "58% [Chewy Fibrous]",
    phenolicCompound: "Syringol // 28 ppm",
    pairing: "Enzyme Ginger Highball",
    tempRequired: 340,
    infusionTime: "300s Slow",
    unsplashUrl: "https://images.unsplash.com/photo-1771308457245-36bda18c21d9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "tsukune-caviar",
    name: "Tsukune Yuzu Caviar",
    jpName: "つくね柚子キャビア",
    description: "Sate bola daging ayam cincang asap tradisional dengan kuning telur puyuh molekular dan butiran mutiara kaviar jeruk yuzu yang meletup segar di mulut.",
    glutamateDensity: "980 mg / 100g",
    maillardIndex: "7.8 / 10.0 [Crisp Skin]",
    moistureRetention: "68% [Tender Bounds]",
    phenolicCompound: "Eugenol // 8 ppm",
    pairing: "Ultraviolet Matcha Brew",
    tempRequired: 380,
    infusionTime: "240s Pulse",
    unsplashUrl: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=600&auto=format&fit=crop",
  },
];

export default function Page() {
  const [selectedSkewer, setSelectedSkewer] = useState<SkewerType>(SKEWER_TEMPLATES[0]);

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-mono text-orange-400 font-bold tracking-widest shadow-[0_0_15px_rgba(249,115,22,0.2)]"
          >
            <Flame className="w-3.5 h-3.5 animate-pulse text-orange-500" />
            <span>HEATING_MODULE_SYS_V2</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white font-mono leading-[1.1]">
            Thermal Precision <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-500 to-amber-500 drop-shadow-lg">Charcoal System.</span>
          </h1>

          <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-xl font-light">
            Sistem pemanggang khusus kami mengintegrasikan elemen sensor inframerah dengan radiasi arang kelapa berkelanjutan. Desain ruang tertutup memicu tekanan konveksi mikro guna mengunci rasa gurih asli daging pada tingkat seluler.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="px-5 py-3 bg-zinc-900/60 backdrop-blur-sm border border-zinc-800/80 rounded-xl font-mono text-xs text-zinc-300 flex items-center gap-3 shadow-xl hover:shadow-2xl transition-shadow"
            >
              <div className="p-2 bg-orange-500/10 rounded-lg">
                <Thermometer className="w-4 h-4 text-orange-500" />
              </div>
              <div>
                <div className="text-[10px] text-zinc-500">CONTROL</div>
                <div className="font-bold text-white">Constant Temp</div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="px-5 py-3 bg-zinc-900/60 backdrop-blur-sm border border-zinc-800/80 rounded-xl font-mono text-xs text-zinc-300 flex items-center gap-3 shadow-xl hover:shadow-2xl transition-shadow"
            >
              <div className="p-2 bg-amber-500/10 rounded-lg">
                <Wind className="w-4 h-4 text-amber-500" />
              </div>
              <div>
                <div className="text-[10px] text-zinc-500">DIFFUSION</div>
                <div className="font-bold text-white">Aerosol Flavor</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Chamber Diagram Redesigned */}
        <div className="lg:col-span-5 relative group">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="border border-zinc-800/80 rounded-[2rem] p-8 bg-zinc-950/40 backdrop-blur-xl shadow-2xl relative overflow-hidden group-hover:shadow-[0_0_40px_rgba(249,115,22,0.1)] transition-shadow duration-500"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-orange-500/20 transition-colors duration-700" />

            <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 border-b border-zinc-800/80 pb-4 mb-6">
              <span className="flex items-center gap-2">
                <Activity className="w-3 h-3 text-zinc-400" /> CHAMBER_DIAGRAM // S-01
              </span>
              <span className="text-green-400 bg-green-400/10 px-2 py-0.5 rounded border border-green-400/20 animate-pulse">OPTIMAL</span>
            </div>

            <div className="h-56 rounded-2xl bg-zinc-950/80 border border-zinc-800/50 flex flex-col justify-between p-6 relative overflow-hidden group-hover:border-orange-500/30 transition-colors duration-500">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#3f3f4620_1px,transparent_1px),linear-gradient(to_bottom,#3f3f4620_1px,transparent_1px)] bg-[size:16px_16px]" />

              <div className="absolute inset-0 bg-gradient-to-t from-orange-500/5 to-transparent" />

              <div className="relative z-10 w-full h-full flex flex-col justify-between font-mono text-[10px]">
                <div className="flex justify-between items-start">
                  <div className="space-y-1.5">
                    <p className="text-orange-400 font-bold text-xs">1. INTENSE SEAR ZONE</p>
                    <p className="text-zinc-500">Direct IR radiation 380°C - 420°C</p>
                  </div>
                  <span className="px-2 py-1 rounded bg-orange-500/10 border border-orange-500/20 text-orange-400 shadow-[0_0_10px_rgba(249,115,22,0.1)]">STAGE_A</span>
                </div>

                <div className="flex-1 flex items-center justify-center">
                  <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent relative">
                    <motion.div
                      animate={{ x: ["0%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute top-1/2 -translate-y-1/2 left-0 w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_10px_#f97316]"
                    />
                  </div>
                </div>

                <div className="flex justify-between items-end">
                  <div className="space-y-1.5">
                    <p className="text-amber-400 font-bold text-xs">2. KOJI FERMENT REACTION</p>
                    <p className="text-zinc-500">Enzymatic Maillard acceleration</p>
                  </div>
                  <span className="px-2 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400">STAGE_B</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4 text-xs font-mono mt-6">
              <div className="flex-1 p-4 bg-zinc-900/50 border border-zinc-800/80 rounded-xl">
                <div className="text-[10px] text-zinc-500">HEAT TRANSFER</div>
                <div className="text-slate-200 font-bold mt-1 text-sm">Convective</div>
              </div>
              <div className="flex-1 p-4 bg-zinc-900/50 border border-zinc-800/80 rounded-xl">
                <div className="text-[10px] text-zinc-500">AIR PRESSURE</div>
                <div className="text-slate-200 font-bold mt-1 text-sm">1.2 atm Micro</div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Interactive Section */}
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }} className="space-y-10 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-zinc-800/50">
          <div className="max-w-2xl">
            <h3 className="text-2xl md:text-3xl font-bold font-mono text-white tracking-tight flex items-center gap-3">
              <div className="p-2 bg-orange-500/10 rounded-lg">
                <Layers className="w-6 h-6 text-orange-500" />
              </div>
              MOLECULAR READOUTS
            </h3>
            <p className="text-sm text-zinc-400 mt-4 leading-relaxed">Eksplorasi katalog sate premium kami. Pilih menu di bawah ini untuk mengamati profil kimia organik, kelembapan inti, serta indeks reaksi Maillard secara real-time.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 min-h-[650px]">
          {/* Left Panel: List */}
          <div className="xl:col-span-4 flex flex-col gap-4">
            {SKEWER_TEMPLATES.map((item) => {
              const isSelected = selectedSkewer.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedSkewer(item)}
                  className={`relative p-6 rounded-[2rem] border text-left transition-all duration-500 flex items-center justify-between group focus:outline-none overflow-hidden ${
                    isSelected ? "border-orange-500/50 bg-gradient-to-br from-orange-500/10 to-zinc-900/50 shadow-lg shadow-orange-500/5" : "border-zinc-800/40 bg-zinc-900/20 hover:border-zinc-700/60 hover:bg-zinc-800/40"
                  }`}
                >
                  {isSelected && (
                    <motion.div layoutId="active-skewer" className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent pointer-events-none" initial={false} transition={{ type: "spring", stiffness: 300, damping: 30 }} />
                  )}
                  <div className="relative z-10 space-y-2">
                    <span className={`text-[10px] font-mono tracking-widest uppercase font-semibold ${isSelected ? "text-orange-400" : "text-zinc-500"}`}>{item.jpName}</span>
                    <h3 className={`text-lg font-mono font-bold tracking-tight ${isSelected ? "text-white" : "text-zinc-300"}`}>{item.name}</h3>
                  </div>
                  <div
                    className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isSelected ? "bg-orange-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.4)] rotate-0" : "bg-zinc-800/80 text-zinc-500 group-hover:bg-zinc-700 group-hover:text-zinc-300 -rotate-45"
                    }`}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Panel: Stunning Details with Image */}
          <div className="xl:col-span-8 relative rounded-[2.5rem] overflow-hidden border border-zinc-800/80 shadow-2xl group flex flex-col xl:flex-row">
            <AnimatePresence mode="wait">
              <motion.div key={`bg-${selectedSkewer.id}`} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: "easeInOut" }} className="absolute inset-0 z-0">
                <img src={selectedSkewer.unsplashUrl} alt={selectedSkewer.name} className="w-full h-full object-cover transition-transform duration-[10s] ease-linear group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/40 to-transparent opacity-90 xl:opacity-100" />
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 w-full p-8 md:p-12 flex flex-col xl:grid xl:grid-cols-2 gap-10 items-end min-h-[600px]">
              {/* Info Column */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`info-${selectedSkewer.id}`}
                  initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="space-y-8 h-full flex flex-col justify-center xl:justify-end w-full"
                >
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 shadow-lg">
                      <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_8px_#f97316]" />
                      <span className="text-[10px] font-mono text-orange-400 tracking-widest uppercase">SENSORY_DECODED</span>
                    </div>
                    <h3 className="text-4xl md:text-5xl font-extrabold font-mono text-white leading-[1.1] drop-shadow-2xl">{selectedSkewer.name}</h3>
                    <p className="text-sm md:text-base text-zinc-300 leading-relaxed bg-black/20 p-5 rounded-2xl backdrop-blur-md border border-white/5 shadow-xl">{selectedSkewer.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 font-mono text-xs">
                    <div className="bg-black/40 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
                      <p className="text-zinc-500 text-[10px] mb-1">TEMP. SEAR</p>
                      <p className="text-orange-400 font-bold text-lg">{selectedSkewer.tempRequired}°C</p>
                    </div>
                    <div className="bg-black/40 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
                      <p className="text-zinc-500 text-[10px] mb-1">INFUSI</p>
                      <p className="text-white font-bold text-lg">{selectedSkewer.infusionTime}</p>
                    </div>
                    <div className="col-span-2 bg-black/40 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex items-center justify-between">
                      <span className="text-zinc-500 text-[10px]">PAIRING</span>
                      <span className="text-amber-400 font-bold">{selectedSkewer.pairing}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Stats Column */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`stats-${selectedSkewer.id}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="w-full p-8 bg-zinc-950/60 backdrop-blur-2xl rounded-3xl border border-white/10 flex flex-col justify-between shadow-2xl relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-3xl pointer-events-none" />

                  <div className="space-y-1.5 mb-10 relative z-10">
                    <span className="text-[10px] font-mono text-orange-400 uppercase tracking-widest flex items-center gap-2">
                      <Dna className="w-4 h-4" />
                      LAB_COMPOUND_LEDGER
                    </span>
                    <p className="text-[10px] text-zinc-400 font-mono">LIVE SPECTROSCOPY ANALYSIS</p>
                  </div>

                  <div className="space-y-8 relative z-10">
                    <div className="space-y-2">
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] font-mono text-zinc-400 uppercase">Umami Density</span>
                        <span className="text-sm font-mono font-bold text-orange-400">{selectedSkewer.glutamateDensity}</span>
                      </div>
                      <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: "85%" }} transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }} className="h-full bg-gradient-to-r from-orange-600 to-orange-400" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] font-mono text-zinc-400 uppercase">Maillard Index</span>
                        <span className="text-sm font-mono font-bold text-amber-400">{selectedSkewer.maillardIndex}</span>
                      </div>
                      <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: "75%" }} transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }} className="h-full bg-gradient-to-r from-amber-600 to-amber-400" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] font-mono text-zinc-400 uppercase">Moisture Core</span>
                        <span className="text-sm font-mono font-bold text-blue-400">{selectedSkewer.moistureRetention}</span>
                      </div>
                      <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: "65%" }} transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }} className="h-full bg-gradient-to-r from-blue-600 to-blue-400" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-10 text-[10px] font-mono text-green-400/90 bg-green-500/10 p-3.5 rounded-xl border border-green-500/20 flex items-center gap-2 relative z-10">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]" />
                    SYSTEM_LOG // DNA MATCH SUCCESS.
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
