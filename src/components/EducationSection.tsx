import { GraduationCap, Award, Compass } from "lucide-react";
import type { EducationMilestone } from "@/types/portfolio";

interface EducationSectionProps {
  milestones: EducationMilestone[];
}

const ICONS = [GraduationCap, Award, Compass];

export function EducationSection({ milestones }: EducationSectionProps) {
  return (
    <section
      id="education"
      className="border-b border-[#018790]/20 bg-[#F4F4F4] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#018790] ring-1 ring-[#018790]/25">
            04 / EDUCATION &amp; CAREER TRAJECTORY
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#005461] sm:text-4xl">
            Academic Background &amp; Milestones
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Building a rigorous engineering foundation at Najran University while applying teamwork and architecture skills in national hackathons.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {milestones.map((item, idx) => {
            const Icon = ICONS[idx] ?? GraduationCap;
            return (
              <div
                key={item.title}
                className="relative flex flex-col justify-between rounded-2xl border border-[#018790]/20 bg-white p-6 shadow-xs transition hover:border-[#00B7B5] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-[#F4F4F4] px-3 py-1 font-mono text-xs font-bold text-[#018790]">
                      {item.period}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#005461] text-[#00B7B5]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#005461]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#018790]">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 h-1 w-16 rounded-full bg-[#00B7B5]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
