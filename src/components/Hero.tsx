import { colorPalette } from "../data";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white pt-20 pb-32"
    >
      {/* Animated blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-24 w-[500px] h-[500px] rounded-full bg-blue-600/40 blur-[100px] animate-blob" />
        <div
          className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full bg-orange-500/40 blur-[100px] animate-blob"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-indigo-500/30 blur-[100px] animate-blob"
          style={{ animationDelay: "6s" }}
        />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center w-full">
        <div className="lg:col-span-7 fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-orange-300 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            AUTHORIZED DEALER • INDIGO & BIRLA OPUS
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
            Transform your space with{" "}
            <span className="gradient-text">premium paints</span>
          </h1>

          <p className="mt-6 text-lg text-slate-300 max-w-xl leading-relaxed">
            Your trusted partner for high-quality paints, waterproofing solutions,
            and professional building materials in Balaghat, Madhya Pradesh.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#products"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold shadow-lg shadow-orange-500/40 hover:shadow-xl hover:shadow-orange-500/50 hover:-translate-y-0.5 transition-all"
            >
              <i className="fas fa-paint-roller" /> Browse Products
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/30 text-white font-semibold hover:bg-white/10 backdrop-blur-md transition-all"
            >
              <i className="fas fa-comments" /> Get Free Quote
            </a>
          </div>

          {/* Trust indicators */}
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {["RS", "PP", "AP", "SK"].map((i, idx) => (
                  <div
                    key={i}
                    className={`w-9 h-9 rounded-full border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold text-white ${
                      ["bg-blue-500", "bg-orange-500", "bg-emerald-500", "bg-rose-500"][idx]
                    }`}
                  >
                    {i}
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex text-amber-400">
                  {"★★★★★".split("").map((s, i) => (
                    <span key={i}>{s}</span>
                  ))}
                </div>
                <div className="text-xs text-slate-400">1,000+ happy customers</div>
              </div>
            </div>
            <div className="h-10 w-px bg-white/20 hidden sm:block" />
            <div>
              <div className="text-xs text-slate-400 mb-1.5">Authorized dealer of</div>
              <div className="flex flex-wrap gap-1.5">
                {["Indigo", "Birla Opus"].map((b) => (
                  <span
                    key={b}
                    className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-white/10 border border-white/15 text-slate-200"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right side - paint can visual */}
        <div className="lg:col-span-5 hidden lg:block fade-up" style={{ animationDelay: "200ms" }}>
          <div className="relative">
            {/* Floating color swatches */}
            <div className="absolute -top-8 -left-8 w-44 h-44 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-2xl shadow-blue-500/30 animate-float rotate-12" />
            <div
              className="absolute top-32 -right-6 w-36 h-36 rounded-3xl bg-gradient-to-br from-orange-400 to-rose-500 shadow-2xl shadow-orange-500/30 animate-float -rotate-6"
              style={{ animationDelay: "1s" }}
            />
            <div
              className="absolute -bottom-6 left-12 w-32 h-32 rounded-3xl bg-gradient-to-br from-emerald-400 to-teal-600 shadow-2xl shadow-emerald-500/30 animate-float rotate-6"
              style={{ animationDelay: "2s" }}
            />

            {/* Main card */}
            <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">
                    Featured Brand
                  </div>
                  <div className="text-xl font-bold text-white mt-1">Indigo Paints</div>
                </div>
                <div className="w-12 h-12 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center">
                  <i className="fas fa-certificate" />
                </div>
              </div>

              {/* Color palette */}
              <div className="grid grid-cols-5 gap-2 mb-6">
                {colorPalette.map((c, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-lg shadow-md hover:scale-110 hover:-translate-y-1 transition-transform cursor-pointer"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="text-2xl font-bold text-white">1000+</div>
                  <div className="text-xs text-slate-400 mt-1">Shades available</div>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="text-2xl font-bold text-orange-400">10yr</div>
                  <div className="text-xs text-slate-400 mt-1">Warranty</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#stats"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full border-2 border-white/30 text-white/70 flex items-center justify-center animate-scroll-bounce hover:text-white hover:border-white transition-colors"
      >
        <i className="fas fa-chevron-down text-xs" />
      </a>
    </section>
  );
}
