import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";

const places = [
  "Karur", "Trichy", "Coimbatore", "Chennai", "Madurai", "Salem",
  "Tirunelveli", "Erode", "Dindigul", "Thanjavur", "Vellore", "Ooty",
  "Kodaikanal", "Rameswaram", "Kanyakumari", "Tiruppur",
];

export default function MapSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="map" className="py-32 px-6 bg-gradient-to-b from-[#0a0a0a] to-[#0f0a0a]">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-orange-500 text-sm tracking-[0.4em] uppercase font-bold mb-3">We Cover It All</p>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
            Service <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">Area</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">All major cities, towns, and destinations across Tamil Nadu — we take you there.</p>
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-red-500" />
            <div className="w-2 h-2 rounded-full bg-orange-400" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-red-500" />
          </div>
        </div>

        {/* Map + cities layout */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black relative">
            <div className="absolute top-4 left-4 z-10 bg-black/80 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2 flex items-center gap-2">
              <span className="text-lg">🚕</span>
              <span className="text-sm font-bold text-white">Karur Call Taxi Service Area</span>
            </div>
            <iframe
              title="Karur Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253022.58878208835!2d77.91697!3d10.95736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba85a0e7b1d31a9%3A0x562c3f9cddba7df7!2sKarur%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1699999999999"
              width="100%"
              height="450"
              style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg) brightness(0.85) saturate(1.2)" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Cities list */}
          <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6">
            <h3 className="font-black text-white text-lg mb-1">Destinations We Cover</h3>
            <p className="text-gray-600 text-xs mb-5 uppercase tracking-wider">All Tamil Nadu</p>

            <div className="space-y-2">
              {places.map((place, i) => (
                <div
                  key={place}
                  className="flex items-center gap-3 py-2.5 px-3 rounded-xl hover:bg-white/5 transition-colors group cursor-default"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <MapPin size={12} className="text-orange-500 shrink-0 group-hover:scale-125 transition-transform" />
                  <span className="text-gray-300 text-sm group-hover:text-white transition-colors">{place}</span>
                  {place === "Karur" && (
                    <span className="ml-auto text-[10px] bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded-full font-bold">HQ</span>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-br from-red-900/30 to-orange-900/20 border border-red-800/30 rounded-2xl text-center">
              <p className="text-sm font-bold text-orange-300">+ Many More Cities</p>
              <p className="text-xs text-gray-500 mt-1">Call us for your destination</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
