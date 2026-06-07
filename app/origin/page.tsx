import { Award, MapPin } from "lucide-react";

export default function OriginPage() {
  return (
    <div className="space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <span className="text-xs font-mono text-orange-500 font-bold tracking-widest">
            // ZERO_CARBON_ECO
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white font-mono leading-none">
            Sustainable{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
              Charcoal Tech.
            </span>
          </h1>
          <p className="text-zinc-400 leading-relaxed text-sm">
            Kami melarang penggunaan arang pohon keras tradisional guna
            menanggulangi deforestasi hutan lokal. Sebagai gantinya, arang sate
            kami disintesis dari limbah padat kelapa sisa ekstraksi dan ditekan
            dengan tekanan hidrolik tinggi.
          </p>
          <p className="text-zinc-500 text-xs font-mono flex items-center gap-2">
            <Award className="w-4 h-4 text-orange-500" />
            CERTIFIED 100% CARBON-NEUTRAL COOKING METHOD
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="p-4 bg-zinc-950 rounded-2xl border border-zinc-900 flex flex-col justify-between aspect-[3/4]">
            <div className="h-32 rounded-xl overflow-hidden bg-zinc-900">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400&auto=format&fit=crop"
                alt="Charcoal science"
                className="w-full h-full object-cover grayscale brightness-75"
              />
            </div>
            <div className="space-y-1 mt-4">
              <h4 className="text-xs font-bold text-slate-200">
                Coconut Charcoal
              </h4>
              <p className="text-[9px] font-mono text-zinc-500">
                ZERO_CHEMICALS
              </p>
            </div>
          </div>
          <div className="p-4 bg-zinc-950 rounded-2xl border border-zinc-900 flex flex-col justify-between aspect-[3/4] translate-y-6">
            <div className="h-32 rounded-xl overflow-hidden bg-zinc-900">
              <img
                src="https://plus.unsplash.com/premium_photo-1675727579781-48c0cfefc835?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Koji fungi"
                className="w-full h-full object-cover grayscale brightness-75"
              />
            </div>
            <div className="space-y-1 mt-4">
              <h4 className="text-xs font-bold text-slate-200">
                Aspergillus Oryzae
              </h4>
              <p className="text-[9px] font-mono text-zinc-500">
                TRADITIONAL KOJI BASE
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-8 pt-12">
        <h3 className="text-lg font-bold font-mono text-orange-500">
          // GLOBAL_TRACEABILITY_GRID
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Miyazaki Prefecture, Japan",
              desc: "Suplai resmi daging sapi premium A5 Wagyu berlisensi pelacakan barcode DNA sapi.",
            },
            {
              name: "Yuzu Groves, Kochi",
              desc: "Perkebunan jeruk organik terdistribusi dengan irigasi tetes mata air gunung alami.",
            },
            {
              name: "Sake Distiller, Shizuoka",
              desc: "Fermentasi mikro sake artisanal berumur 3 tahun dalam wadah kayu oak putih lokal.",
            },
          ].map((cell, idx) => (
            <div
              key={idx}
              className="p-8 bg-zinc-950 rounded-2xl border border-zinc-900 hover:border-orange-500/30 transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-6">
                <MapPin className="w-5 h-5 text-orange-500" />
                <span className="text-[9px] font-mono text-zinc-600">
                  CELL_SOURCE // 0{idx + 1}
                </span>
              </div>
              <h4 className="text-base font-bold font-mono text-slate-200 mb-2">
                {cell.name}
              </h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                {cell.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
