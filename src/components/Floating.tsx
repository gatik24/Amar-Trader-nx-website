import { useScrolled } from "../hooks";

export default function Floating() {
  const show = useScrolled(400);
  return (
    <>
      <a
        href="https://wa.me/917581009100"
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center text-2xl shadow-2xl shadow-green-500/40 hover:scale-110 transition-all z-40 pulse-ring"
      >
        <i className="fab fa-whatsapp" />
      </a>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className={`fixed bottom-24 right-6 sm:right-8 w-12 h-12 rounded-full bg-slate-900 hover:bg-blue-600 text-white flex items-center justify-center shadow-xl transition-all z-40 ${
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <i className="fas fa-arrow-up" />
      </button>
    </>
  );
}
