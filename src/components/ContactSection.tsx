"use client";

import { useState, type FormEvent } from "react";
import {
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { LinkedInIcon } from "@/components/LinkedInIcon";
import type { PortfolioIdentity } from "@/types/portfolio";

interface ContactSectionProps {
  identity: PortfolioIdentity;
  liveDemoUrl: string;
}

export function ContactSection({ identity, liveDemoUrl }: ContactSectionProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderOrg, setSenderOrg] = useState("");
  const [topic, setTopic] = useState("Networking / IT Role");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(identity.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Fallback ignored in environments without clipboard permissions
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleCopyDraft = async () => {
    const draft = `Hello Ghazi,\n\nFrom: ${senderName}${senderOrg ? ` (${senderOrg})` : ""}\nTopic: ${topic}\n\n${message}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      // Ignore if unavailable
    }
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-md bg-[#F4F4F4] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#018790] ring-1 ring-[#018790]/25">
                05 / CONTACT &amp; CONNECT
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#005461] sm:text-4xl">
                Let&apos;s Connect on Networking, Cloud &amp; Security
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Open to cooperative training, networking &amp; IT roles, Cisco Packet Tracer collaborations, and fintech/cloud engineering projects.
              </p>
            </div>

            <div className="space-y-3.5">
              {/* Phone Card */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#018790]/25 bg-[#F4F4F4] p-4">
                <a
                  href={`tel:${identity.phone}`}
                  className="flex items-center gap-3.5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#005461] text-[#00B7B5]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#018790]">
                      Direct Phone
                    </span>
                    <span className="font-mono text-base font-bold text-[#005461]">
                      {identity.phone}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#018790]/30 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-[#005461] transition hover:border-[#00B7B5]"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#018790]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#018790]" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Card */}
              <a
                href={identity.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl border border-[#018790]/25 bg-[#F4F4F4] p-4 transition hover:border-[#00B7B5] hover:bg-white"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#005461] text-[#00B7B5] transition group-hover:bg-[#018790] group-hover:text-white">
                    <LinkedInIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#018790]">
                      LinkedIn Profile
                    </span>
                    <span className="text-sm font-bold text-[#005461]">
                      Ghazi Al Sedran
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#018790] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Live Hackathon Demo Card */}
              <a
                href={liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl border border-[#018790]/25 bg-[#F4F4F4] p-4 transition hover:border-[#00B7B5] hover:bg-white"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#018790] text-white">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#018790]">
                      Live Hackathon Prototype
                    </span>
                    <span className="text-sm font-bold text-[#005461]">
                      Smart Financial Identity (Raqamat)
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#018790]" />
              </a>

              {/* Location Row */}
              <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white px-4 py-3">
                <MapPin className="h-4 w-4 text-[#018790]" />
                <span className="text-sm font-medium text-slate-700">
                  {identity.location} — {identity.university}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#018790]/25 bg-[#F4F4F4] p-6 shadow-xs sm:p-8">
              <h3 className="font-display text-xl font-bold text-[#005461]">
                Send a Quick Message or Opportunity Brief
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Compose an inquiry below to prepare a message for Ghazi or reach out directly via LinkedIn or phone (<span className="font-mono font-semibold text-[#005461]">{identity.phone}</span>).
              </p>

              {submitted ? (
                <div className="mt-6 space-y-4 rounded-xl border border-[#00B7B5] bg-white p-6">
                  <div className="flex items-center gap-2.5 text-[#005461]">
                    <CheckCircle2 className="h-5 w-5 text-[#018790]" />
                    <h4 className="font-display text-base font-bold">
                      Message Brief Prepared
                    </h4>
                  </div>
                  <p className="text-sm text-slate-700">
                    Your inquiry for <strong className="text-[#005461]">{topic}</strong> is ready. Copy the formatted text below or send it directly via LinkedIn or WhatsApp/Phone ({identity.phone}).
                  </p>
                  <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-[#F4F4F4] p-4 font-mono text-xs whitespace-pre-wrap text-[#0F172A]">
                    {`From: ${senderName}${senderOrg ? ` (${senderOrg})` : ""}\nTopic: ${topic}\n\n${message}`}
                  </pre>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#005461] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#018790]"
                    >
                      {copiedMsg ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#00B7B5]" />
                          Copied to Clipboard
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#00B7B5]" />
                          Copy Message Text
                        </>
                      )}
                    </button>
                    <a
                      href={identity.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#018790] bg-white px-4 py-2 text-xs font-semibold text-[#005461] transition hover:bg-[#F4F4F4]"
                    >
                      Open LinkedIn
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 hover:text-[#005461]"
                    >
                      Edit Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="senderName"
                        className="block text-xs font-bold uppercase tracking-wider text-[#005461]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="senderName"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="e.g., Abdullah Al-Qahtani"
                        className="mt-1.5 w-full rounded-xl border border-[#018790]/30 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#00B7B5] focus:ring-2 focus:ring-[#00B7B5]/25"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="senderOrg"
                        className="block text-xs font-bold uppercase tracking-wider text-[#005461]"
                      >
                        Organization / Team
                      </label>
                      <input
                        id="senderOrg"
                        type="text"
                        value={senderOrg}
                        onChange={(e) => setSenderOrg(e.target.value)}
                        placeholder="e.g., Network Ops / Recruitment"
                        className="mt-1.5 w-full rounded-xl border border-[#018790]/30 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#00B7B5] focus:ring-2 focus:ring-[#00B7B5]/25"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="topic"
                      className="block text-xs font-bold uppercase tracking-wider text-[#005461]"
                    >
                      Inquiry Focus
                    </label>
                    <select
                      id="topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#018790]/30 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#00B7B5] focus:ring-2 focus:ring-[#00B7B5]/25"
                    >
                      <option value="Networking / IT Role">
                        Networking / IT Role or Internship
                      </option>
                      <option value="Cloud & Cybersecurity Collaboration">
                        Cloud &amp; Cybersecurity Collaboration
                      </option>
                      <option value="Smart Financial Identity (Raqamat)">
                        Smart Financial Identity (Raqamat) Project
                      </option>
                      <option value="Cisco Packet Tracer / Lab Discussion">
                        Cisco Packet Tracer / Lab Discussion
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-[#005461]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share opportunity details, project scope, or interview availability..."
                      className="mt-1.5 w-full rounded-xl border border-[#018790]/30 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#00B7B5] focus:ring-2 focus:ring-[#00B7B5]/25"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="font-mono text-xs text-slate-500">
                      Direct phone: {identity.phone}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#005461] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#018790]"
                    >
                      <Send className="h-4 w-4 text-[#00B7B5]" />
                      Prepare Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
