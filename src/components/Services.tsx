import { services } from "../data";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden"
    >
      <div className="absolute -top-32 left-1/4 w-96 h-96 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="absolute -bottom-32 right-1/4 w-96 h-96 rounded-full bg-orange-500/20 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-orange-300 text-xs font-bold uppercase tracking-wider border border-white/20">
              What We Do
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold">
              Our <span className="gradient-text">Services</span>
            </h2>
            <p className="mt-4 text-slate-400">
              Professional solutions for all your painting and construction needs
            </p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div className="group relative h-full bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-7 hover:bg-white/10 hover:border-orange-500/50 hover:-translate-y-2 transition-all overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white flex items-center justify-center text-xl shadow-lg shadow-orange-500/30 mb-5 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                  <i className={s.icon} />
                </div>
                <h3 className="relative text-lg font-bold mb-2">{s.title}</h3>
                <p className="relative text-sm text-slate-400 leading-relaxed">{s.desc}</p>

              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
