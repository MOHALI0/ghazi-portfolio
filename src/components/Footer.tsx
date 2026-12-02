import { Network, ArrowUpRight, Phone } from "lucide-react";
import { LinkedInIcon } from "@/components/LinkedInIcon";
import type { PortfolioIdentity } from "@/types/portfolio";

interface FooterProps {
  identity: PortfolioIdentity;
  liveDemoUrl: string;
}

export function Footer({ identity, liveDemoUrl }: FooterProps) {
  return (
    <footer className="bg-[#005461] text-[#F4F4F4]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-8 md:flex-row md:items-center">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#018790] text-[#00B7B5] ring-1 ring-[#00B7B5]/40">
              <Network className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                {identity.name}
              </h3>
              <p className="mt-0.5 text-sm text-[#F4F4F4]/85">
                {identity.headline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${identity.phone}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 font-mono text-xs font-semibold text-white transition hover:border-[#00B7B5] hover:bg-[#018790]"
            >
              <Phone className="h-3.5 w-3.5 text-[#00B7B5]" />
              {identity.phone}
            </a>
            <a
              href={identity.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-[#00B7B5] hover:bg-[#018790]"
            >
              <LinkedInIcon className="h-3.5 w-3.5 text-[#00B7B5]" />
              LinkedIn
            </a>
            <a
              href={liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#00B7B5] px-3.5 py-2 text-xs font-bold text-[#005461] transition hover:bg-white"
            >
              Raqamat Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-[#F4F4F4]/75 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {identity.name}. Najran University — Computer Networks.
          </p>
          <p className="font-mono">
            Project assets &amp; diagrams managed in{" "}
            <span className="text-[#00B7B5]">raqamat/</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
