import { useEffect, useMemo, useState } from "react";
import { products, type Product } from "../data";
import Reveal from "./Reveal";

const filters = [
  { id: "all", label: "All Products", icon: "fas fa-th" },
  { id: "interior", label: "Interior", icon: "fas fa-home" },
  { id: "exterior", label: "Exterior", icon: "fas fa-sun" },
  { id: "waterproof", label: "Waterproofing", icon: "fas fa-umbrella" },
  { id: "primer", label: "Primer & Putty", icon: "fas fa-layer-group" },
  { id: "tools", label: "Tools & Fevicol", icon: "fas fa-tools" },
];

type Props = {
  onAdd: (p: Product) => void;
};

export default function Products({ onAdd }: Props) {
  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    const filtered = products.filter((p) => {
      const matchesCategory = active === "all" || p.categories.includes(active);
      const matchesSearch =
        term.length === 0 ||
        [p.name, p.brand, p.category, ...p.categories].join(" ").toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });

    return showAll ? filtered : filtered.slice(0, 4);
  }, [active, query, showAll]);

  useEffect(() => {
    setShowAll(false);
  }, [active, query]);

  const totalMatches = useMemo(() => {
    const term = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = active === "all" || p.categories.includes(active);
      const matchesSearch =
        term.length === 0 ||
        [p.name, p.brand, p.category, ...p.categories].join(" ").toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    }).length;
  }, [active, query]);

  function contactForPrice(product: Product) {
    const msg = `Hello Amar Traders NX! I would like to know the price for ${product.name} (${product.brand}). Please share availability and quote.`;
    window.open(`https://wa.me/917581009100?text=${encodeURIComponent(msg)}`, "_blank");
  }

  return (
    <section id="products" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
              Our Range
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
              Featured <span className="gradient-text">Products</span>
            </h2>
            <p className="mt-4 text-slate-600">
              Premium quality paints and building solutions for every need
            </p>
          </div>
        </Reveal>

        {/* Search */}
        <div className="max-w-3xl mx-auto mb-6">
          <div className="relative">
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by product name, brand, or category"
              className="w-full h-14 pl-11 pr-12 rounded-full bg-white border border-slate-200 shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 text-sm text-slate-900"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors"
                aria-label="Clear search"
              >
                <i className="fas fa-times text-xs" />
              </button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActive(f.id)}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold border-2 transition-all ${
                active === f.id
                  ? "bg-slate-900 border-slate-900 text-white shadow-lg shadow-slate-900/20"
                  : "bg-white border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-900"
              }`}
            >
              <i className={`${f.icon} text-xs`} /> {f.label}
            </button>
          ))}
        </div>

        <div className="text-center text-sm text-slate-500 mb-8">
          Showing {visible.length} of {totalMatches} products
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((p, i) => (
            <Reveal key={p.id} delay={i * 60}>
              <article className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-transparent hover:shadow-2xl hover:shadow-slate-900/10 hover:-translate-y-2 transition-all">
                <div className={`relative h-56 bg-gradient-to-br ${p.color} flex items-center justify-center overflow-hidden`}>
                  {p.tag && (
                    <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-bold uppercase tracking-wider">
                      {p.tag}
                    </span>
                  )}
                  <button
                    aria-label="Quick add"
                    onClick={() => onAdd(p)}
                    className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur text-slate-700 hover:bg-orange-500 hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all shadow-md"
                  >
                    <i className="fas fa-plus" />
                  </button>
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-auto max-w-[80%] object-contain p-4 group-hover:scale-110 transition-transform duration-500 drop-shadow-xl"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                      {p.brand}
                    </span>
                    <div className="flex items-center gap-1 text-amber-500 text-xs">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <i key={i} className={i < p.rating ? "fas fa-star" : "far fa-star"} />
                      ))}
                      <span className="text-slate-400 ml-1">({p.reviews})</span>
                    </div>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-900">{p.name}</h3>
                  <div className="mt-3 flex items-baseline justify-between">
                    <div>
                      <div className="text-xl font-extrabold text-slate-900">{p.priceRange}</div>
                      <div className="text-xs text-slate-500">{p.unit}</div>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => contactForPrice(p)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold shadow-md shadow-blue-500/25 hover:shadow-lg hover:shadow-blue-500/40 transition-all"
                    >
                      <i className="fab fa-whatsapp text-xs" /> Contact for Price
                    </button>
                    <button
                      onClick={() => onAdd(p)}
                      className="w-11 h-11 flex items-center justify-center rounded-full border-2 border-slate-200 text-slate-600 hover:border-orange-500 hover:text-orange-600 transition-colors"
                      aria-label="Add to cart"
                    >
                      <i className="fas fa-cart-plus text-xs" />
                    </button>
                  </div>
                  <p className="mt-3 text-[11px] text-slate-500 text-center">
                    Fast WhatsApp response for pricing and availability
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {visible.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            <i className="fas fa-box-open text-5xl mb-4 opacity-30" />
            <p>No products match your search right now.</p>
          </div>
        )}

        {totalMatches > 4 && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-slate-200 text-slate-700 font-semibold shadow-sm hover:border-blue-500 hover:text-blue-600 hover:shadow-md transition-all"
            >
              {showAll ? (
                <>
                  <i className="fas fa-chevron-up text-xs" /> View Less
                </>
              ) : (
                <>
                  <i className="fas fa-chevron-down text-xs" /> View More
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
