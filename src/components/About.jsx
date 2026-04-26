import { useEffect, useRef, useState } from "react";
import { Shield, Clock, ThumbsUp, Award } from "lucide-react";

const features = [
  { icon: <Shield size={22} />, title: "100% Safe", desc: "Verified drivers, clean vehicles, GPS tracking on every ride." },
  { icon: <Clock size={22} />, title: "24/7 Service", desc: "We never sleep — always ready for your call, any time of day." },
  { icon: <ThumbsUp size={22} />, title: "Best Fares", desc: "Transparent pricing, no surge fees, no hidden charges." },
  { icon: <Award size={22} />, title: "18+ Years", desc: "Decades of trust built ride by ride across Tamil Nadu." },
];

const milestones = [
  { year: "2006", event: "Founded in Karur with 1 car" },
  { year: "2010", event: "Expanded to outstation routes" },
  { year: "2015", event: "1000+ happy customers milestone" },
  { year: "2020", event: "Digital booking via WhatsApp" },
  { year: "2024", event: "All Tamil Nadu coverage" },
];

export default function About() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="py-32 px-6 bg-gradient-to-b from-[#0f0a0a] to-[#0a0a0a]">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-orange-500 text-sm tracking-[0.4em] uppercase font-bold mb-3">Our Story</p>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">Us</span>
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-red-500" />
            <div className="w-2 h-2 rounded-full bg-orange-400" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-red-500" />
          </div>
        </div>

        {/* Two column layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left - story */}
          <div>
            <div className="inline-flex items-center gap-3 bg-red-600/10 border border-red-600/20 rounded-2xl px-5 py-3 mb-6">
              <span className="text-3xl">🚕</span>
              <span className="text-red-400 font-bold">Est. 2006 · Karur, Tamil Nadu</span>
            </div>

            <h3 className="text-3xl font-black text-white mb-4 leading-tight">
              18 Years of Trusted Rides<br />
              <span className="text-orange-400">Across Tamil Nadu</span>
            </h3>

            <p className="text-gray-400 leading-relaxed mb-4">
              Karur Call Taxi was born from a simple idea — people in Karur deserve safe, reliable, and affordable travel. Starting with just one cab in 2006, we've grown into one of the most trusted taxi services in the region.
            </p>
            <p className="text-gray-400 leading-relaxed mb-6">
              Our drivers are experienced, our vehicles are well-maintained, and our commitment to customer satisfaction has never wavered. Whether it's a short city ride or a long outstation journey, we treat every trip with the same care and professionalism.
            </p>

            {/* Key facts */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: "18+", label: "Years Experience" },
                { val: "10K+", label: "Trips Completed" },
                { val: "2", label: "Contact Numbers" },
                { val: "100%", label: "Trusted Service" },
              ].map((f, i) => (
                <div key={i} className="bg-white/[0.03] border border-white/10 rounded-2xl p-4">
                  <p className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">{f.val}</p>
                  <p className="text-gray-500 text-xs uppercase tracking-wider mt-1">{f.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - timeline */}
          <div>
            <h4 className="text-lg font-bold text-gray-300 mb-6 uppercase tracking-wider">Our Journey</h4>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-red-500 via-orange-400 to-transparent" />
              {milestones.map((m, i) => (
                <div
                  key={i}
                  className="flex gap-6 mb-6 group"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center shrink-0 shadow-lg shadow-red-600/30 group-hover:scale-110 transition-transform">
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                  </div>
                  <div>
                    <p className="text-orange-400 text-sm font-black">{m.year}</p>
                    <p className="text-gray-300 text-sm">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="group rounded-2xl bg-white/[0.03] border border-white/10 p-6 hover:border-orange-500/30 hover:bg-white/[0.06] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-orange-500 mb-4 group-hover:scale-110 transition-transform">{f.icon}</div>
              <h4 className="font-black text-white mb-2">{f.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
