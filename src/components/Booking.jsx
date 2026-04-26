import { useState, useRef, useEffect } from "react";
import { MessageCircle, Phone, Calendar, MapPin, Navigation } from "lucide-react";

export default function Booking() {
  const [form, setForm] = useState({ pickup: "", drop: "", date: "", time: "", trip: "One Way" });
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const handleWhatsApp = () => {
    const msg = `🚕 *Karur Call Taxi Booking*\n\n📍 Pickup: ${form.pickup}\n🎯 Drop: ${form.drop}\n📅 Date: ${form.date}\n⏰ Time: ${form.time}\n🛣️ Trip Type: ${form.trip}\n\nPlease confirm my booking!`;
    window.open(`https://wa.me/918508663379?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const tripTypes = ["One Way", "Honey Moon", "One to One", "Tours & Travels"];

  return (
    <section id="booking" className="py-32 px-6 relative overflow-hidden bg-gradient-to-b from-[#0a0a0a] to-[#0f0a0a]">
      {/* Background glow */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-red-900 rounded-full blur-[120px]" />
      </div>

      {/* Road lines */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div
          ref={ref}
          className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-orange-500 text-sm tracking-[0.4em] uppercase font-bold mb-3">Quick & Easy</p>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
              Book Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">Ride</span>
            </h2>
            <p className="text-gray-500">Fill in your details and we'll confirm via WhatsApp instantly.</p>
          </div>

          {/* Booking card */}
          <div className="rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-8 md:p-12 shadow-2xl">
            {/* Trip type selector */}
            <div className="mb-8">
              <p className="text-gray-400 text-sm font-semibold mb-3 uppercase tracking-wider">Select Trip Type</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {tripTypes.map(type => (
                  <button
                    key={type}
                    onClick={() => setForm({ ...form, trip: type })}
                    className={`py-3 px-4 rounded-xl text-sm font-bold transition-all duration-300 border ${
                      form.trip === type
                        ? "bg-gradient-to-r from-red-600 to-orange-500 border-transparent text-white shadow-lg shadow-red-600/30"
                        : "bg-white/5 border-white/10 text-gray-400 hover:border-orange-500/40 hover:text-white"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Form grid */}
            <div className="grid md:grid-cols-2 gap-5 mb-6">
              {/* Pickup */}
              <div className="relative">
                <label className="text-gray-500 text-xs uppercase tracking-wider font-semibold block mb-2">Pickup Location</label>
                <div className="relative">
                  <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-red-500" />
                  <input
                    value={form.pickup}
                    onChange={e => setForm({ ...form, pickup: e.target.value })}
                    placeholder="e.g. Karur Bus Stand"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.07] transition-all"
                  />
                </div>
              </div>

              {/* Drop */}
              <div className="relative">
                <label className="text-gray-500 text-xs uppercase tracking-wider font-semibold block mb-2">Drop Location</label>
                <div className="relative">
                  <Navigation size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500" />
                  <input
                    value={form.drop}
                    onChange={e => setForm({ ...form, drop: e.target.value })}
                    placeholder="e.g. Coimbatore Airport"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.07] transition-all"
                  />
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="text-gray-500 text-xs uppercase tracking-wider font-semibold block mb-2">Travel Date</label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-400" />
                  <input
                    type="date"
                    value={form.date}
                    onChange={e => setForm({ ...form, date: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.07] transition-all [color-scheme:dark]"
                  />
                </div>
              </div>

              {/* Time */}
              <div>
                <label className="text-gray-500 text-xs uppercase tracking-wider font-semibold block mb-2">Pickup Time</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-400 text-sm">⏰</span>
                  <input
                    type="time"
                    value={form.time}
                    onChange={e => setForm({ ...form, time: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.07] transition-all [color-scheme:dark]"
                  />
                </div>
              </div>
            </div>

            {/* Submit buttons */}
            <div className="grid md:grid-cols-2 gap-4">
              <button
                onClick={handleWhatsApp}
                className="group flex items-center justify-center gap-3 bg-[#25D366] py-4 rounded-2xl font-black text-lg shadow-xl shadow-green-600/20 hover:shadow-green-500/40 hover:scale-[1.02] transition-all"
              >
                <MessageCircle size={22} className="group-hover:animate-bounce" />
                Book via WhatsApp
              </button>

              <a
                href="tel:8508663379"
                className="group flex items-center justify-center gap-3 bg-gradient-to-r from-red-600 to-orange-500 py-4 rounded-2xl font-black text-lg shadow-xl shadow-red-600/30 hover:shadow-red-500/50 hover:scale-[1.02] transition-all"
              >
                <Phone size={22} className="group-hover:animate-bounce" />
                Call to Book
              </a>
            </div>

            {/* Note */}
            <p className="text-center text-gray-600 text-xs mt-4">
              🔒 Instant confirmation · No hidden charges · Available 24/7
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
