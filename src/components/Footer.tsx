export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-orange-500/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center font-extrabold text-lg shadow-md shadow-blue-500/30">
                A
              </div>
              <div className="text-lg font-extrabold text-white">
                AMAR TRADERS <span className="text-orange-500">NX</span>
              </div>
            </a>
            <p className="mt-5 text-sm leading-relaxed max-w-sm">
              Your trusted authorized dealer for premium paints, waterproofing solutions, and
              building materials in Balaghat, Madhya Pradesh.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://wa.me/917581009100"
                target="_blank"
                rel="noopener"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-green-500 hover:border-green-500 text-slate-300 hover:text-white flex items-center justify-center transition-all"
              >
                <i className="fab fa-whatsapp" />
              </a>
              <a
                href="tel:+917581009100"
                aria-label="Phone"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-blue-600 hover:border-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-all"
              >
                <i className="fas fa-phone" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-blue-600 hover:border-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-all"
              >
                <i className="fab fa-facebook-f" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-pink-600 hover:border-pink-600 text-slate-300 hover:text-white flex items-center justify-center transition-all"
              >
                <i className="fab fa-instagram" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Links</h4>
            <ul className="space-y-2.5 text-sm">
              {["Home", "About", "Brands", "Products", "Services", "Contact"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="hover:text-orange-400 transition-colors inline-flex items-center gap-1.5"
                  >
                    <i className="fas fa-chevron-right text-[8px]" />
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Brands</h4>
            <ul className="space-y-2.5 text-sm">
              {["Indigo Paints", "Birla Opus", "Asian Paints", "Berger Paints"].map(
                (b) => (
                  <li key={b}>
                    <a href="#brands" className="hover:text-orange-400 transition-colors inline-flex items-center gap-1.5">
                      <i className="fas fa-circle text-[5px] text-orange-500" /> {b}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <i className="fas fa-user text-orange-500 mt-1 flex-shrink-0" />
                <span>Goldi Sharma</span>
              </li>
              <li className="flex gap-3">
                <i className="fas fa-map-marker-alt text-orange-500 mt-1 flex-shrink-0" />
                <span>Gondia Road, Chitragupt Nagar, Balaghat, MP 481001</span>
              </li>
              <li className="flex gap-3">
                <i className="fas fa-phone text-orange-500 mt-1 flex-shrink-0" />
                <a href="tel:+917581009100" className="hover:text-white transition-colors">
                  +91 75810 09100
                </a>
              </li>
              <li className="flex gap-3">
                <i className="fas fa-clock text-orange-500 mt-1 flex-shrink-0" />
                <span>Mon – Sun: 10:30 AM – 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col gap-3 text-center sm:text-left sm:flex-row sm:justify-between sm:items-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Amar Traders NX. All Rights Reserved.</p>
          <p>Website Designed &amp; Developed by Gatik Sharma. For professional web solutions, contact: +91 76269-19000.</p>
        </div>
      </div>
    </footer>
  );
}
