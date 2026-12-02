"use client";

import { useEffect } from "react";
import { X, Maximize2 } from "lucide-react";

interface ImageLightboxProps {
  isOpen: boolean;
  src: string;
  title: string;
  caption?: string;
  onClose: () => void;
}

export function ImageLightbox({
  isOpen,
  src,
  title,
  caption,
  onClose,
}: ImageLightboxProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#005461]/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#00B7B5]/40 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#018790]/15 bg-[#005461] px-5 py-3.5 text-white">
          <div className="flex items-center gap-2.5">
            <Maximize2 className="h-4 w-4 text-[#00B7B5]" />
            <h3 className="font-display text-sm font-semibold sm:text-base">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 text-white transition hover:border-[#00B7B5] hover:bg-[#018790]"
            aria-label="Close preview"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto bg-[#F4F4F4] p-4 sm:p-6">
          <img
            src={src}
            alt={title}
            className="max-h-[72vh] w-auto max-w-full rounded-lg border border-[#018790]/20 bg-white object-contain shadow-sm"
          />
        </div>

        {caption && (
          <div className="border-t border-[#018790]/15 bg-white px-5 py-3 text-sm text-slate-700">
            {caption}
          </div>
        )}
      </div>
    </div>
  );
}
