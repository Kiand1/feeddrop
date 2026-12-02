"use client";

import React, { useRef, useState } from "react";
import {
  AlertTriangle,
  Camera,
  Download,
  Flame,
  ImagePlus,
  Loader2,
  Search,
  Shuffle,
  Sparkles,
  Trash2,
  Upload,
  Zap,
} from "lucide-react";
import {
  ThumbnailVariant,
  UsageQuotaState,
  VariantId,
} from "@/types/studio";

interface ControlSidebarProps {
  variants: ThumbnailVariant[];
  activeVariantId: VariantId;
  onSelectVariant: (id: VariantId) => void;
  onUploadVariant: (id: VariantId, file: File) => void;
  onClearVariant: (id: VariantId) => void;
  title: string;
  onTitleChange: (value: string) => void;
  channelName: string;
  onChannelNameChange: (value: string) => void;
  duration: string;
  onDurationChange: (value: string) => void;
  channelAvatarUrl: string | null;
  onUploadAvatar: (file: File) => void;
  onClearAvatar: () => void;
  keyword: string;
  onKeywordChange: (value: string) => void;
  onFetchLiveFeed: () => void;
  isFetchingFeed: boolean;
  onShufflePosition: () => void;
  userPosition: number;
  onRunEyeTest: () => void;
  isDiagnosing: boolean;
  onExportCard: () => void;
  isExporting: boolean;
  quota: UsageQuotaState;
  onOpenPaywall: () => void;
}

const QUICK_KEYWORDS = ["AI coding workflow", "home gym setup", "Next.js SaaS"];

