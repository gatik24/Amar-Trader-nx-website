import { stats } from "../data";
import { useCountUp, useReveal } from "../hooks";

function StatCard({ icon, value, suffix, label, delay }: {
  icon: string; value: number; suffix: string; label: string; delay: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.3);
  const num = useCountUp(value, visible);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${visible ? "in-view" : ""} bg-white rounded-2xl p-6 sm:p-8 text-center border border-slate-200 hover:border-blue-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group`}
    >
      <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center text-xl mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg shadow-blue-500/30">
        <i className={icon} />
      </div>
      <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
        {num}
        {suffix}
      </div>
      <p className="mt-2 text-sm text-slate-500 font-medium">{label}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="relative z-10 -mt-20 pb-2">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}
