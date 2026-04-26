import { useState, useEffect } from "react";
import { Phone } from "lucide-react";

const links = ["Home", "Services", "Booking", "About", "Map", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-red-900/30 shadow-lg shadow-red-900/10"
        : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-orange-500 rounded-xl flex items-center justify-center text-xl shadow-lg shadow-red-600/40">
            🚕
          </div>
          <div>
            <p className="font-black text-white tracking-wide leading-none text-sm">KARUR</p>
            <p className="text-[10px] text-orange-400 tracking-[0.3em] font-semibold">CALL TAXI</p>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-gray-400 hover:text-orange-400 text-sm font-medium tracking-wide transition-colors duration-200 relative group"
            >
              {link}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-orange-400 group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:8508663379"
            className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-orange-500 px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-red-600/30 hover:shadow-red-600/50 transition-all hover:scale-105"
          >
            <Phone size={14} /> Call Now
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className={`w-6 h-0.5 bg-white transition-all ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
          <div className={`w-6 h-0.5 bg-white mt-1.5 transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-6 h-0.5 bg-white mt-1.5 transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0f0f0f] border-t border-red-900/30 px-6 py-4 flex flex-col gap-4">
          {links.map(link => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-gray-300 hover:text-orange-400 text-sm font-medium text-left transition-colors"
            >
              {link}
            </button>
          ))}
          <a href="tel:8508663379" className="bg-gradient-to-r from-red-600 to-orange-500 px-5 py-3 rounded-full text-sm font-bold text-center">
            📞 Call Now
          </a>
        </div>
      )}
    </nav>
  );
}
