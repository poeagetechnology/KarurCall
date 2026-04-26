import { useState, useEffect } from "react";
import { MessageCircle, X, Phone, ChevronDown } from "lucide-react";

export default function WhatsAppPopup() {
  const [open, setOpen] = useState(false);
  const [showBadge, setShowBadge] = useState(false);
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    // Show badge after 3s
    const t1 = setTimeout(() => setShowBadge(true), 3000);
    // Stop pulse after 6s
    const t2 = setTimeout(() => setPulse(false), 6000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <>
      {/* Popup panel */}
      <div className={`fixed bottom-28 right-6 z-50 w-80 transition-all duration-500 ${
        open ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95 pointer-events-none"
      }`}>
        {/* Card */}
        <div className="rounded-3xl bg-[#111] border border-white/10 shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#075E54] to-[#128C7E] px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl">🚕</div>
              <div>
                <p className="font-black text-white text-sm">Karur Call Taxi</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse" />
                  <p className="text-green-200 text-xs">Online · Typically replies instantly</p>
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Chat bubble */}
          <div className="p-5 bg-[#0d1117]">
            <div className="bg-[#202c33] rounded-2xl rounded-tl-sm p-4 max-w-[85%] mb-4">
              <p className="text-gray-200 text-sm leading-relaxed">
                👋 Hi there! Ready to book your taxi? Just tap below and we'll confirm your ride instantly!
              </p>
              <p className="text-gray-600 text-[10px] mt-2 text-right">Karur Call Taxi ✓✓</p>
            </div>

            {/* Buttons */}
            <div className="space-y-3">
              <a
                href="https://wa.me/918508663379?text=Hi, I need a taxi booking!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#25D366] rounded-2xl px-5 py-3.5 font-bold text-sm hover:bg-[#20ba5a] transition-colors"
              >
                <MessageCircle size={18} />
                <div>
                  <p>Chat on WhatsApp</p>
                  <p className="text-green-900/70 text-xs font-normal">8508663379</p>
                </div>
              </a>

              <a
                href="https://wa.me/917402422299?text=Hi, I need a taxi booking!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#1da851] rounded-2xl px-5 py-3.5 font-bold text-sm hover:bg-[#178c44] transition-colors"
              >
                <MessageCircle size={18} />
                <div>
                  <p>Chat on WhatsApp</p>
                  <p className="text-green-900/70 text-xs font-normal">7402422299</p>
                </div>
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a href="tel:8508663379" className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-white/10 transition-colors">
                  <Phone size={14} className="text-red-400" /> Call 1
                </a>
                <a href="tel:7402422299" className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-white/10 transition-colors">
                  <Phone size={14} className="text-orange-400" /> Call 2
                </a>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-5 py-3 bg-[#111] border-t border-white/5 text-center">
            <p className="text-gray-600 text-xs">🔒 karurcalltaxi@gmail.com</p>
          </div>
        </div>

        {/* Arrow */}
        <div className="flex justify-end pr-7 mt-1">
          <ChevronDown size={16} className="text-[#25D366]" />
        </div>
      </div>

      {/* FAB Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
        {/* Label */}
        {showBadge && !open && (
          <div className="bg-white text-gray-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-xl animate-bounce">
            Book Now! 🚕
          </div>
        )}

        {/* Main button */}
        <button
          onClick={() => setOpen(!open)}
          className={`relative w-16 h-16 bg-[#25D366] rounded-full shadow-2xl shadow-green-600/40 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 hover:shadow-green-500/60 ${
            open ? "rotate-0" : ""
          }`}
        >
          {/* Pulse rings */}
          {pulse && !open && (
            <>
              <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
              <span className="absolute -inset-2 rounded-full border-2 border-[#25D366]/20 animate-pulse" />
            </>
          )}

          {open ? <X size={24} /> : <MessageCircle size={26} className="fill-white" />}
        </button>
      </div>
    </>
  );
}
