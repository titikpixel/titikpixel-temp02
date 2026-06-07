const SKEWER_TEMPLATES = [
  {
    id: "wagyu-cube",
    name: "A5 Wagyu Truffle Cube",
    jpName: "A5和牛トリュフ",
    description: "Potongan daging sapi A5 Miyazaki premium yang diinjeksi dengan minyak truffle hitam molekular, menghasilkan tekstur meleleh instan saat bersentuhan dengan bara.",
    glutamateDensity: "1,420 mg / 100g",
    pairing: "Shisui Oak Sake // Batch 09",
    unsplashUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "shiitake-glaze",
    name: "Smoked Shiitake Koji",
    jpName: "椎茸麹焼き",
    description: "Jamur shiitake organik yang difermentasi dengan ragi Koji selama 48 jam, dipanggang lambat dengan glasir kedelai kelapa manis untuk mengekstraksi asam amino alami.",
    glutamateDensity: "2,110 mg / 100g",
    pairing: "Enzyme Ginger Highball",
    unsplashUrl: "https://images.unsplash.com/photo-1771308457245-36bda18c21d9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "tsukune-caviar",
    name: "Tsukune Yuzu Caviar",
    jpName: "つくね柚子キャビア",
    description: "Sate bola daging ayam cincang asap tradisional dengan kuning telur puyuh molekular dan butiran mutiara kaviar jeruk yuzu yang meletup segar di mulut.",
    glutamateDensity: "980 mg / 100g",
    pairing: "Ultraviolet Matcha Brew",
    unsplashUrl: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=600&auto=format&fit=crop",
  },
];

const SIGNATURES = [
  {
    name: "Liquid Nitrogen Uni Tart",
    price: "¥4,200",
    desc: "Bulat babi laut segar dengan kabut nitrogen kedelai beku.",
  },
  {
    name: "Synthetic Charcoal Octopus",
    price: "¥3,800",
    desc: "Gurita marinasi koji dipanggang dengan karbon ramah lingkungan kelapa.",
  },
  {
    name: "Deconstructed Matcha Tart",
    price: "¥2,400",
    desc: "Sponge cake renyah dengan krim yuzu terfluidisasi.",
  },
];

export default function MenuPage() {
  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-zinc-900 pb-8">
        <div className="space-y-3">
          <span className="text-xs font-mono text-orange-500 font-bold tracking-widest">// CLASSIFIED_PRESET_DOSSIER</span>
          <h2 className="text-4xl font-extrabold tracking-tight text-white font-mono leading-none">Molecular Bento & Sizzle</h2>
        </div>
        <p className="text-zinc-500 max-w-sm text-xs leading-relaxed font-mono">Daftar katalog menu dengan visualisasi asimetris tinggi yang direkayasa pada suhu presisi laboratorium.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {SKEWER_TEMPLATES.map((item) => (
          <div key={item.id} className="bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-900 group hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/5 transition-all duration-500">
            <div className="h-56 relative overflow-hidden">
              <img src={item.unsplashUrl} alt={item.name} className="w-full h-full object-cover grayscale brightness-90 contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute top-4 right-4 bg-zinc-950/90 border border-zinc-800 px-3 py-1 rounded-full font-mono text-[9px] font-bold text-orange-500">{item.jpName}</div>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <span className="text-[9px] font-mono text-orange-500 tracking-widest uppercase">// SENSORY_ID: {item.id}</span>
                <h4 className="text-lg font-bold text-slate-100 mt-1">{item.name}</h4>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed min-h-[50px]">{item.description}</p>
              <div className="pt-4 border-t border-zinc-900 text-[10px] font-mono space-y-2">
                <div className="flex justify-between text-zinc-500">
                  <span>GLU_DENSITY_EST</span>
                  <span className="text-orange-500 font-bold">{item.glutamateDensity}</span>
                </div>
                <div className="flex justify-between text-zinc-500">
                  <span>RECOMMENDED_ALC</span>
                  <span className="text-slate-200 font-bold truncate max-w-[150px]">{item.pairing}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-8 md:p-12 bg-zinc-950/40 rounded-3xl border border-zinc-900">
        <h3 className="text-lg font-bold font-mono text-orange-500 mb-6">// ADDITIONAL_SIGNATURE_CELL</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SIGNATURES.map((sig, idx) => (
            <div key={idx} className="p-6 bg-zinc-950 border border-zinc-900 rounded-xl space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-zinc-500">CELL // 0{idx + 1}</span>
                <span className="text-xs font-mono font-bold text-orange-500">{sig.price}</span>
              </div>
              <h4 className="font-bold text-slate-200 text-sm">{sig.name}</h4>
              <p className="text-xs text-zinc-500 leading-relaxed">{sig.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
