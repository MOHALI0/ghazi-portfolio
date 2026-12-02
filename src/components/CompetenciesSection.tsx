import { Network, Cpu, Shield, CheckCircle2, UserCheck } from "lucide-react";
import type { CompetencyPillar, PortfolioIdentity } from "@/types/portfolio";

interface CompetenciesSectionProps {
  identity: PortfolioIdentity;
  pillars: CompetencyPillar[];
}

const PILLAR_ICONS = [Network, Cpu, Shield];

export function CompetenciesSection({
  identity,
  pillars,
}: CompetenciesSectionProps) {
  return (
    <section
      id="competencies"
      className="border-b border-[#018790]/15 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + About Card */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-md bg-[#F4F4F4] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#018790] ring-1 ring-[#018790]/25">
              01 / ABOUT &amp; CORE COMPETENCIES
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#005461] sm:text-4xl">
              Grounded in Networking. Focused on Resilient Infrastructure.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Combining hands-on Cisco Packet Tracer simulation with practical
              exposure to Open Banking architectures and modern web stacks.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#018790]/25 bg-[#F4F4F4] p-6 shadow-xs sm:p-8">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#018790]">
                <UserCheck className="h-4 w-4 text-[#005461]" />
                <span>Professional Profile — {identity.name}</span>
              </div>
              <p className="mt-3 text-base leading-relaxed text-[#0F172A] sm:text-lg">
                &ldquo;{identity.bio}&rdquo;
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "TCP/IP",
                  "Routing & Switching",
                  "Cisco Packet Tracer",
                  "Cloud Computing",
                  "Cybersecurity",
                  "IT Infrastructure",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[#018790]/30 bg-white px-3 py-1 font-mono text-xs font-semibold text-[#005461]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3 Competency Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index] ?? Network;
            return (
              <div
                key={pillar.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#018790]/20 bg-[#F4F4F4]/65 p-6 transition hover:border-[#00B7B5] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold tracking-wider text-[#018790]">
                      {pillar.badge}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#005461] text-[#00B7B5] transition group-hover:bg-[#018790] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[#005461]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[#018790]/15 pt-4">
                  {pillar.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 text-sm font-medium text-[#0F172A]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#018790]" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
