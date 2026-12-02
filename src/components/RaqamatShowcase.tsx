"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  Users,
  Database,
  ShieldAlert,
  Layers,
  PlayCircle,
  Maximize2,
  FolderGit2,
  CheckCircle2,
  Sparkles,
  FileCheck2,
} from "lucide-react";
import type { FeaturedProject } from "@/types/portfolio";
import { ImageLightbox } from "@/components/ImageLightbox";

interface RaqamatShowcaseProps {
  project: FeaturedProject;
}

type CaseStudyTab = "overview" | "pipeline" | "prototype" | "gallery";

const TABS: { id: CaseStudyTab; label: string }[] = [
  { id: "overview", label: "Overview & Team" },
  { id: "pipeline", label: "Data Pipeline & Privacy" },
  { id: "prototype", label: "Prototype & Roadmap" },
  { id: "gallery", label: "Screens & Video Demo" },
];

export function RaqamatShowcase({ project }: RaqamatShowcaseProps) {
  const [activeTab, setActiveTab] = useState<CaseStudyTab>("overview");
  const [lightbox, setLightbox] = useState<{
    src: string;
    title: string;
    caption?: string;
  } | null>(null);

  return (
    <section
      id="raqamat"
      className="border-b border-[#018790]/20 bg-[#F4F4F4] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Eyebrow */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#018790] ring-1 ring-[#018790]/25">
              02 / FEATURED HACKATHON CASE STUDY
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#005461] sm:text-4xl">
              {project.title}{" "}
              <span className="font-sans text-2xl font-bold text-[#018790] sm:text-3xl" dir="rtl">
                ({project.arabicTitle})
              </span>
            </h2>
            <p className="mt-2 max-w-3xl text-base text-slate-700">
              {project.subtitle} — Built by{" "}
              <strong className="text-[#005461]">{project.team.name}</strong> (
              <span dir="rtl">{project.team.arabicName}</span>) for{" "}
              <strong className="text-[#005461]">{project.event.name}</strong>{" "}
              ({project.event.organizers}, {project.event.year}).
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-[#018790]/30 bg-white px-3 py-1.5 font-mono text-xs text-[#005461]">
            <FolderGit2 className="h-4 w-4 text-[#018790]" />
            <span>Assets Folder: {project.assetFolder}</span>
          </div>
        </div>

        {/* Flagship Dark-Teal Banner Card */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#005461]/20 bg-white shadow-lg">
          <div className="bg-dark-grid relative bg-[#005461] px-6 py-7 text-white sm:px-8 sm:py-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="space-y-3">
                {/* Organizers Logo Strip */}
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018790] px-3 py-1 font-mono text-xs font-semibold text-white ring-1 ring-[#00B7B5]/60">
                    <Award className="h-3.5 w-3.5 text-[#00B7B5]" />
                    {project.event.name} ({project.event.arabicName}) • {project.event.year}
                  </span>
                  <div className="flex items-center gap-4 opacity-95">
                    <img
                      src={project.assets.tuwaiqLogo}
                      alt="Tuwaiq Academy Logo"
                      className="h-6 w-auto object-contain"
                    />
                    <span className="h-4 w-px bg-white/30" />
                    <img
                      src={project.assets.alinmaLogo}
                      alt="Alinma Bank Logo"
                      className="h-6 w-auto object-contain"
                    />
                  </div>
                </div>

                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Consent-First Open Banking &amp; AI Analytics Platform
                </h3>
                <p className="max-w-3xl text-sm leading-relaxed text-[#F4F4F4]/90 sm:text-base">
                  Eliminating repetitive financial verification by creating one
                  consent-backed financial profile that powers faster, smarter
                  decisions across Sales, Marketing, Risk, and Compliance / AML.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#00B7B5] px-5 py-3 text-sm font-bold text-[#005461] shadow-md transition hover:bg-white"
                >
                  Open Live Dashboard Demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveTab("gallery")}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-[#00B7B5] hover:bg-[#018790]"
                >
                  <PlayCircle className="h-4 w-4 text-[#00B7B5]" />
                  Watch Video Demo
                </button>
              </div>
            </div>

            {/* Interactive Case-Study Tab Bar */}
            <div
              className="mt-7 flex flex-wrap gap-2 border-t border-white/15 pt-5"
              role="tablist"
              aria-label="Smart Financial Identity Case Study Sections"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-lg px-4 py-2 text-xs font-bold transition sm:text-sm ${
                      isActive
                        ? "bg-white text-[#005461] shadow-sm"
                        : "bg-white/10 text-white/90 hover:bg-white/20"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content Body */}
          <div className="p-6 sm:p-8">
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Problem & Solution */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-[#F4F4F4] p-6">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#018790]">
                      01 / THE PROBLEM
                    </span>
                    <h4 className="mt-2 font-display text-lg font-bold text-[#005461]">
                      Fragmented Verification &amp; Slow Banking Decisions
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                      {project.problem}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#018790]/35 bg-[#005461] p-6 text-white">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#00B7B5]">
                      02 / THE SOLUTION
                    </span>
                    <h4 className="mt-2 font-display text-lg font-bold text-white">
                      Unified Digital Financial Identity
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#F4F4F4]/90">
                      {project.solution}
                    </p>
                  </div>
                </div>

                {/* Research & Alignment + Team Raqmat */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="rounded-xl border border-[#018790]/20 bg-white p-6 lg:col-span-6">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#018790]">
                      <FileCheck2 className="h-4 w-4 text-[#005461]" />
                      Research &amp; Market Alignment
                    </div>
                    <h4 className="mt-2 font-display text-lg font-bold text-[#005461]">
                      Validated with Customers, Bank Staff &amp; Specialists
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                      {project.researchAlignment}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#018790]/25 bg-[#F4F4F4] px-2.5 py-1 font-mono text-xs font-semibold text-[#005461]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#018790]/20 bg-[#F4F4F4] p-6 lg:col-span-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#018790]">
                        <Users className="h-4 w-4 text-[#005461]" />
                        {project.team.name} (<span dir="rtl">{project.team.arabicName}</span>)
                      </div>
                      <span className="rounded-full bg-[#005461] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#00B7B5]">
                        4 Members
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {project.team.members.map((member) => (
                        <div
                          key={member.name}
                          className={`rounded-lg border p-3.5 ${
                            member.isOwner
                              ? "border-[#00B7B5] bg-[#005461] text-white shadow-sm"
                              : "border-[#018790]/20 bg-white text-[#005461]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold">
                              {member.name}
                            </span>
                            {member.isOwner && (
                              <span className="rounded bg-[#00B7B5] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#005461]">
                                PORTFOLIO
                              </span>
                            )}
                          </div>
                          <p
                            dir="rtl"
                            className={`mt-1 text-xs ${
                              member.isOwner ? "text-[#F4F4F4]/90" : "text-slate-600"
                            }`}
                          >
                            {member.arabicName}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "pipeline" && (
              <div className="space-y-8">
                {/* Clickable SVG Architecture Diagram */}
                <div className="rounded-xl border border-[#018790]/25 bg-[#F4F4F4] p-4 sm:p-5">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#018790]">
                        SYSTEM DATA FLOW &amp; CONSENT ARCHITECTURE
                      </span>
                      <p className="text-xs text-slate-600">
                        Stored at <code className="font-mono text-[#005461]">public{project.assets.architectureDiagram}</code>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: project.assets.architectureDiagram,
                          title: "Smart Financial Identity — Consent-First Data & AI Architecture",
                          caption:
                            "End-to-end architecture mapping customer-provided, Open Banking, SIMAH credit, and AI analytical inputs through sanitization into role-based departmental insights.",
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#005461] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#018790]"
                    >
                      <Maximize2 className="h-3.5 w-3.5 text-[#00B7B5]" />
                      Zoom Diagram
                    </button>
                  </div>
                  <img
                    src={project.assets.architectureDiagram}
                    alt="Smart Financial Identity Data & AI Architecture Diagram"
                    onClick={() =>
                      setLightbox({
                        src: project.assets.architectureDiagram,
                        title: "Smart Financial Identity — Consent-First Data & AI Architecture",
                        caption:
                          "End-to-end architecture mapping authorized sources through validation, deduplication, standardization, and AI feature extraction.",
                      })
                    }
                    className="w-full cursor-pointer rounded-lg border border-[#018790]/20 bg-white object-contain"
                  />
                </div>

                {/* Data Sources + Processing */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="rounded-xl border border-[#018790]/20 bg-white p-6">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#018790]">
                      <Database className="h-4 w-4 text-[#005461]" />
                      Data Sources (Consent &amp; Authorization)
                    </div>
                    <div className="mt-4 space-y-3">
                      {project.dataSources.map((src) => (
                        <div
                          key={src.title}
                          className="rounded-lg border border-slate-200 bg-[#F4F4F4] p-3.5"
                        >
                          <h4 className="text-sm font-bold text-[#005461]">
                            {src.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-700">
                            {src.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#018790]/20 bg-white p-6">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#018790]">
                      <Layers className="h-4 w-4 text-[#005461]" />
                      Data Cleaning &amp; Preparation Pipeline
                    </div>
                    <div className="mt-4 space-y-3">
                      {project.dataProcessing.map((proc) => (
                        <div
                          key={proc.step}
                          className="flex gap-3 rounded-lg border border-slate-200 bg-[#F4F4F4] p-3.5"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#005461] font-mono text-xs font-bold text-[#00B7B5]">
                            {proc.step}
                          </span>
                          <div>
                            <h4 className="text-sm font-bold text-[#005461]">
                              {proc.title}
                            </h4>
                            <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                              {proc.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Challenges & Future Data Needs */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="rounded-xl border border-[#018790]/25 bg-[#F4F4F4] p-5">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#018790]">
                      <ShieldAlert className="h-4 w-4 text-[#005461]" />
                      Privacy &amp; Integration Challenges
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {project.challengesAndNeeds.challenge}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#005461]/25 bg-[#005461] p-5 text-white">
                    <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#00B7B5]">
                      <Sparkles className="h-4 w-4" />
                      Future Dataset &amp; Validation Need
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#F4F4F4]/90">
                      {project.challengesAndNeeds.futureNeed}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "prototype" && (
              <div className="space-y-8">
                {/* Department Role-Tailored Views */}
                <div>
                  <h4 className="font-display text-lg font-bold text-[#005461]">
                    Prototype Views — Unified Profile &amp; Bank Department Modules
                  </h4>
                  <p className="mt-1 text-sm text-slate-600">
                    Each department sees role-specific analytics extracted from the same consent-verified financial identity.
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {project.departmentViews.map((view) => (
                      <div
                        key={view.role}
                        className="rounded-xl border border-[#018790]/25 bg-[#F4F4F4] p-4"
                      >
                        <h5 className="text-sm font-bold text-[#005461]">
                          {view.role}
                        </h5>
                        <p className="mt-2 text-xs leading-relaxed text-slate-700">
                          {view.focus}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4-Phase Roadmap */}
                <div>
                  <h4 className="font-display text-lg font-bold text-[#005461]">
                    Delivery &amp; AI Integration Roadmap
                  </h4>
                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-4">
                    {project.roadmap.map((item) => {
                      const done = item.status === "completed";
                      return (
                        <div
                          key={item.phase}
                          className={`rounded-xl border p-5 ${
                            done
                              ? "border-[#00B7B5] bg-[#005461] text-white"
                              : "border-[#018790]/25 bg-white text-[#0F172A]"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`font-mono text-xs font-bold ${
                                done ? "text-[#00B7B5]" : "text-[#018790]"
                              }`}
                            >
                              STAGE {item.phase}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                                done
                                  ? "bg-[#00B7B5] text-[#005461]"
                                  : "bg-[#F4F4F4] text-[#005461]"
                              }`}
                            >
                              {done && <CheckCircle2 className="h-3 w-3" />}
                              {item.progress}
                            </span>
                          </div>
                          <h5
                            className={`mt-3 font-display text-base font-bold ${
                              done ? "text-white" : "text-[#005461]"
                            }`}
                          >
                            {item.title}
                          </h5>
                          <p
                            className={`mt-2 text-xs leading-relaxed ${
                              done ? "text-[#F4F4F4]/90" : "text-slate-600"
                            }`}
                          >
                            {item.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="rounded-xl border border-[#018790]/20 bg-[#F4F4F4] p-5">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#018790]">
                    PRESENTATION &amp; PROTOTYPE TECH STACK
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#018790]/30 bg-white px-3.5 py-1.5 font-mono text-xs font-bold text-[#005461] shadow-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "gallery" && (
              <div className="space-y-8">
                {/* Embedded Walkthrough Video */}
                <div className="overflow-hidden rounded-xl border border-[#018790]/25 bg-[#005461] p-4 sm:p-5">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-white">
                    <div>
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#00B7B5]">
                        PROTOTYPE WALKTHROUGH VIDEO
                      </span>
                      <h4 className="font-display text-base font-bold">
                        Smart Financial Identity Dashboard Recording (Amad Hackathon 2026)
                      </h4>
                    </div>
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#00B7B5] px-3 py-1.5 text-xs font-bold text-[#005461] transition hover:bg-white"
                    >
                      Try Live App
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <video
                    controls
                    preload="metadata"
                    poster={project.assets.heroBanner}
                    className="aspect-video w-full rounded-lg border border-white/15 bg-black"
                  >
                    <source
                      src={project.assets.walkthroughVideo}
                      type="video/mp4"
                    />
                    Your browser does not support embedded MP4 playback.
                  </video>
                </div>

                {/* Extracted Prototype Screens */}
                <div>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-[#005461]">
                      Captured Prototype Interfaces ({project.assets.screenshots.length} Screens)
                    </h4>
                    <span className="font-mono text-xs text-[#018790]">
                      Click any screen to zoom
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {project.assets.screenshots.map((shot) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() =>
                          setLightbox({
                            src: shot.src,
                            title: shot.title,
                            caption: shot.caption,
                          })
                        }
                        className="group flex flex-col overflow-hidden rounded-xl border border-[#018790]/20 bg-[#F4F4F4] text-left transition hover:border-[#00B7B5] hover:bg-white hover:shadow-md"
                      >
                        <div className="relative aspect-video w-full overflow-hidden bg-[#0F172A]">
                          <img
                            src={shot.src}
                            alt={shot.title}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                          />
                          <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-[#005461]/90 px-2 py-1 font-mono text-[10px] font-semibold text-white">
                            <Maximize2 className="h-3 w-3 text-[#00B7B5]" />
                            Inspect
                          </span>
                        </div>
                        <div className="p-4">
                          <h5 className="text-sm font-bold text-[#005461]">
                            {shot.title}
                          </h5>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {shot.caption}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <ImageLightbox
        isOpen={Boolean(lightbox)}
        src={lightbox?.src ?? ""}
        title={lightbox?.title ?? ""}
        caption={lightbox?.caption}
        onClose={() => setLightbox(null)}
      />
    </section>
  );
}
