"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Cloud,
  Router,
  Terminal,
  Phone,
  GraduationCap,
} from "lucide-react";
import type { PortfolioIdentity } from "@/types/portfolio";

interface HeroSectionProps {
  identity: PortfolioIdentity;
  liveDemoUrl: string;
}

const ARCHITECTURE_NODES = [
  {
    id: "tcpip",
    label: "TCP/IP & Routing",
    protocol: "OSPF • Static • VLSM",
    detail:
      "Multi-subnet IP addressing, default gateways, and resilient layer-3 routing path verification.",
    metrics: [
      { key: "Protocols", value: "TCP/IP, OSPF, NAT" },
      { key: "Switching", value: "VLANs, 802.1Q, STP" },
      { key: "Simulation", value: "Cisco Packet Tracer" },
    ],
  },
  {
    id: "security",
    label: "Cybersecurity",
    protocol: "ACLs • Zero-Trust • Consent",
    detail:
      "Traffic isolation across zones with extended ACLs, DMZ separation, and consent-gated data access.",
    metrics: [
      { key: "Perimeter", value: "Extended ACLs & PAT" },
      { key: "Governance", value: "Least-Privilege RBAC" },
      { key: "Data Safety", value: "Consent & Privacy" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & Systems",
    protocol: "VPC • Open Banking • Next.js",
    detail:
      "Connecting network engineering fundamentals with modern cloud web architectures and API integration.",
    metrics: [
      { key: "Cloud Design", value: "Segmented VPC Zones" },
      { key: "Hackathon", value: "Amad 2026 — Raqamat" },
      { key: "Deployment", value: "Cloud-Hosted Prototype" },
    ],
  },
];

export function HeroSection({ identity, liveDemoUrl }: HeroSectionProps) {
  const [activeNodeId, setActiveNodeId] = useState(ARCHITECTURE_NODES[0].id);
  const activeNode =
    ARCHITECTURE_NODES.find((n) => n.id === activeNodeId) ?? ARCHITECTURE_NODES[0];

  return (
    <section
      id="top"
      className="bg-network-grid relative overflow-hidden border-b border-[#018790]/20 bg-[#F4F4F4] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Primary Identity & CTAs */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#018790]/35 bg-white px-3.5 py-1.5 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#00B7B5]" />
              <span className="font-mono text-xs font-semibold text-[#005461]">
                {identity.university} • {identity.degree}
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-[#005461] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {identity.name}
            </h1>

            <p className="mt-3 text-base font-semibold text-[#018790] sm:text-lg">
              {identity.headline}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700">
              {identity.tagline}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#raqamat"
                className="inline-flex items-center gap-2 rounded-xl bg-[#005461] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#018790]"
              >
                Explore Projects &amp; Labs
                <ArrowRight className="h-4 w-4 text-[#00B7B5]" />
              </a>

              <a
                href={liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#018790] bg-white px-5 py-3 text-sm font-semibold text-[#005461] shadow-xs transition hover:border-[#00B7B5] hover:bg-[#005461] hover:text-white"
              >
                Smart Financial Identity Demo
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-[#018790] hover:text-[#005461]"
              >
                <Phone className="h-4 w-4 text-[#018790]" />
                {identity.phone}
              </a>
            </div>

            {/* Quick Summary Strip */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#018790]/20 bg-white px-4 py-3 shadow-xs">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#018790]">
                  <Router className="h-3.5 w-3.5 text-[#00B7B5]" />
                  Core Craft
                </div>
                <p className="mt-1 text-sm font-bold text-[#005461]">
                  TCP/IP, Routing &amp; Switching
                </p>
              </div>

              <div className="rounded-xl border border-[#018790]/20 bg-white px-4 py-3 shadow-xs">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#018790]">
                  <GraduationCap className="h-3.5 w-3.5 text-[#00B7B5]" />
                  Institution
                </div>
                <p className="mt-1 text-sm font-bold text-[#005461]">
                  Najran University
                </p>
              </div>

              <div className="rounded-xl border border-[#018790]/20 bg-white px-4 py-3 shadow-xs">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#018790]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#00B7B5]" />
                  Hackathon 2026
                </div>
                <p className="mt-1 text-sm font-bold text-[#005461]">
                  Amad • Team Raqmat
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Network & Architecture Console */}
          <div className="lg:col-span-5">
            <div className="bg-dark-grid overflow-hidden rounded-2xl border border-[#00B7B5]/40 bg-[#005461] text-white shadow-xl">
              {/* Top Console Bar */}
              <div className="flex items-center justify-between border-b border-white/15 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-[#00B7B5]" />
                  <span className="font-mono text-xs font-semibold tracking-wide text-[#F4F4F4]">
                    ARCHITECTURE &amp; NETWORK FOCUS
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018790] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00B7B5]" />
                  ACTIVE LABS
                </span>
              </div>

              {/* Domain Switcher Tabs */}
              <div className="grid grid-cols-3 gap-2 border-b border-white/10 bg-black/15 p-3">
                {ARCHITECTURE_NODES.map((node) => {
                  const isActive = node.id === activeNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNodeId(node.id)}
                      className={`rounded-lg px-2.5 py-2 text-left text-xs font-semibold transition ${
                        isActive
                          ? "bg-[#018790] text-white ring-1 ring-[#00B7B5]"
                          : "bg-white/5 text-white/80 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {node.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Domain Details */}
              <div className="space-y-5 p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#00B7B5]">
                      {activeNode.protocol}
                    </span>
                    <Cloud className="h-4 w-4 text-[#00B7B5]" />
                  </div>
                  <h2 className="mt-1.5 font-display text-xl font-bold text-white">
                    {activeNode.label}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#F4F4F4]/90">
                    {activeNode.detail}
                  </p>
                </div>

                {/* Spec Grid */}
                <div className="space-y-2.5">
                  {activeNode.metrics.map((m) => (
                    <div
                      key={m.key}
                      className="flex items-center justify-between gap-2 rounded-lg border border-white/15 bg-black/20 px-3.5 py-2.5"
                    >
                      <span className="font-mono text-xs text-white/90">
                        {m.key}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#00B7B5]">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CLI Prompt Line */}
                <div className="rounded-lg border border-[#00B7B5]/30 bg-black/25 px-3.5 py-2.5 font-mono text-xs text-[#F4F4F4]">
                  <span className="text-[#00B7B5]">ghazi@najran-net:~$</span>{" "}
                  show profile --focus network,cloud,cybersecurity
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
