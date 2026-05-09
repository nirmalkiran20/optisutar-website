"use client";
import { useEffect, useRef, useState } from "react";

const useCounter = (target: number, duration: number, started: boolean) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);
  return count;
};

const stats = [
  {
    value: 150,
    suffix: "+",
    label: "Clients Served",
    desc: "Across 6 countries",
    color: "#a78bfa",
    glow: "rgba(167,139,250,0.3)",
    icon: "🌍",
  },
  {
    value: 98,
    suffix: "%",
    label: "Client Retention",
    desc: "Year over year",
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.3)",
    icon: "🤝",
  },
  {
    value: 20,
    suffix: "+",
    label: "Active Campaigns",
    desc: "Running right now",
    color: "#4ade80",
    glow: "rgba(74,222,128,0.3)",
    icon: "🚀",
  },
  {
    value: 90,
    suffix: "%",
    label: "See Results",
    desc: "Within 90 days",
    color: "#fb923c",
    glow: "rgba(251,146,60,0.3)",
    icon: "📈",
  },
];

const StatCard = ({ stat, started }: { stat: typeof stats[0]; started: boolean }) => {
  const count = useCounter(stat.value, 2000, started);
  return (
    <div
      className="relative flex flex-col items-center justify-center p-8 rounded-3xl overflow-hidden group hover:-translate-y-2 transition-all duration-300"
      style={{
        background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
        border: `1px solid ${stat.color}30`,
        boxShadow: `0 0 0 1px ${stat.color}10, 0 8px 32px ${stat.color}10`,
      }}
    >
      {/* Glow blob */}
      <div
        className="absolute -top-8 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"
        style={{ background: stat.glow }}
      />

      {/* Icon */}
      <span className="text-3xl mb-3 relative z-10">{stat.icon}</span>

      {/* Number */}
      <div
        className="text-5xl font-black relative z-10 tabular-nums"
        style={{ color: stat.color, textShadow: `0 0 30px ${stat.glow}` }}
      >
        {count}{stat.suffix}
      </div>

      {/* Label */}
      <div className="text-white font-bold text-base mt-2 relative z-10">{stat.label}</div>

      {/* Desc */}
      <div className="text-white/40 text-xs mt-1 relative z-10">{stat.desc}</div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] opacity-60"
        style={{ background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)` }}
      />
    </div>
  );
};

const TrustBar = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="w-full py-20">

      {/* Heading */}
      <div className="text-center mb-14">
        <p className="text-white/40 text-xs uppercase tracking-[0.3em] font-medium mb-4">
          Our track record
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Numbers that{" "}
          <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
            speak for themselves
          </span>
        </h2>
        <p className="text-white/50 text-lg max-w-xl mx-auto">
          Trusted by 150+ businesses across India, UAE, USA, UK, Australia and Singapore.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} started={started} />
        ))}
      </div>

     

    </section>
  );
};

export default TrustBar;