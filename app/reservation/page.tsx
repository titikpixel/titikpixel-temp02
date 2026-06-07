import { CalendarClock, Flame, Microscope, Users } from "lucide-react";

const SESSIONS = [
  {
    code: "SLOT_A",
    time: "17:30",
    title: "Early Ember Tasting",
    desc: "Sesi awal untuk eksplorasi ringan, cocok untuk pairing sake dingin dan menu yakitori presisi rendah asap.",
    status: "6 seats open",
  },
  {
    code: "SLOT_B",
    time: "19:15",
    title: "Prime Chamber Counter",
    desc: "Sesi utama di dekat grill bar dengan observasi langsung proses sear, glaze, dan ferment infusion.",
    status: "2 seats open",
  },
  {
    code: "SLOT_C",
    time: "21:00",
    title: "Late Lab Omakase",
    desc: "Rangkaian larut malam dengan eksperimen yuzu caviar, charcoal smoke, dan umami density tinggi.",
    status: "waitlist ready",
  },
];

const PROTOCOLS = ["Arrive 10 minutes before calibration", "Counter seating limited to 8 guests", "Sake pairing can be adjusted on site"];

export default function ReservationPage() {
  return (
    <div className="space-y-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-7">
          <span className="inline-flex items-center gap-2 text-xs font-mono text-orange-500 font-bold tracking-widest">
            <CalendarClock className="w-4 h-4" />
            // RESERVATION_CHAMBER
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white font-mono leading-none">
            Book the <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">Grill Lab.</span>
          </h1>
          <p className="text-zinc-400 leading-relaxed text-sm md:text-base max-w-2xl">
            Pilih slot eksperimen makan malam untuk menikmati counter izakaya molekular dengan kontrol suhu, pairing minuman, dan urutan hidangan yang dikalibrasi oleh tim dapur.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {[
              { icon: Flame, label: "HEAT", value: "420C max" },
              { icon: Users, label: "CAPACITY", value: "18 guests" },
              { icon: Microscope, label: "COURSE", value: "7 signals" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="border border-zinc-900 bg-zinc-950/70 rounded-2xl p-5">
                  <Icon className="w-5 h-5 text-orange-500 mb-5" />
                  <p className="text-[10px] font-mono text-zinc-500 tracking-widest">{item.label}</p>
                  <p className="text-sm font-bold text-slate-100 mt-1">{item.value}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-zinc-900 bg-zinc-950">
          <div className="h-72 relative">
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=900&auto=format&fit=crop" alt="Izakaya counter reservation" className="w-full h-full object-cover grayscale brightness-75 contrast-125" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
            <div className="absolute left-6 right-6 bottom-6">
              <p className="text-[10px] font-mono text-orange-400 tracking-widest">LIVE_COUNTER_STATUS</p>
              <h2 className="text-2xl font-black font-mono text-white mt-2">Tonight chamber online</h2>
            </div>
          </div>
          <div className="p-6 space-y-3">
            {PROTOCOLS.map((item, idx) => (
              <div key={item} className="flex items-center justify-between gap-4 border-b border-zinc-900 last:border-b-0 pb-3 last:pb-0">
                <span className="text-[10px] font-mono text-zinc-600">P0{idx + 1}</span>
                <span className="text-xs text-zinc-400 text-right">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-900 pb-6">
          <div>
            <span className="text-xs font-mono text-orange-500 font-bold tracking-widest">// AVAILABLE_SESSION_MATRIX</span>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white font-mono mt-2">Counter slots</h2>
          </div>
          <p className="text-zinc-500 text-xs leading-relaxed font-mono max-w-sm">Booking request masuk ke host desk untuk konfirmasi manual.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SESSIONS.map((session) => (
            <article key={session.code} className="bg-zinc-950 rounded-2xl border border-zinc-900 p-6 hover:border-orange-500/40 transition-colors duration-300">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-mono text-zinc-600">{session.code}</p>
                  <p className="text-3xl font-black font-mono text-orange-500 mt-2">{session.time}</p>
                </div>
                <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-[9px] font-mono font-bold text-orange-400">{session.status}</span>
              </div>
              <h3 className="text-base font-bold text-slate-100 mt-8">{session.title}</h3>
              <p className="text-xs text-zinc-500 leading-relaxed mt-3">{session.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
