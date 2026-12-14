import Link from "next/link";
import { FaLocationArrow } from "react-icons/fa6";
import { Users, Briefcase, PhoneCall, CalendarClock } from "lucide-react";
import MagicButton from "./MagicButton";

const highlights = [
  { label: "Contact Management", icon: Users, color: "#a78bfa" },
  { label: "Opportunity Organization", icon: Briefcase, color: "#38bdf8" },
  { label: "Call Activity Tracking", icon: PhoneCall, color: "#fb923c" },
  { label: "Follow-up Management", icon: CalendarClock, color: "#10b981" },
];

const LeadFlowPromo = () => {
  return (
    <section id="products" className="w-full py-16">
      <h2 className="heading mb-10">
        Explore our <span className="text-purple">CRM Product</span>
      </h2>

      <div
        className="relative rounded-3xl border border-white/10 p-8 md:p-12 overflow-hidden shadow-xl"
        style={{
          background:
            "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
        }}
      >
        <div
          className="absolute -top-24 -right-24 w-72 h-72 opacity-15 blur-3xl pointer-events-none"
          style={{
            background: "radial-gradient(circle, #6366f1, transparent)",
          }}
        />

        <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <p className="text-purple text-xs font-semibold tracking-widest uppercase mb-3">
              Product by Optisutar
            </p>
            <h3 className="text-2xl md:text-4xl font-bold text-white mb-4">
              LeadFlow CRM
            </h3>
            <p className="text-white-200 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
              A centralized platform to manage contacts, organize
              opportunities, track call activities and manage follow-ups.
            </p>

            <div className="mt-6 md:mt-0 flex justify-center lg:justify-start">
              <Link href="/leadflow-crm" className="w-full sm:w-auto">
                <MagicButton
                  title="Explore LeadFlow CRM"
                  icon={<FaLocationArrow />}
                  position="right"
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 flex items-center gap-3"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: `${item.color}1A`,
                      border: `1px solid ${item.color}33`,
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: item.color }} />
                  </div>
                  <span className="text-sm font-medium text-white">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadFlowPromo;
