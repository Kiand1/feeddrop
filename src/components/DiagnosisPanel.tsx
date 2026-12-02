"use client";

import React from "react";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  Loader2,
  RefreshCw,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { DiagnosisResult, VariantId } from "@/types/studio";

interface DiagnosisPanelProps {
  open: boolean;
  onClose: () => void;
  loading: boolean;
  error: string | null;
  result: DiagnosisResult | null;
  thumbnailUrl: string | null;
  title: string;
  activeVariantId: VariantId;
  onRerun: () => void;
}

export function DiagnosisPanel({
  open,
  onClose,
  loading,
  error,
  result,
  thumbnailUrl,
  title,
  activeVariantId,
  onRerun,
}: DiagnosisPanelProps) {
  if (!open) return null;

  const score = result?.glanceScore ?? 0;
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (score / 100) * circumference;

  const scoreColor =
    score >= 80
      ? "text-emerald-400 stroke-emerald-400"
      : score >= 62
        ? "text-amber-400 stroke-amber-400"
        : "text-red-400 stroke-red-400";

  const readabilityBadgeClass =
    result?.mobileReadability === "High"
      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
      : result?.mobileReadability === "Medium"
        ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
        : "border-red-500/30 bg-red-500/10 text-red-300";

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="0.5s AI Eye-Test Diagnosis"
    >
      {/* Click outside to dismiss */}
      <div className="flex-1" onClick={onClose} />

      <div className="flex h-full w-full max-w-[430px] flex-col border-l border-[#27272A] bg-[#09090B] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#27272A] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/15 text-indigo-300">
              <Eye className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">
                0.5s AI First-Glance Diagnosis
              </h2>
              <p className="text-[11px] text-zinc-400">
                Variant {activeVariantId} vs top 3 feed competitors
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-[#18181B] hover:text-white"
            aria-label="Close diagnosis drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {/* Evaluated Asset Preview */}
          <div className="overflow-hidden rounded-xl border border-[#27272A] bg-[#18181B]">
            <div className="aspect-video w-full bg-zinc-950">
              {thumbnailUrl ? (
                <img
                  src={thumbnailUrl}
                  alt={title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-zinc-500">
                  No thumbnail selected
                </div>
              )}
            </div>
            <div className="border-t border-[#27272A] px-3.5 py-2.5">
              <p className="line-clamp-2 text-xs font-medium text-zinc-200">
                {title || "Untitled Video"}
              </p>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-[#27272A] bg-[#18181B]/60 px-6 py-12 text-center">
              <Loader2 className="h-7 w-7 animate-spin text-indigo-400" />
              <p className="mt-3 text-sm font-medium text-zinc-100">
                Running 0.5-second glance simulation...
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Checking contrast against YouTube canvas, mobile legibility, and
                competitor colors.
              </p>
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-300">
              <div className="flex items-center gap-2 font-medium text-red-200">
                <AlertCircle className="h-4 w-4" />
                <span>Diagnosis failed</span>
              </div>
              <p className="mt-1.5 leading-relaxed">{error}</p>
            </div>
          )}

          {/* Result State */}
          {!loading && !error && result && (
            <>
              {/* Score & Readability Metrics */}
              <div className="grid grid-cols-[116px_1fr] items-center gap-4 rounded-xl border border-[#27272A] bg-[#18181B] p-4">
                <div className="relative flex h-24 w-24 items-center justify-center">
                  <svg className="h-24 w-24 -rotate-90" viewBox="0 0 84 84">
                    <circle
                      cx="42"
                      cy="42"
                      r={radius}
                      fill="none"
                      stroke="#27272A"
                      strokeWidth="6"
                    />
                    <circle
                      cx="42"
                      cy="42"
                      r={radius}
                      fill="none"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      className={`transition-all duration-700 ${scoreColor}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span
                      className={`text-2xl font-bold tabular-nums ${
                        score >= 80
                          ? "text-emerald-400"
                          : score >= 62
                            ? "text-amber-400"
                            : "text-red-400"
                      }`}
                    >
                      {result.glanceScore}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-zinc-500">
                      / 100
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500">
                      First-Glance Score
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {score >= 82
                        ? "Strong Scroll-Stopper"
                        : score >= 65
                          ? "Solid — Needs Contrast Pop"
                          : "High Blend Risk"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-medium ${readabilityBadgeClass}`}
                    >
                      <Smartphone className="h-3 w-3" />
                      <span>Mobile Readability: {result.mobileReadability}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Contrast Alert */}
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>Contrast & Blend Alert</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-amber-100/90">
                  {result.contrastAlert}
                </p>
              </div>

              {/* Actionable Fixes */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    Actionable Packaging Fixes
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[10px] text-zinc-500">
                    <Sparkles className="h-3 w-3" />
                    {result.source === "gemini"
                      ? "Gemini Vision"
                      : result.source === "openai"
                        ? "OpenAI Vision"
                        : "Demo Vision Engine"}
                  </span>
                </div>

                <ol className="space-y-2">
                  {result.actionableFixes.map((fix, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-[#27272A] bg-[#18181B] p-3.5"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <p className="text-xs leading-relaxed text-zinc-200">
                        {fix}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-2 border-t border-[#27272A] bg-[#0B0B0E] px-5 py-3.5">
          <button
            type="button"
            onClick={onRerun}
            disabled={loading}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#27272A] bg-[#18181B] px-3 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:text-white disabled:opacity-60"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Re-test Variant {activeVariantId}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
