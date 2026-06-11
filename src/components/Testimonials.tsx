import { testimonials } from "../data";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-bold uppercase tracking-wider">
              <i className="fas fa-star text-[10px]" /> Reviews
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
              Customer <span className="gradient-text">Testimonials</span>
            </h2>
            <p className="mt-4 text-slate-600">What our valued customers say about us</p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <div className="relative h-full bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-2xl p-7 hover:shadow-xl hover:shadow-slate-900/10 hover:-translate-y-2 transition-all">
                <i className="fas fa-quote-right absolute top-6 right-6 text-3xl text-slate-200" />

                <div className="flex text-amber-400 text-base tracking-widest mb-4">
                  {"★★★★★"}
                </div>
                <p className="text-slate-600 leading-relaxed italic">"{t.text}"</p>

                <div className="mt-6 pt-6 border-t border-slate-200 flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full ${t.avatarBg} text-white flex items-center justify-center font-bold text-sm shadow-md`}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
