"use client";

import { useState } from "react";
import { Network, Terminal, Maximize2, X, FolderOpen } from "lucide-react";
import type { NetworkLab } from "@/types/portfolio";
import { ImageLightbox } from "@/components/ImageLightbox";

interface NetworkLabsSectionProps {
  labs: NetworkLab[];
}

export function NetworkLabsSection({ labs }: NetworkLabsSectionProps) {
  const categories = ["All", ...Array.from(new Set(labs.map((l) => l.category)))];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeLab, setActiveLab] = useState<NetworkLab | null>(null);
  const [zoomDiagram, setZoomDiagram] = useState<NetworkLab | null>(null);

  const visibleLabs =
    selectedCategory === "All"
      ? labs
      : labs.filter((l) => l.category === selectedCategory);

  return (
    <section
      id="labs"
      className="border-b border-[#018790]/15 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-md bg-[#F4F4F4] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#018790] ring-1 ring-[#018790]/25">
              03 / NETWORK ARCHITECTURE &amp; PACKET TRACER LABS
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#005461] sm:text-4xl">
              Topologies, Routing Labs &amp; Security Blueprints
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Modular lab templates organized under <code className="rounded bg-[#F4F4F4] px-1.5 py-0.5 font-mono text-xs text-[#005461]">raqamat/</code> — easily swappable with exported Cisco Packet Tracer screenshots or <code className="rounded bg-[#F4F4F4] px-1.5 py-0.5 font-mono text-xs text-[#005461]">.pkt</code> topology captures.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = cat === selectedCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                    isActive
                      ? "bg-[#005461] text-white shadow-xs"
                      : "border border-[#018790]/25 bg-[#F4F4F4] text-[#005461] hover:border-[#00B7B5]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lab Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {visibleLabs.map((lab) => (
            <article
              key={lab.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#018790]/20 bg-[#F4F4F4]/60 transition hover:border-[#00B7B5] hover:bg-white hover:shadow-lg"
            >
              {/* Topology SVG Preview */}
              <div
                onClick={() => setZoomDiagram(lab)}
                className="relative cursor-pointer overflow-hidden border-b border-[#018790]/15 bg-[#F4F4F4] p-3"
              >
                <img
                  src={lab.diagram}
                  alt={lab.title}
                  className="aspect-[15/8] w-full rounded-lg bg-white object-contain transition duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute right-5 bottom-5 inline-flex items-center gap-1 rounded-md bg-[#005461]/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
                  <Maximize2 className="h-3 w-3 text-[#00B7B5]" />
                  Zoom Topology
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="font-mono text-[11px] font-bold tracking-wider text-[#018790]">
                    {lab.badge}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#005461]">
                    {lab.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {lab.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {lab.protocols.map((proto) => (
                      <span
                        key={proto}
                        className="rounded-md border border-[#018790]/20 bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-[#005461]"
                      >
                        {proto}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#018790]/15 pt-4">
                  <span className="flex min-w-0 items-center gap-1.5 font-mono text-[11px] text-slate-600">
                    <FolderOpen className="h-3.5 w-3.5 shrink-0 text-[#018790]" />
                    <span className="truncate">{lab.assetRef}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveLab(lab)}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#005461] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#018790]"
                  >
                    <Terminal className="h-3.5 w-3.5 text-[#00B7B5]" />
                    Inspect Lab Specs
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lab Specs Modal */}
      {activeLab && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#005461]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeLab.title}
          onClick={() => setActiveLab(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#00B7B5]/40 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 bg-[#005461] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <Network className="h-5 w-5 text-[#00B7B5]" />
                <div>
                  <span className="block font-mono text-[11px] font-semibold text-[#00B7B5]">
                    {activeLab.badge}
                  </span>
                  <h3 className="font-display text-lg font-bold">
                    {activeLab.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveLab(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 text-white hover:bg-[#018790]"
                aria-label="Close lab details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <img
                src={activeLab.diagram}
                alt={activeLab.title}
                className="w-full rounded-xl border border-[#018790]/20 bg-[#F4F4F4] object-contain p-2"
              />

              <p className="text-sm leading-relaxed text-slate-700">
                {activeLab.summary}
              </p>

              {/* Subnet / Policy Table */}
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#018790]">
                  Addressing &amp; Security Zones
                </h4>
                <div className="mt-2.5 overflow-x-auto rounded-xl border border-[#018790]/20">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#F4F4F4] font-mono text-xs text-[#005461]">
                      <tr>
                        <th className="px-4 py-2.5 font-bold">Segment / Zone</th>
                        <th className="px-4 py-2.5 font-bold">Subnet CIDR</th>
                        <th className="px-4 py-2.5 font-bold">Policy / Function</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {activeLab.subnets.map((sub) => (
                        <tr key={sub.vlan} className="bg-white">
                          <td className="px-4 py-2.5 font-semibold text-[#005461]">
                            {sub.vlan}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-xs text-[#018790]">
                            {sub.cidr}
                          </td>
                          <td className="px-4 py-2.5 text-slate-700">
                            {sub.policy}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* CLI Verification Snippet */}
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#018790]">
                  Configuration &amp; Verification Reference
                </h4>
                <pre className="mt-2.5 overflow-x-auto rounded-xl bg-[#005461] p-4 font-mono text-xs leading-relaxed text-[#F4F4F4]">
                  {activeLab.cliSnippet.join("\n")}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      <ImageLightbox
        isOpen={Boolean(zoomDiagram)}
        src={zoomDiagram?.diagram ?? ""}
        title={zoomDiagram?.title ?? ""}
        caption={zoomDiagram?.summary}
        onClose={() => setZoomDiagram(null)}
      />
    </section>
  );
}
