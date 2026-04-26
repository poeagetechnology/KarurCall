import { Phone, MessageCircle, Mail, MapPin, Heart } from "lucide-react";

const trips = ["One Way Trip", "Honey Moon Package", "One to One", "Tours & Travels"];
const cities = ["Karur", "Trichy", "Coimbatore", "Chennai", "Madurai", "Salem", "Ooty", "Kodaikanal"];

export default function Footer() {
  return (
    <footer className="bg-[#060606] border-t border-white/5 pt-20 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        {/* CTA Banner */}
        <div className="mb-16 rounded-3xl bg-gradient-to-r from-red-900/40 via-orange-900/30 to-red-900/40 border border-red-800/30 p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(circle at 30% 50%, #ff4400 1px, transparent 1px), radial-gradient(circle at 70% 50%, #ff8800 1px, transparent 1px)",
              backgroundSize: "40px 40px"
            }}
          />
          <p className="text-4xl font-black text-white mb-2 relative z-10">Need a Ride Right Now? 🚕</p>
          <p className="text-gray-400 mb-6 relative z-10">Available 24/7 — Call or WhatsApp us instantly</p>
          <div className="flex flex-wrap justify-center gap-4 relative z-10">
            <a href="tel:8508663379" className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold hover:scale-105 transition-all">
              <Phone size={16} /> 8508663379
            </a>
            <a href="tel:7402422299" className="flex items-center gap-2 bg-white/10 border border-white/20 px-6 py-3 rounded-full font-bold hover:bg-white/20 transition-all">
              <Phone size={16} /> 7402422299
            </a>
            <a href="https://wa.me/918508663379" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25D366] px-6 py-3 rounded-full font-bold hover:scale-105 transition-all">
              <MessageCircle size={16} /> WhatsApp Us
            </a>
          </div>
        </div>

        {/* Footer columns */}
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-orange-500 rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-red-600/30">
                🚕
              </div>
              <div>
                <p className="font-black text-white tracking-wide">KARUR</p>
                <p className="text-[10px] text-orange-400 tracking-[0.3em]">CALL TAXI</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              18+ years of trusted taxi service across Tamil Nadu. Your journey, our pride.
            </p>
            <div className="mt-4 flex gap-3">
              <a href="https://wa.me/918508663379" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-green-500/20 hover:border-green-500/40 transition-all">
                <MessageCircle size={15} className="text-green-400" />
              </a>
              <a href="mailto:karurcalltaxi@gmail.com"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-orange-500/20 hover:border-orange-500/40 transition-all">
                <Mail size={15} className="text-orange-400" />
              </a>
              <a href="tel:8508663379"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-red-500/20 hover:border-red-500/40 transition-all">
                <Phone size={15} className="text-red-400" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-black text-white mb-4 uppercase tracking-wider text-sm">Our Services</h4>
            <ul className="space-y-2.5">
              {trips.map(t => (
                <li key={t}>
                  <a href="#services" className="text-gray-500 text-sm hover:text-orange-400 transition-colors flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-orange-500 shrink-0" />{t}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities */}
          <div>
            <h4 className="font-black text-white mb-4 uppercase tracking-wider text-sm">Key Destinations</h4>
            <ul className="space-y-2.5">
              {cities.map(c => (
                <li key={c}>
                  <span className="text-gray-500 text-sm flex items-center gap-2">
                    <MapPin size={11} className="text-red-500 shrink-0" />{c}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black text-white mb-4 uppercase tracking-wider text-sm">Contact</h4>
            <div className="space-y-3">
              <a href="tel:8508663379" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-sm">
                <Phone size={14} className="text-red-500 shrink-0" /> 8508663379
              </a>
              <a href="tel:7402422299" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-sm">
                <Phone size={14} className="text-orange-500 shrink-0" /> 7402422299
              </a>
              <a href="https://wa.me/918508663379" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-sm">
                <MessageCircle size={14} className="text-green-400 shrink-0" /> WhatsApp: 8508663379
              </a>
              <a href="https://wa.me/917402422299" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-sm">
                <MessageCircle size={14} className="text-green-400 shrink-0" /> WhatsApp: 7402422299
              </a>
              <a href="mailto:karurcalltaxi@gmail.com"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-sm break-all">
                <Mail size={14} className="text-orange-400 shrink-0" /> karurcalltaxi@gmail.com
              </a>
              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={14} className="text-red-500 shrink-0 mt-0.5" /> Karur, Tamil Nadu, India
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-gray-600 text-xs">
          <p>© 2026 <span className="text-orange-500 font-bold">Karur Call Taxi</span>. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Craft by <Heart size={11} className="text-red-500 fill-red-500" /> <a href="https://poeagetechnology.com" target="_blank" rel="noopener noreferrer" className="text-blue-300">
 <span className="hover:text-blue-500"> Poeage Groups </span>
</a>, Tamil Nadu
          </p>
          <p>18+ Years of Trusted Service 🚕</p>
        </div>
      </div>
    </footer>
  );
}
