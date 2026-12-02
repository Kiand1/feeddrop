"use client";

import React from "react";
import { Check, Crown, ExternalLink, Sparkles, X, Zap } from "lucide-react";
import { PaywallTriggerReason, UsageQuotaState } from "@/types/studio";

interface PaywallModalProps {
  open: boolean;
  reason: PaywallTriggerReason;
  quota: UsageQuotaState;
  onClose: () => void;
}

const MONTHLY_CHECKOUT_URL =
  process.env.NEXT_PUBLIC_LEMONSQUEEZY_MONTHLY_URL ||
  "https://feeddrop.lemonsqueezy.com/checkout/buy/creator-pro-monthly";

const LIFETIME_CHECKOUT_URL =
  process.env.NEXT_PUBLIC_LEMONSQUEEZY_LIFETIME_URL ||
  "https://feeddrop.lemonsqueezy.com/checkout/buy/early-bird-lifetime";

export function PaywallModal({
  open,
  reason,
  quota,
  onClose,
}: PaywallModalProps) {
  if (!open) return null;

  const headline =
    reason === "search"
      ? `You've used ${quota.freeSearchesUsed}/${quota.maxFreeSearches} free live competitor feeds`
      : reason === "diagnose"
        ? `You've used ${quota.freeDiagnosesUsed}/${quota.maxFreeDiagnoses} free 0.5s AI Eye-Test`
        : "Unlock Unlimited FeedDrop Studio";

  const subtext =
    reason === "search"
      ? "Upgrade to pull unlimited live YouTube search feeds and benchmark every upload before hitting publish."
      : reason === "diagnose"
        ? "Run unlimited multimodal AI contrast & mobile-legibility eye-tests across all your thumbnail variants."
        : "Built for YouTube creators and thumbnail designers who want higher CTR before publishing.";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Upgrade to FeedDrop Pro"
    >
      <div className="relative w-full max-w-[680px] overflow-hidden rounded-2xl border border-[#27272A] bg-[#09090B] shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        {/* Top subtle glow */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/60 to-transparent" />

        <div className="flex items-start justify-between border-b border-[#27272A] px-6 py-5">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-0.5 text-[11px] font-medium text-red-300">
              <Sparkles className="h-3 w-3" />
              <span>FeedDrop Early-Bird Access</span>
            </div>
            <h2 className="mt-2.5 text-lg font-semibold tracking-tight text-white">
              {headline}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
              {subtext}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-[#18181B] hover:text-white"
            aria-label="Close upgrade modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Two Plan Cards */}
        <div className="grid gap-4 p-6 sm:grid-cols-2">
          {/* Creator Pro Monthly */}
          <div className="flex flex-col justify-between rounded-xl border border-[#27272A] bg-[#18181B] p-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">
                  Creator Pro
                </span>
                <Zap className="h-4 w-4 text-zinc-400" />
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-bold tracking-tight text-white">
                  $9
                </span>
                <span className="text-xs text-zinc-400">/month</span>
              </div>
              <p className="mt-1.5 text-xs text-zinc-400">
                Flexible monthly access for active channels.
              </p>

              <ul className="mt-4 space-y-2.5 text-xs text-zinc-300">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Unlimited live competitor feeds</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>50 AI 0.5s Eye-Tests / month</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>High-res A/B PNG comparison exports</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Cancel anytime in 1 click</span>
                </li>
              </ul>
            </div>

            <a
              href={MONTHLY_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-zinc-500 hover:bg-zinc-800"
            >
              <span>Start Creator Pro — $9/mo</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Early-Bird Lifetime Deal */}
          <div className="relative flex flex-col justify-between rounded-xl border border-amber-500/40 bg-gradient-to-b from-amber-500/[0.08] to-[#18181B] p-5 shadow-[0_0_32px_rgba(245,158,11,0.08)]">
            <span className="absolute -top-2.5 right-4 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-950">
              Limited Founder Access
            </span>

            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">
                  Early-Bird Lifetime Deal
                </span>
                <Crown className="h-4 w-4 text-amber-400" />
              </div>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="text-3xl font-bold tracking-tight text-white">
                  $29
                </span>
                <span className="text-xs text-amber-300/90">one-time</span>
                <span className="ml-1 text-xs text-zinc-500 line-through">
                  $108/yr
                </span>
              </div>
              <p className="mt-1.5 text-xs text-zinc-300">
                Pay once, own FeedDrop forever. No recurring subscription.
              </p>

              <ul className="mt-4 space-y-2.5 text-xs text-zinc-200">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-amber-400" />
                  <span>Unlimited live competitor feeds forever</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-amber-400" />
                  <span>Priority 0.5s AI Eye-Tests & future models</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-amber-400" />
                  <span>Clean client-ready A/B export cards</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-amber-400" />
                  <span>All future Pro features included</span>
                </li>
              </ul>
            </div>

            <a
              href={LIFETIME_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              <span>Claim Lifetime Deal — $29</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Footer note */}
        <div className="flex items-center justify-between border-t border-[#27272A] bg-[#0B0B0E] px-6 py-3 text-[11px] text-zinc-500">
          <span>Secure checkout powered by Lemon Squeezy</span>
          <button
            type="button"
            onClick={onClose}
            className="text-zinc-400 transition-colors hover:text-zinc-200"
          >
            Continue previewing locally
          </button>
        </div>
      </div>
    </div>
  );
}
