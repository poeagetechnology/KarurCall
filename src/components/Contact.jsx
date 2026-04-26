import { useState, useRef, useEffect } from "react";
import { Mail, Phone, MessageCircle, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.message) return;
    setSubmitting(true);

    // Send via mailto
    const body = `Name: ${form.name}\nPhone: ${form.phone}\nSubject: ${form.subject}\n\nMessage:\n${form.message}`;
    const mailtoUrl = `mailto:karurcalltaxi@gmail.com?subject=${encodeURIComponent(`[Karur Call Taxi] ${form.subject || "Inquiry"} - ${form.name}`)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl, "_blank");

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setForm({ name: "", phone: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 4000);
    }, 800);
  };

  return (
    <section id="contact" className="py-32 px-6 bg-gradient-to-b from-[#0f0a0a] to-[#0a0a0a]">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-orange-500 text-sm tracking-[0.4em] uppercase font-bold mb-3">Get In Touch</p>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">Us</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">Have a question or need a ride? Reach us anytime — we're always just a call or message away.</p>
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-red-500" />
            <div className="w-2 h-2 rounded-full bg-orange-400" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-red-500" />
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-5">
            {/* Quick contact cards */}
            {[
              {
                icon: <Phone size={20} />,
                label: "Call Us",
                value1: "8508663379",
                value2: "7402422299",
                href1: "tel:8508663379",
                href2: "tel:7402422299",
                color: "from-red-600/20 to-red-900/10",
                border: "border-red-600/30",
                iconColor: "text-red-500",
              },
              {
                icon: <MessageCircle size={20} />,
                label: "WhatsApp",
                value1: "8508663379",
                value2: "7402422299",
                href1: "https://wa.me/918508663379",
                href2: "https://wa.me/917402422299",
                color: "from-green-600/20 to-green-900/10",
                border: "border-green-600/30",
                iconColor: "text-green-400",
              },
              {
                icon: <Mail size={20} />,
                label: "Email Us",
                value1: "karurcalltaxi@gmail.com",
                href1: "mailto:karurcalltaxi@gmail.com",
                color: "from-orange-600/20 to-orange-900/10",
                border: "border-orange-600/30",
                iconColor: "text-orange-400",
              },
            ].map((c, i) => (
              <div key={i} className={`rounded-2xl bg-gradient-to-br ${c.color} border ${c.border} p-5`}>
                <div className={`flex items-center gap-3 mb-3 ${c.iconColor}`}>
                  {c.icon}
                  <span className="text-sm font-bold text-gray-300 uppercase tracking-wider">{c.label}</span>
                </div>
                <a href={c.href1} className="block text-white font-bold hover:text-orange-300 transition-colors text-sm mb-1">{c.value1}</a>
                {c.value2 && (
                  <a href={c.href2} className="block text-white font-bold hover:text-orange-300 transition-colors text-sm">{c.value2}</a>
                )}
              </div>
            ))}

            {/* Hours */}
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
              <p className="text-orange-400 font-bold text-sm mb-3 uppercase tracking-wider">⏰ Working Hours</p>
              <p className="text-white font-bold">24 Hours · 7 Days a Week</p>
              <p className="text-gray-500 text-xs mt-1">We never close — your ride is always available.</p>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-8 relative overflow-hidden">
              {/* Success state */}
              {submitted ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0a]/95 z-10 rounded-3xl">
                  <CheckCircle size={56} className="text-green-400 mb-4 animate-bounce" />
                  <p className="text-xl font-black text-white">Message Sent!</p>
                  <p className="text-gray-400 text-sm mt-2">We'll get back to you soon.</p>
                </div>
              ) : null}

              <h3 className="text-xl font-black text-white mb-6">Send Us a Message</h3>

              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-500 text-xs uppercase tracking-wider font-semibold block mb-2">Your Name *</label>
                    <input
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Ravi Kumar"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 transition-all text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-gray-500 text-xs uppercase tracking-wider font-semibold block mb-2">Phone Number</label>
                    <input
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. 9876543210"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 transition-all text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-500 text-xs uppercase tracking-wider font-semibold block mb-2">Subject</label>
                  <input
                    value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                    placeholder="e.g. Booking Inquiry / Feedback"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 transition-all text-sm"
                  />
                </div>

                <div>
                  <label className="text-gray-500 text-xs uppercase tracking-wider font-semibold block mb-2">Message *</label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us your travel requirements, questions, or feedback..."
                    rows={5}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 transition-all text-sm resize-none"
                    required
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="w-full group flex items-center justify-center gap-3 bg-gradient-to-r from-red-600 to-orange-500 py-4 rounded-2xl font-black text-lg shadow-xl shadow-red-600/20 hover:shadow-red-500/40 hover:scale-[1.01] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <span className="animate-pulse">Sending...</span>
                  ) : (
                    <>
                      <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      Send Message
                    </>
                  )}
                </button>

                <p className="text-center text-gray-600 text-xs">
                  Sends to <span className="text-orange-500/70">karurcalltaxi@gmail.com</span> · We reply within a few hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
