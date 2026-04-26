import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const services = [
  {
    icon: "🛣️",
    title: "One Way Trip",
    desc: "Point-to-point rides across Tamil Nadu. No return fare — just your journey.",
    tags: ["Airport Drops", "City to City", "Outstation"],
    color: "from-red-600/20 to-orange-500/10",
    border: "border-red-600/30",
    glow: "shadow-red-600/20",
  },
  {
    icon: "💐",
    title: "Honey Moon Package",
    desc: "Romantic getaway rides curated for newlyweds. Special care, privacy guaranteed.",
    tags: ["Ooty", "Kodaikanal", "Yercaud"],
    color: "from-pink-600/20 to-rose-500/10",
    border: "border-pink-600/30",
    glow: "shadow-pink-600/20",
  },
  {
    icon: "🔁",
    title: "One to One",
    desc: "Dedicated personal cab service — just you and your trusted driver.",
    tags: ["Private Cab", "Daily Rides", "Office Trips"],
    color: "from-orange-600/20 to-yellow-500/10",
    border: "border-orange-500/30",
    glow: "shadow-orange-500/20",
  },
  {
    icon: "🗺️",
    title: "Tours & Travels",
    desc: "Full Tamil Nadu tour packages. We plan, you enjoy the journey.",
    tags: ["Pilgrimage", "Hill Stations", "Group Tours"],
    color: "from-amber-600/20 to-orange-400/10",
    border: "border-amber-500/30",
    glow: "shadow-amber-500/20",
  },
];

function ServiceCard({ service, index }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`group relative rounded-2xl border ${service.border} bg-gradient-to-br ${service.color} backdrop-blur-sm p-8 cursor-pointer
        transition-all duration-700 hover:-translate-y-3 hover:shadow-2xl ${service.glow}
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}
      `}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
        <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl ${service.color} opacity-60`} />
      </div>

      {/* Icon */}
      <div className="text-5xl mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
        {service.icon}
      </div>

      <h3 className="text-xl font-black text-white mb-3">{service.title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-5">{service.desc}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {service.tags.map(tag => (
          <span key={tag} className="text-xs bg-white/10 border border-white/10 px-3 py-1 rounded-full text-gray-300">
            {tag}
          </span>
        ))}
      </div>

      {/* CTA */}
      <a
        href="https://wa.me/918508663379"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-orange-400 text-sm font-bold group-hover:gap-4 transition-all duration-300"
      >
        Book Now <ArrowRight size={16} />
      </a>

      {/* Bottom line */}
      <div className={`absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-red-500 to-orange-400 rounded-b-2xl transition-all duration-500`} />
    </div>
  );
}

export default function Services() {
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setTitleVisible(true); },
      { threshold: 0.3 }
    );
    if (titleRef.current) obs.observe(titleRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="services" className="py-32 px-6 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-red-600/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-orange-500 text-sm tracking-[0.4em] uppercase font-bold mb-3">What We Offer</p>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">Services</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">All over Tamil Nadu — wherever you want to go, we get you there safely.</p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-red-500" />
            <div className="w-2 h-2 rounded-full bg-orange-400" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-red-500" />
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <ServiceCard key={i} service={s} index={i} />
          ))}
        </div>

        {/* Bottom banner */}
        <div className="mt-16 rounded-2xl bg-gradient-to-r from-red-900/40 to-orange-900/30 border border-red-800/30 p-8 text-center">
          <p className="text-2xl font-black text-white mb-2">All Over Tamil Nadu 🌏</p>
          <p className="text-gray-400 text-sm">Karur · Trichy · Coimbatore · Chennai · Madurai · Salem · Tirunelveli & beyond</p>
        </div>
      </div>
    </section>
  );
}
