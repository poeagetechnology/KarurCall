import { useState, useEffect, useRef } from "react";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Booking from "./components/Booking";
import About from "./components/About";
import MapSection from "./components/MapSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import WhatsAppPopup from "./components/WhatsAppPopup";
import Loader from "./components/Loader";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2200);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="bg-[#0a0a0a] text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Booking />
      <About />
      <MapSection />
      <Contact />
      <Footer />
      <WhatsAppPopup />
    </div>
  );
}
