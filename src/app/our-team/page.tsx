import { Award, Leaf, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Our Team | PABT Foundation",
  description: "Meet the leadership council and core team driving PABT Foundation's environmental and community initiatives.",
};

interface TeamMember {
  name: string;
  designation: string;
  image?: string;
  imageClass?: string;
  initials: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Shaildendhar Shivakumar",
    designation: "Founder | Chair Person",
    initials: "SS",
  },
  {
    name: "Velraj Murugan",
    designation: "Secretary",
    initials: "VM",
  },
  {
    name: "Mohammad Kaja",
    designation: "Managing Trustee",
    initials: "MK",
  },
  {
    name: "R. Baskaran IRSSE",
    designation: "Strategic Advisor for Railways / Central Govt / State Govt",
    initials: "RB",
  },
  {
    name: "Siril Johnson A",
    designation: "Head Program",
    initials: "SJ",
  },
  {
    name: "Siva C",
    designation: "Project Executive",
    initials: "SC",
  },
  {
    name: "Ayswarya M",
    designation: "Finance & CSR Relation",
    initials: "AM",
  },
];

export default function OurTeamPage() {
  return (
    <div className="relative pb-16">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-xs font-bold tracking-widest uppercase mb-5">
          <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Leadership &amp; Core Team</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
          Our Team
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
          The dedicated leaders, advisors, and changemakers guiding PABT Foundation&apos;s mission for a greener, cleaner future.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.name}
              className="relative flex flex-col items-center text-center bg-white dark:bg-gray-900 rounded-3xl border border-gray-200/80 dark:border-gray-800 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden px-6 pt-8 pb-6"
            >
              {/* Top green gradient accent */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-700 via-emerald-500 to-green-400" />

              {/* Portrait with green border & shield badge */}
              <div className="relative mb-5 shrink-0">
                <div className="w-36 h-36 rounded-2xl p-1 bg-gradient-to-br from-emerald-600 via-emerald-400 to-green-300 shadow-md">
                  <div className="w-full h-full rounded-[13px] overflow-hidden bg-white dark:bg-gray-800 flex items-center justify-center">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className={`w-full h-full ${member.imageClass ?? "object-cover object-[50%_18%]"}`}
                      />
                    ) : (
                      <span className="text-3xl font-extrabold text-emerald-700 dark:text-emerald-400 tracking-tight">
                        {member.initials}
                      </span>
                    )}
                  </div>
                </div>
                <div
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-emerald-800 dark:bg-emerald-700 border-2 border-white dark:border-gray-900 flex items-center justify-center shadow-sm"
                  aria-hidden="true"
                >
                  <ShieldCheck className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Name */}
              <h2 className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-2.5">
                {member.name}
              </h2>

              {/* Designation pill */}
              <span className="inline-block px-4 py-1 rounded-full border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-4">
                {member.designation}
              </span>

              {/* Bottom organization footer */}
              <div className="mt-auto w-full pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                <Leaf className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>PABT Foundation</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
