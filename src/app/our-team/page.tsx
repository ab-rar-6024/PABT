"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

interface TeamMember {
  name: string;
  designation: string;
  initials: string;
  tier: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Shaildendhar Shivakumar",
    designation: "Founder | Chair Person",
    initials: "SS",
    tier: "Leadership",
  },
  {
    name: "Velraj Murugan",
    designation: "Secretary",
    initials: "VM",
    tier: "Leadership",
  },
  {
    name: "Mohammad Kaja",
    designation: "Managing Trustee",
    initials: "MK",
    tier: "Leadership",
  },
  {
    name: "R. Baskaran IRSSE",
    designation: "Strategic Advisor for Railways / Central Govt / State Govt",
    initials: "RB",
    tier: "Advisory",
  },
  {
    name: "Siril Johnson A",
    designation: "Head Program",
    initials: "SJ",
    tier: "Operations",
  },
  {
    name: "Siva C",
    designation: "Project Executive",
    initials: "SC",
    tier: "Operations",
  },
  {
    name: "Ayswarya M",
    designation: "Finance & CSR Relation",
    initials: "AM",
    tier: "Operations",
  },
];

export default function OurTeamPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const active = TEAM_MEMBERS[activeIndex];

  return (
    <div className="relative pb-24 overflow-hidden">
      {/* Ambient background */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-green-500/10 blur-3xl"
        aria-hidden="true"
      />

      <section
        className={`relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 transition-all duration-700 ease-out ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <div className="flex items-center gap-2 text-green-700 dark:text-green-400 font-mono text-xs uppercase tracking-widest font-bold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Our Team</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          The Minds Behind PABT
        </h1>
      </section>

      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Numbered Roster */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-gray-200/70 dark:divide-gray-800/70 border-y border-gray-200/70 dark:border-gray-800/70">
            {TEAM_MEMBERS.map((member, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={member.name}
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  style={{ transitionDelay: `${index * 50}ms` }}
                  className={`group w-full text-left py-5 px-4 flex items-center gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                    isActive
                      ? "bg-green-600/[0.07] dark:bg-green-500/[0.1] pl-6"
                      : "hover:bg-gray-100/60 dark:hover:bg-white/[0.02]"
                  } ${mounted ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
                >
                  <div className="flex items-center gap-5 min-w-0">
                    <span
                      className={`font-mono text-xs font-bold transition-colors duration-500 ${
                        isActive
                          ? "text-green-600 dark:text-green-400"
                          : "text-gray-400 dark:text-gray-600"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h2
                        className={`text-lg sm:text-xl font-bold tracking-tight truncate transition-colors duration-500 ${
                          isActive
                            ? "text-gray-900 dark:text-white"
                            : "text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white"
                        }`}
                      >
                        {member.name}
                      </h2>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate mt-0.5">
                        {member.designation}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Live Spotlight Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div
              key={active.name}
              className="relative rounded-3xl bg-[#0B0F0E] dark:bg-[#10150F] text-white p-8 sm:p-10 border border-green-500/20 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300"
            >
              {/* Decorative corner ring */}
              <div
                className="pointer-events-none -top-16 -right-16 absolute w-48 h-48 rounded-full border border-green-500/20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none -bottom-20 -left-20 absolute w-56 h-56 rounded-full bg-green-600/15 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <span className="px-3 py-1 rounded-full bg-green-500/15 border border-green-500/30 text-green-400 font-mono text-[11px] uppercase tracking-widest">
                    {active.tier}
                  </span>
                  <span className="font-mono text-xs text-gray-500">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(TEAM_MEMBERS.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Large Monogram */}
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center mb-6 shadow-lg shadow-green-600/25">
                  <span className="text-3xl font-black tracking-tight text-white">
                    {active.initials}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-3">
                  {active.name}
                </h3>

                <p className="text-sm sm:text-base font-medium text-green-400 leading-relaxed">
                  {active.designation}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
