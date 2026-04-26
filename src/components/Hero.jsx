import { useEffect, useRef, useState } from "react";
import { Phone, MessageCircle, ChevronDown, Star } from "lucide-react";

const words = ["Reliable", "Premium", "Safe", "Trusted"];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIndex(i => (i + 1) % words.length);
        setVisible(true);
      }, 400);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* BG Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1600&q=80"
          className="w-full h-full object-cover"
          alt="Taxi"
        />
        {/* Layered gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-red-950/70 to-black/95" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/60" />
      </div>

      {/* Animated grid lines */}
      <div className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "linear-gradient(#ff4400 1px, transparent 1px), linear-gradient(90deg, #ff4400 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }}
      />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-orange-400 opacity-60"
          style={{
            left: `${15 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
            animation: `float ${3 + i * 0.5}s ease-in-out infinite alternate`,
            animationDelay: `${i * 0.4}s`
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-sm text-orange-300 font-semibold mb-8 animate-fade-in">
          <Star size={12} className="fill-orange-400 text-orange-400" />
          18+ Years of Excellence in Tamil Nadu
          <Star size={12} className="fill-orange-400 text-orange-400" />
        </div>

        {/* Main heading */}
        <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tight mb-4">
          <span className="block text-white">KARUR</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-400 to-yellow-300">
            CALL TAXI
          </span>
        </h1>

        {/* Dynamic word */}
        <div className="flex items-center justify-center gap-4 my-6">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-red-500" />
          <p
            className={`text-2xl md:text-3xl font-bold text-orange-300 transition-all duration-400 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            {words[wordIndex]}
          </p>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-red-500" />
        </div>

        <p className="text-gray-400 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
          Your trusted travel partner across Tamil Nadu. One call, and we're there — day or night.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="tel:8508663379"
            className="group flex items-center gap-3 bg-gradient-to-r from-red-600 to-red-500 px-8 py-4 rounded-full font-bold text-lg shadow-2xl shadow-red-600/40 hover:shadow-red-500/60 transition-all hover:scale-105 hover:-translate-y-1"
          >
            <Phone size={20} className="group-hover:animate-bounce" />
            8508663379
          </a>

          <a
            href="https://wa.me/918508663379"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 bg-[#25D366] px-8 py-4 rounded-full font-bold text-lg shadow-2xl shadow-green-600/30 hover:shadow-green-500/50 transition-all hover:scale-105 hover:-translate-y-1"
          >
            <MessageCircle size={20} className="group-hover:animate-pulse" />
            WhatsApp
          </a>

          <a
            href="tel:7402422299"
            className="flex items-center gap-3 bg-white/10 border border-white/20 backdrop-blur-sm px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all hover:scale-105"
          >
            <Phone size={20} />
            7402422299
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            { value: "18+", label: "Years Exp." },
            { value: "10K+", label: "Happy Rides" },
            { value: "24/7", label: "Available" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-orange-300 to-red-500">{stat.value}</p>
              <p className="text-gray-500 text-xs tracking-widest uppercase mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <p className="text-gray-600 text-xs tracking-widest uppercase">Scroll</p>
        <ChevronDown size={16} className="text-orange-500" />
      </div>

      {/* Taxi icon bottom right */}
      <div className="absolute bottom-8 right-8 text-6xl opacity-20 animate-[taxiDrift_4s_ease-in-out_infinite_alternate]">🚕</div>

      <style>{`
        @keyframes float {
          from { transform: translateY(0px); }
          to { transform: translateY(-12px); }
        }
        @keyframes taxiDrift {
          from { transform: translateX(0) rotate(-3deg); }
          to { transform: translateX(-20px) rotate(3deg); }
        }
        .animate-fade-in { animation: fadeIn 1s ease forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </section>
  );
}
