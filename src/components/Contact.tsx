import { useState, type FormEvent } from "react";
import Reveal from "./Reveal";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      alert("Please fill in your name, phone number, and message.");
      return;
    }
    const text = [
      `Hello Amar Traders NX! 👋`,
      ``,
      `*Name:* ${form.name}`,
      `*Phone:* ${form.phone}`,
      form.email ? `*Email:* ${form.email}` : null,
      ``,
      `*Message:*`,
      form.message,
    ]
      .filter((l) => l !== null)
      .join("\n");
    window.open(`https://wa.me/917581009100?text=${encodeURIComponent(text)}`, "_blank");
    setForm({ name: "", phone: "", email: "", message: "" });
  }

  const infoItems = [
    { icon: "fas fa-user", label: "Owner", value: "Goldi Sharma" },
    { icon: "fas fa-phone", label: "Phone / WhatsApp", value: "+91 75810 09100", href: "tel:+917581009100" },
    { icon: "fas fa-map-marker-alt", label: "Address", value: "Gondia Road, Chitragupt Nagar, Balaghat, MP 481001" },
    { icon: "fas fa-clock", label: "Store Hours", value: "10:30 AM – 8:00 PM (Daily)" },
  ];

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider">
              Reach Us
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
              Get in <span className="gradient-text">Touch</span>
            </h2>
            <p className="mt-4 text-slate-600">
              We're here to help with any product or service enquiry
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Info */}
          <Reveal>
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-8 sm:p-10 shadow-2xl shadow-slate-900/20 relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-blue-500/20 blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-orange-500/20 blur-3xl" />

              <div className="relative">
                <h3 className="text-2xl font-bold mb-2">Contact Information</h3>
                <p className="text-slate-400 text-sm mb-8">
                  Visit our store or call us, we love helping customers find the perfect solution.
                </p>

                <div className="space-y-5">
                  {infoItems.map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">
                        <i className={`${item.icon} text-orange-400`} />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400 uppercase tracking-wider">
                          {item.label}
                        </div>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-base font-semibold hover:text-orange-400 transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <div className="text-base font-semibold">{item.value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 pt-8 border-t border-white/10 flex gap-3">
                  <a
                    href="https://wa.me/917581009100"
                    target="_blank"
                    rel="noopener"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-green-500 hover:bg-green-600 text-white font-semibold transition-all hover:-translate-y-0.5 shadow-lg shadow-green-500/30"
                  >
                    <i className="fab fa-whatsapp text-lg" /> WhatsApp
                  </a>
                  <a
                    href="tel:+917581009100"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all hover:-translate-y-0.5 shadow-lg shadow-blue-500/30"
                  >
                    <i className="fas fa-phone" /> Call Now
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={150}>
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl shadow-slate-900/5 border border-slate-200"
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Send us a message</h3>
              <p className="text-slate-500 text-sm mb-6">
                Fill the form and we'll reach out via WhatsApp.
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us what you need..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all"
                >
                  <i className="fab fa-whatsapp text-lg" /> Send via WhatsApp
                </button>
              </div>
            </form>
          </Reveal>
        </div>

        {/* Map */}
        <Reveal delay={100}>
          <div className="mt-10 rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-white">
            <iframe
              title="Amar Traders NX Location"
              src="https://maps.google.com/maps?q=Balaghat%2C%20Madhya%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="380"
              style={{ border: 0 }}
              loading="lazy"
            />
            <div className="p-5 flex items-center justify-between flex-wrap gap-3 bg-slate-50">
              <div>
                <div className="font-bold text-slate-900">Amar Traders NX</div>
                <div className="text-xs text-slate-500">
                  Gondia Road, Chitragupt Nagar, Balaghat, MP
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
