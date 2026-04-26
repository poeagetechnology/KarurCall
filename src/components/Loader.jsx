import { useEffect, useState } from "react";

export default function Loader() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 2;
      });
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] bg-[#0a0a0a] flex flex-col items-center justify-center">
      {/* Animated taxi road */}
      <div className="relative w-72 h-24 mb-8 overflow-hidden">
        {/* Road */}
        <div className="absolute bottom-0 w-full h-8 bg-gray-800 rounded-full" />
        {/* Road dashes */}
        <div className="absolute bottom-3 w-full flex gap-3 animate-[roadMove_0.5s_linear_infinite]">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="w-8 h-1.5 bg-yellow-400 rounded-full shrink-0" />
          ))}
        </div>
        {/* Taxi */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-5xl animate-[taxiFloat_1s_ease-in-out_infinite_alternate]">
          🚕
        </div>
      </div>

      {/* Brand */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400 uppercase">
          Karur Call Taxi
        </h1>
        <p className="text-gray-500 text-xs tracking-[0.4em] mt-1 uppercase">Premium Rides · Tamil Nadu</p>
      </div>

      {/* Progress bar */}
      <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-red-600 to-orange-400 rounded-full transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-gray-600 text-xs mt-3 font-mono">{progress}%</p>

      <style>{`
        @keyframes roadMove {
          from { transform: translateX(0); }
          to { transform: translateX(-44px); }
        }
        @keyframes taxiFloat {
          from { transform: translateX(-50%) translateY(0px) rotate(-2deg); }
          to { transform: translateX(-50%) translateY(-4px) rotate(2deg); }
        }
      `}</style>
    </div>
  );
}
