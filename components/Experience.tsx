import React from "react";
import { workExperience } from "@/data";
import { Button } from "./ui/MovingBorders";

const serviceIcons: Record<number, React.ReactNode> = {
  // AIO — Neural network brain
  1: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="4" stroke="#a78bfa" strokeWidth="1.5"/>
      <circle cx="8" cy="12" r="2.5" stroke="#a78bfa" strokeWidth="1.5"/>
      <circle cx="32" cy="12" r="2.5" stroke="#a78bfa" strokeWidth="1.5"/>
      <circle cx="8" cy="28" r="2.5" stroke="#a78bfa" strokeWidth="1.5"/>
      <circle cx="32" cy="28" r="2.5" stroke="#a78bfa" strokeWidth="1.5"/>
      <circle cx="20" cy="6" r="2.5" stroke="#a78bfa" strokeWidth="1.5"/>
      <circle cx="20" cy="34" r="2.5" stroke="#a78bfa" strokeWidth="1.5"/>
      <line x1="16.2" y1="18.4" x2="10.2" y2="13.8" stroke="#a78bfa" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="23.8" y1="18.4" x2="29.8" y2="13.8" stroke="#a78bfa" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="16.2" y1="21.6" x2="10.2" y2="26.2" stroke="#a78bfa" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="23.8" y1="21.6" x2="29.8" y2="26.2" stroke="#a78bfa" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="20" y1="16" x2="20" y2="8.5" stroke="#a78bfa" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="20" y1="24" x2="20" y2="31.5" stroke="#a78bfa" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  ),
  // GEO — Globe
  2: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="13" stroke="#38bdf8" strokeWidth="1.5"/>
      <ellipse cx="20" cy="20" rx="6" ry="13" stroke="#38bdf8" strokeWidth="1.5"/>
      <line x1="7" y1="20" x2="33" y2="20" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M9 13.5 Q20 16 31 13.5" stroke="#38bdf8" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      <path d="M9 26.5 Q20 24 31 26.5" stroke="#38bdf8" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
    </svg>
  ),
  // AEO — Speech bubble with checkmark
  3: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 8h26a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H14l-7 6V10a2 2 0 0 1 2-2z" stroke="#f472b6" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M13 17l4 4 10-8" stroke="#f472b6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  // AI SEO — Magnifier with target
  4: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="17" cy="17" r="10" stroke="#c084fc" strokeWidth="1.5"/>
      <line x1="24.5" y1="24.5" x2="33" y2="33" stroke="#c084fc" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="17" cy="17" r="4" stroke="#c084fc" strokeWidth="1.2"/>
      <line x1="17" y1="10" x2="17" y2="13" stroke="#c084fc" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="17" y1="21" x2="17" y2="24" stroke="#c084fc" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="10" y1="17" x2="13" y2="17" stroke="#c084fc" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="21" y1="17" x2="24" y2="17" stroke="#c084fc" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  ),
  // PPC — Bar chart with arrow
  5: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="24" width="6" height="10" rx="1" stroke="#fb923c" strokeWidth="1.5"/>
      <rect x="15" y="18" width="6" height="16" rx="1" stroke="#fb923c" strokeWidth="1.5"/>
      <rect x="24" y="12" width="6" height="22" rx="1" stroke="#fb923c" strokeWidth="1.5"/>
      <path d="M8 14l6-6 6 4 8-8" stroke="#fb923c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M24 6h6v6" stroke="#fb923c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  // GMB — Location pin with star
  6: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 5C14.477 5 10 9.477 10 15c0 8 10 20 10 20s10-12 10-20c0-5.523-4.477-10-10-10z" stroke="#4ade80" strokeWidth="1.5"/>
      <path d="M20 12l1.5 3 3.5.5-2.5 2.4.6 3.5L20 19.8l-3.1 1.6.6-3.5L15 15.5l3.5-.5z" stroke="#4ade80" strokeWidth="1.2" strokeLinejoin="round"/>
    </svg>
  ),
  // ORM — Shield with star
  7: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 5L8 10v10c0 7.5 5.4 14.5 12 17 6.6-2.5 12-9.5 12-17V10L20 5z" stroke="#facc15" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M20 13l1.8 3.6 4 .6-2.9 2.8.7 4L20 22l-3.6 1.9.7-4-2.9-2.8 4-.6z" stroke="#facc15" strokeWidth="1.2" strokeLinejoin="round"/>
    </svg>
  ),
  // Web Design — Browser window
  8: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="6" width="32" height="28" rx="2" stroke="#818cf8" strokeWidth="1.5"/>
      <line x1="4" y1="14" x2="36" y2="14" stroke="#818cf8" strokeWidth="1.5"/>
      <circle cx="9" cy="10" r="1.5" fill="#818cf8"/>
      <circle cx="14" cy="10" r="1.5" fill="#818cf8"/>
      <circle cx="19" cy="10" r="1.5" fill="#818cf8"/>
      <rect x="9" y="18" width="10" height="10" rx="1" stroke="#818cf8" strokeWidth="1.2"/>
      <rect x="22" y="18" width="9" height="4" rx="1" stroke="#818cf8" strokeWidth="1.2"/>
      <rect x="22" y="25" width="9" height="3" rx="1" stroke="#818cf8" strokeWidth="1.2"/>
    </svg>
  ),
  // Social Media — Connected nodes
  9: (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="10" r="4" stroke="#e879f9" strokeWidth="1.5"/>
      <circle cx="32" cy="30" r="4" stroke="#e879f9" strokeWidth="1.5"/>
      <circle cx="10" cy="20" r="4" stroke="#e879f9" strokeWidth="1.5"/>
      <line x1="13.6" y1="18.2" x2="28.2" y2="11.6" stroke="#e879f9" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="13.6" y1="21.8" x2="28.2" y2="28.4" stroke="#e879f9" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
};

const Experience = () => {
  return (
    <div className="py-20 w-full">
      <h2 className="heading">
        Our core <span className="text-purple">services</span>
      </h2>

      <div className="w-full mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workExperience.map((card) => (
          <Button
            key={card.id}
            duration={Math.floor(Math.random() * 10000) + 10000}
            borderRadius="1.75rem"
            as="a"
            href={card.link}
            style={{
              background: "rgb(4,7,29)",
              backgroundColor:
                "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
              borderRadius: `calc(1.75rem * 0.96)`,
              cursor: "pointer",
            }}
            className="w-full text-white border-neutral-800"
          >
            <div className="flex flex-col items-start p-5 lg:p-8 gap-4">
              {/* Icon with glow container */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                {serviceIcons[card.id]}
              </div>
              <div>
                <h3 className="text-start text-lg font-bold text-white leading-snug">
                  {card.title}
                </h3>
                <p className="text-start text-white/55 mt-2 text-sm leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Experience;