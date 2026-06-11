import Reveal from "./Reveal";

const features = [
  "Authorized Dealer of Indigo & Birla Opus Paints",
  "100% Genuine Products Guaranteed",
  "Expert Color Consultation",
  "Competitive & Transparent Pricing",
  "Quick Home Delivery Available",
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-20 right-0 w-72 h-72 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-orange-200/30 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left visual */}
        <Reveal>
          <div className="relative">
            <div className="aspect-[4/5] sm:aspect-[5/4] rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/20 bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-900 relative">
              {/* Decorative paint streaks */}
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 right-1/4 w-32 h-full bg-orange-500/40 blur-2xl" />
                <div className="absolute bottom-0 left-1/4 w-32 h-full bg-blue-400/40 blur-2xl" />
              </div>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 text-center">
                <div className="w-24 h-24 rounded-3xl bg-white/15 backdrop-blur-md flex items-center justify-center text-4xl border border-white/20 mb-6">
                  <i className="fas fa-store" />
                </div>
                <div className="text-2xl font-extrabold">Amar Traders NX</div>
                <div className="text-sm text-slate-300 mt-1">Balaghat, Madhya Pradesh</div>
                <div className="mt-8 grid grid-cols-3 gap-4 w-full max-w-xs">
                  <div>
                    <div className="text-2xl font-bold">1K+</div>
                    <div className="text-[10px] text-slate-400 uppercase">Customers</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">6+</div>
                    <div className="text-[10px] text-slate-400 uppercase">Brands</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">10+</div>
                    <div className="text-[10px] text-slate-400 uppercase">Years</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating experience badge */}
            <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl p-5 shadow-xl shadow-orange-500/40 rotate-3 hover:rotate-0 transition-transform">
              <div className="text-3xl font-extrabold leading-none">10+</div>
              <div className="text-xs mt-1 font-medium">Years of<br />Excellence</div>
            </div>

            {/* Floating quality badge */}
            <div className="absolute -top-4 -left-4 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 flex items-center gap-3 -rotate-3 hover:rotate-0 transition-transform">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <i className="fas fa-check-circle" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">100% Genuine</div>
                <div className="text-[10px] text-slate-500">Verified Products</div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right content */}
        <Reveal delay={150}>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> About Us
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
            Your trusted paint &<br />
            building solutions partner
          </h2>
          <p className="mt-5 text-slate-600 leading-relaxed">
            Amar Traders NX is a premier authorized dealer of Indigo Paints and Birla Opus in
            Balaghat, Madhya Pradesh. We also stock Dr. Fixit, Berger Paints, Asian Paints, and
            Dulux Paints, giving you genuine products, premium quality, and expert guidance for
            every project.
          </p>
          <p className="mt-3 text-slate-600 leading-relaxed">
            Owned and managed by <strong className="text-slate-900">Goldi Sharma</strong>,
            we've been serving the people of Balaghat with genuine products and honest
            advice for over a decade.
          </p>

          <ul className="mt-7 space-y-3">
            {features.map((f) => (
              <li
                key={f}
                className="flex items-center gap-3 text-sm font-medium text-slate-700"
              >
                <span className="w-6 h-6 flex-shrink-0 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs">
                  <i className="fas fa-check" />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold shadow-md shadow-blue-500/30 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/40 transition-all"
            >
              <i className="fas fa-comments" /> Get Expert Advice
            </a>
            <a
              href="tel:+917581009100"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-slate-300 text-slate-700 text-sm font-semibold hover:border-blue-600 hover:text-blue-600 transition-all"
            >
              <i className="fas fa-phone-alt" /> +91 75810 09100
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