export function ControlSidebar({
  variants,
  activeVariantId,
  onSelectVariant,
  onUploadVariant,
  onClearVariant,
  title,
  onTitleChange,
  channelName,
  onChannelNameChange,
  duration,
  onDurationChange,
  channelAvatarUrl,
  onUploadAvatar,
  onClearAvatar,
  keyword,
  onKeywordChange,
  onFetchLiveFeed,
  isFetchingFeed,
  onShufflePosition,
  userPosition,
  onRunEyeTest,
  isDiagnosing,
  onExportCard,
  isExporting,
  quota,
  onOpenPaywall,
}: ControlSidebarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const activeVariant =
    variants.find((v) => v.id === activeVariantId) ?? variants[0];
  const titleLength = title.length;
  const isTitleLong = titleLength > 60;

  const remainingSearches = Math.max(
    0,
    quota.maxFreeSearches - quota.freeSearchesUsed
  );
  const remainingDiagnoses = Math.max(
    0,
    quota.maxFreeDiagnoses - quota.freeDiagnosesUsed
  );

  const handleFilePicked = (file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    onUploadVariant(activeVariantId, file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFilePicked(file);
  };

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-[#27272A] bg-[#09090B] lg:h-screen lg:w-[360px] lg:border-b-0 lg:border-r">
      {/* Top Studio Brand Bar */}
      <div className="flex items-center justify-between border-b border-[#27272A] px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-rose-600 shadow-[0_0_20px_rgba(239,68,68,0.35)]">
            <Flame className="h-4 w-4 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold tracking-tight text-white">
                FeedDrop
              </span>
              <span className="rounded border border-[#27272A] bg-[#18181B] px-1.5 py-0.5 text-[10px] font-medium text-zinc-400">
                STUDIO
              </span>
            </div>
            <p className="text-[11px] text-zinc-500">
              YouTube Feed Previewer + AI Eye-Test
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenPaywall}
          className="inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-1 text-[11px] font-medium text-amber-300 transition-colors hover:bg-amber-500/20"
        >
          <Zap className="h-3 w-3" />
          <span>Pro</span>
        </button>
      </div>

      {/* Scrollable Controls */}
      <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4">
        {/* 1. Thumbnail A/B/C Uploader */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              1. Thumbnail Variants (A / B / C)
            </label>
            {activeVariant.previewUrl && (
              <button
                type="button"
                onClick={() => onClearVariant(activeVariantId)}
                className="inline-flex items-center gap-1 text-[11px] text-zinc-500 transition-colors hover:text-red-400"
              >
                <Trash2 className="h-3 w-3" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {/* Active Variant Switcher */}
          <div className="grid grid-cols-3 gap-1.5">
            {variants.map((variant) => {
              const isActive = variant.id === activeVariantId;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => onSelectVariant(variant.id)}
                  className={`group relative overflow-hidden rounded-lg border p-1.5 text-left transition-all ${
                    isActive
                      ? "border-zinc-300 bg-[#18181B] shadow-sm"
                      : "border-[#27272A] bg-[#121215] hover:border-zinc-700"
                  }`}
                >
                  <div className="aspect-video w-full overflow-hidden rounded bg-[#09090B]">
                    {variant.previewUrl ? (
                      <img
                        src={variant.previewUrl}
                        alt={variant.label}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-zinc-600">
                        <ImagePlus className="h-3.5 w-3.5" />
                      </div>
                    )}
                  </div>
                  <div className="mt-1.5 flex items-center justify-between px-0.5">
                    <span
                      className={`text-[11px] font-medium ${
                        isActive ? "text-white" : "text-zinc-400"
                      }`}
                    >
                      {variant.label}
                    </span>
                    {variant.previewUrl && (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          variant.isSample ? "bg-zinc-500" : "bg-emerald-400"
                        }`}
                        title={variant.isSample ? "Sample asset" : "Uploaded"}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Drag-and-Drop Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className={`group flex cursor-pointer items-center gap-3 rounded-xl border border-dashed px-3.5 py-3 transition-all ${
              isDragging
                ? "border-red-500 bg-red-500/10"
                : "border-[#27272A] bg-[#18181B]/70 hover:border-zinc-600 hover:bg-[#18181B]"
            }`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#27272A] bg-[#09090B] text-zinc-300 transition-colors group-hover:text-white">
              <Upload className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-zinc-200">
                Drop image for {activeVariant.label} or{" "}
                <span className="text-white underline underline-offset-2">
                  browse
                </span>
              </p>
              <p className="mt-0.5 truncate text-[11px] text-zinc-500">
                {activeVariant.fileName
                  ? `Active: ${activeVariant.fileName}`
                  : "1280×720 PNG, JPG or WebP · Instant local preview"}
              </p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                handleFilePicked(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </div>
        </section>

        <div className="h-px bg-[#27272A]/80" />

        {/* 2. Video Metadata Inputs */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <label
              htmlFor="video-title-input"
              className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400"
            >
              2. Video Metadata
            </label>
            <span
              className={`tabular-nums text-[11px] font-medium ${
                isTitleLong ? "text-amber-400" : "text-zinc-500"
              }`}
            >
              {titleLength} / 60 chars
            </span>
          </div>

          <div className="space-y-2">
            <textarea
              id="video-title-input"
              rows={2}
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="Enter your YouTube video title..."
              className="w-full resize-none rounded-xl border border-[#27272A] bg-[#18181B] px-3 py-2.5 text-sm leading-snug text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
            />

            {isTitleLong && (
              <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-2 text-[11px] leading-relaxed text-amber-300">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span>
                  Title exceeds 60 characters ({titleLength}) and may truncate
                  with an ellipsis on mobile feeds.
                </span>
              </div>
            )}
          </div>

          {/* Channel Name, Duration & Optional Avatar */}
          <div className="grid grid-cols-[1fr_84px] gap-2">
            <div>
              <label
                htmlFor="channel-name-input"
                className="mb-1 block text-[11px] text-zinc-500"
              >
                Channel Name
              </label>
              <input
                id="channel-name-input"
                type="text"
                value={channelName}
                onChange={(e) => onChannelNameChange(e.target.value)}
                placeholder="Your Channel"
                className="w-full rounded-lg border border-[#27272A] bg-[#18181B] px-2.5 py-1.5 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="duration-input"
                className="mb-1 block text-[11px] text-zinc-500"
              >
                Duration
              </label>
              <input
                id="duration-input"
                type="text"
                value={duration}
                onChange={(e) => onDurationChange(e.target.value)}
                placeholder="14:28"
                maxLength={8}
                className="w-full rounded-lg border border-[#27272A] bg-[#18181B] px-2.5 py-1.5 text-xs tabular-nums text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Optional Channel Avatar Upload */}
          <div className="flex items-center justify-between rounded-lg border border-[#27272A] bg-[#18181B]/60 px-3 py-2">
            <div className="flex items-center gap-2.5">
              {channelAvatarUrl ? (
                <img
                  src={channelAvatarUrl}
                  alt="Channel avatar"
                  className="h-7 w-7 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-800 text-zinc-400">
                  <Camera className="h-3.5 w-3.5" />
                </div>
              )}
              <div>
                <p className="text-xs font-medium text-zinc-200">
                  Channel Avatar
                </p>
                <p className="text-[10px] text-zinc-500">
                  {channelAvatarUrl ? "Custom avatar active" : "Optional 1:1 photo"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {channelAvatarUrl && (
                <button
                  type="button"
                  onClick={onClearAvatar}
                  className="rounded-md px-2 py-1 text-[11px] text-zinc-500 hover:text-red-400"
                >
                  Reset
                </button>
              )}
              <button
                type="button"
                onClick={() => avatarInputRef.current?.click()}
                className="rounded-md border border-[#27272A] bg-[#09090B] px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
              >
                Upload
              </button>
              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file && file.type.startsWith("image/")) {
                    onUploadAvatar(file);
                  }
                  e.target.value = "";
                }}
              />
            </div>
          </div>
        </section>

        <div className="h-px bg-[#27272A]/80" />

        {/* 3. Competitor Feed Context */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="keyword-input"
              className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400"
            >
              3. Competitor Feed Context
            </label>
            <span className="text-[11px] tabular-nums text-zinc-500">
              {remainingSearches}/{quota.maxFreeSearches} free left
            </span>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              id="keyword-input"
              type="text"
              value={keyword}
              onChange={(e) => onKeywordChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  onFetchLiveFeed();
                }
              }}
              placeholder='e.g. "AI coding workflow", "home gym setup"'
              className="w-full rounded-xl border border-[#27272A] bg-[#18181B] py-2 pl-8 pr-3 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
            />
          </div>

          {/* Preset Niche Pills */}
          <div className="flex flex-wrap gap-1.5">
            {QUICK_KEYWORDS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => onKeywordChange(preset)}
                className={`rounded-md border px-2 py-0.5 text-[10px] transition-colors ${
                  keyword.toLowerCase() === preset.toLowerCase()
                    ? "border-zinc-600 bg-zinc-800 text-zinc-100"
                    : "border-[#27272A] bg-[#121215] text-zinc-500 hover:border-zinc-700 hover:text-zinc-300"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <button
              type="button"
              onClick={onFetchLiveFeed}
              disabled={isFetchingFeed}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#27272A] bg-[#18181B] px-3 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-zinc-600 hover:bg-zinc-800 disabled:opacity-60"
            >
              {isFetchingFeed ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Search className="h-3.5 w-3.5" />
              )}
              <span>Fetch Live Feed</span>
            </button>

            <button
              type="button"
              onClick={onShufflePosition}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#27272A] bg-[#18181B] px-3 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:bg-zinc-800"
              title="Randomly re-insert your video between position #1 and #6"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Shuffle (#{userPosition + 1})</span>
            </button>
          </div>
        </section>
      </div>

      {/* 4. Pinned Primary Actions */}
      <div className="space-y-2 border-t border-[#27272A] bg-[#0B0B0E] p-4">
        <button
          type="button"
          onClick={onRunEyeTest}
          disabled={isDiagnosing}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 shadow-[0_1px_12px_rgba(255,255,255,0.12)] transition-all hover:bg-zinc-200 active:scale-[0.99] disabled:opacity-60"
        >
          {isDiagnosing ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          <span>Run 0.5s AI Eye-Test</span>
          <span className="ml-auto rounded bg-zinc-950/10 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-zinc-700">
            {remainingDiagnoses}/{quota.maxFreeDiagnoses} free
          </span>
        </button>

        <button
          type="button"
          onClick={onExportCard}
          disabled={isExporting}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#27272A] bg-[#18181B] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:bg-zinc-800 hover:text-white disabled:opacity-60"
        >
          {isExporting ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Download className="h-3.5 w-3.5" />
          )}
          <span>{isExporting ? "Rendering PNG..." : "Export A/B Card (PNG)"}</span>
        </button>
      </div>
    </aside>
  );
}
