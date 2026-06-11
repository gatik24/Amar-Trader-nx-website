import { useEffect } from "react";
import type { Product } from "../data";

export type CartItem = Product & { qty: number };

type Props = {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onInc: (id: string) => void;
  onDec: (id: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
};

export default function CartDrawer({ open, onClose, items, onInc, onDec, onRemove, onClear }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);

  function sendWhatsApp() {
    if (items.length === 0) return;
    const lines = items
      .map(
        (i) =>
          `• ${i.name} (${i.brand}) × ${i.qty} = ₹${(i.price * i.qty).toLocaleString("en-IN")}`
      )
      .join("\n");
    const msg = `Hello Amar Traders NX! 👋\n\nI'd like to enquire about the following products:\n\n${lines}\n\n*Estimated Total: ₹${subtotal.toLocaleString(
      "en-IN"
    )}*\n\nPlease confirm availability and pricing. Thank you!`;
    window.open(`https://wa.me/917581009100?text=${encodeURIComponent(msg)}`, "_blank");
  }

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-[460px] bg-white z-[101] shadow-2xl flex flex-col transition-transform duration-400 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-gradient-to-r from-slate-50 to-white">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
              <i className="fas fa-shopping-cart" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Your Cart</h3>
              <div className="text-xs text-slate-500">
                {items.reduce((s, i) => s + i.qty, 0)} items
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="w-10 h-10 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-colors"
          >
            <i className="fas fa-times" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6 py-20">
              <div className="w-24 h-24 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mb-5">
                <i className="fas fa-shopping-basket text-3xl" />
              </div>
              <h4 className="font-bold text-slate-900 mb-1">Your cart is empty</h4>
              <p className="text-sm text-slate-500 mb-6">
                Browse our products and add what you love.
              </p>
              <a
                href="#products"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                <i className="fas fa-paint-roller" /> Browse Products
              </a>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="slide-in flex items-center gap-3 p-3 rounded-2xl bg-slate-50 hover:bg-slate-100/80 transition-colors"
                >
                  <div className={`w-14 h-14 rounded-xl flex-shrink-0 bg-gradient-to-br ${item.color} flex items-center justify-center overflow-hidden`}>
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm text-slate-900 truncate">{item.name}</div>
                    <div className="text-xs text-slate-500">{item.brand}</div>
                    <div className="text-sm font-bold text-orange-600 mt-0.5">
                      ₹{(item.price * item.qty).toLocaleString("en-IN")}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => onRemove(item.id)}
                      aria-label="Remove"
                      className="w-7 h-7 rounded-full text-slate-400 hover:bg-red-100 hover:text-red-600 flex items-center justify-center text-xs transition-colors"
                    >
                      <i className="fas fa-times" />
                    </button>
                    <div className="flex items-center gap-1 bg-white rounded-full border border-slate-200 p-1">
                      <button
                        onClick={() => onDec(item.id)}
                        className="w-6 h-6 rounded-full hover:bg-slate-100 text-slate-700 flex items-center justify-center text-sm font-bold"
                      >
                        −
                      </button>
                      <span className="text-xs font-bold w-6 text-center">{item.qty}</span>
                      <button
                        onClick={() => onInc(item.id)}
                        className="w-6 h-6 rounded-full hover:bg-slate-100 text-slate-700 flex items-center justify-center text-sm font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-gradient-to-b from-white to-slate-50">
            <div className="flex justify-between text-sm text-slate-600 mb-2">
              <span>Subtotal</span>
              <span className="font-semibold">₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-sm text-slate-600 mb-3">
              <span>Delivery</span>
              <span className="font-semibold text-emerald-600">FREE</span>
            </div>
            <div className="flex justify-between text-base font-bold text-slate-900 pb-4 mb-3 border-b border-slate-200">
              <span>Total</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>
            <button
              onClick={sendWhatsApp}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-green-500 hover:bg-green-600 text-white font-semibold shadow-lg shadow-green-500/30 hover:-translate-y-0.5 transition-all"
            >
              <i className="fab fa-whatsapp text-lg" /> Enquire via WhatsApp
            </button>
            <button
              onClick={onClear}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-slate-500 hover:bg-slate-100 hover:text-red-600 text-xs font-semibold transition-colors"
            >
              <i className="fas fa-trash" /> Clear cart
            </button>
            <p className="mt-3 text-[11px] text-slate-500 flex items-start gap-1.5">
              <i className="fas fa-info-circle text-blue-500 mt-0.5" />
              Prices are indicative. Final price confirmed at store.
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
