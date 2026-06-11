import { useState } from "react";
import { navLinks } from "../data";
import { useScrolled } from "../hooks";

type Props = {
  cartCount: number;
  bumping: boolean;
  onOpenCart: () => void;
};

export default function Header({ cartCount, bumping, onOpenCart }: Props) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(40);

  return (
    <>
      {/* Top bar */}
      <div className="hidden md:block bg-slate-900 text-slate-300 text-xs">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
          <p className="flex items-center gap-2">
            <i className="fas fa-map-marker-alt text-orange-400" />
            Gondia Road, Chitragupt Nagar, Balaghat, MP
          </p>
          <div className="flex gap-6">
            <p className="flex items-center gap-2">
              <i className="fas fa-phone-alt text-orange-400" /> +91 75810 09100
            </p>
            <p className="flex items-center gap-2">
              <i className="fas fa-clock text-orange-400" /> 10:30 AM – 8:00 PM Daily
            </p>
          </div>
        </div>
      </div>

      {/* Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "glass shadow-lg shadow-slate-900/5" : "bg-white/80 backdrop-blur"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center font-extrabold text-lg shadow-md shadow-blue-500/30 group-hover:scale-105 transition-transform">
              A
            </div>
            <div className="leading-tight">
              <div className="text-base font-extrabold text-slate-900 tracking-tight">
                AMAR TRADERS <span className="text-orange-500">NX</span>
              </div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider hidden sm:block">
                Premium Paints • Balaghat
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-blue-600 rounded-full hover:bg-blue-50 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCart}
              aria-label="Open cart"
              className="relative w-11 h-11 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 flex items-center justify-center transition-colors"
            >
              <i className="fas fa-shopping-cart" />
              {cartCount > 0 && (
                <span
                  className={`absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-orange-500 text-white text-[11px] font-bold flex items-center justify-center ${
                    bumping ? "bump" : ""
                  }`}
                >
                  {cartCount}
                </span>
              )}
            </button>
            <a
              href="tel:+917581009100"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold shadow-md shadow-blue-500/30 hover:shadow-lg hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all"
            >
              <i className="fas fa-phone-alt text-xs" /> Call Now
            </a>
            <button
              className="lg:hidden w-11 h-11 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <i className={`fas ${open ? "fa-times" : "fa-bars"}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-slate-200 bg-white">
            <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-base font-medium text-slate-700 border-b border-slate-100 last:border-0"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="tel:+917581009100"
                className="mt-3 inline-flex justify-center items-center gap-2 px-5 py-3 rounded-full bg-blue-600 text-white text-sm font-semibold"
              >
                <i className="fas fa-phone-alt" /> Call +91 75810 09100
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
