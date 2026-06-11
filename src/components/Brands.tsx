import { brands } from "../data";
import Reveal from "./Reveal";

export default function Brands() {
  return (
    <section id="brands" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
              Brand Partners
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
              Real <span className="gradient-text">Brand Logos</span>
            </h2>
            <p className="mt-4 text-slate-600">
              Authorized dealer of Indigo Paints and Birla Opus, with trusted stocked brands
              from Dr. Fixit, Berger Paints, Asian Paints, and Dulux Paints.
            </p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {brands.map((b, i) => (
            <Reveal key={b.name} delay={i * 70}>
              <div className="group relative bg-white border border-slate-200 rounded-2xl p-6 text-center hover:border-blue-300 hover:shadow-2xl hover:shadow-slate-900/10 hover:-translate-y-2 transition-all overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-transparent to-orange-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative h-20 flex items-center justify-center mb-4">
                  <img
                    src={b.logo}
                    alt={`${b.name} logo`}
                    className="max-h-14 w-full object-contain px-2"
                    loading="lazy"
                  />
                </div>
                <h3 className="relative text-lg font-bold text-slate-900">{b.name}</h3>
                <span className={`relative inline-flex mt-3 px-3 py-1 rounded-full text-[11px] font-semibold ${b.badge === "Authorized Dealer" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-700"}`}>
                  {b.badge}
                </span>
                <p className="relative mt-3 text-xs text-slate-500 leading-relaxed">
                  {b.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
