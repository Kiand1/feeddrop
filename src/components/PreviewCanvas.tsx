"use client";

import React from "react";
import {
  Bell,
  Columns2,
  Eye,
  Home,
  LayoutGrid,
  List,
  Menu,
  Mic,
  Moon,
  PlusCircle,
  Radio,
  Search,
  SlidersHorizontal,
  Smartphone,
  Sun,
  TvMinimalPlay,
  UserCircle2,
  Video,
} from "lucide-react";
import {
  ThumbnailVariant,
  VariantId,
  VideoItem,
  ViewportMode,
  YouTubeTheme,
} from "@/types/studio";
import { VideoCardMock } from "./VideoCardMock";

interface PreviewCanvasProps {
  exportRef: React.RefObject<HTMLDivElement | null>;
  viewport: ViewportMode;
  onViewportChange: (mode: ViewportMode) => void;
  youtubeTheme: YouTubeTheme;
  onThemeChange: (theme: YouTubeTheme) => void;
  sideBySide: boolean;
  onSideBySideToggle: () => void;
  highlightMine: boolean;
  onHighlightMineToggle: () => void;
  feedVideos: VideoItem[];
  keyword: string;
  feedSource: "youtube" | "mock";
  userPosition: number;
  activeVariantId: VariantId;
  variants: ThumbnailVariant[];
  isExporting: boolean;
}

function YouTubeWordmark({ isDark }: { isDark: boolean }) {
  return (
    <div className="flex items-center gap-1.5 select-none">
      <div className="flex h-[20px] w-[28px] items-center justify-center rounded-[5px] bg-[#FF0000]">
        <svg viewBox="0 0 24 24" className="h-3 w-3 fill-white">
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
      <span
        className={`text-[17px] font-bold tracking-[-0.04em] ${
          isDark ? "text-[#F1F1F1]" : "text-[#0F0F0F]"
        }`}
      >
        YouTube
      </span>
    </div>
  );
}

export function PreviewCanvas({
  exportRef,
  viewport,
  onViewportChange,
  youtubeTheme,
  onThemeChange,
  sideBySide,
  onSideBySideToggle,
  highlightMine,
  onHighlightMineToggle,
  feedVideos,
  keyword,
  feedSource,
  userPosition,
  activeVariantId,
  variants,
  isExporting,
}: PreviewCanvasProps) {
  const isDark = youtubeTheme === "dark";
  const ytBg = isDark ? "bg-[#0F0F0F]" : "bg-[#FFFFFF]";
  const ytBorder = isDark ? "border-[#272727]" : "border-[#E5E5E5]";
  const ytChipActive = isDark
    ? "bg-[#F1F1F1] text-[#0F0F0F]"
    : "bg-[#0F0F0F] text-[#FFFFFF]";
  const ytChipIdle = isDark
    ? "bg-[#272727] text-[#F1F1F1]"
    : "bg-[#F2F2F2] text-[#0F0F0F]";
  const ytIconText = isDark ? "text-[#F1F1F1]" : "text-[#0F0F0F]";
  const ytSearchBg = isDark
    ? "bg-[#121212] border-[#303030] text-[#F1F1F1]"
    : "bg-[#FFFFFF] border-[#CCCCCC] text-[#0F0F0F]";
  const ytSearchBtnBg = isDark
    ? "bg-[#222222] border-[#303030] text-[#F1F1F1]"
    : "bg-[#F8F8F8] border-[#CCCCCC] text-[#0F0F0F]";

  const variantBReady = Boolean(
    variants.find((v) => v.id === "B")?.previewUrl
  );

  const filterChips = [
    "All",
    keyword.trim() ? keyword.trim() : "AI Coding",
    "Recently uploaded",
    "Podcasts",
    "Live",
    "Watched",
    "New to you",
  ];

  return (
    <section className="flex min-h-0 min-w-0 flex-1 flex-col bg-[#09090B]">
      {/* Studio Top Toolbar */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] bg-[#09090B]/95 px-4 py-2.5 backdrop-blur-md">
        {/* Left: Viewport Switcher */}
        <div
          className="inline-flex items-center rounded-lg border border-[#27272A] bg-[#18181B] p-0.5"
          role="tablist"
          aria-label="YouTube Viewport Switcher"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewport === "desktop-grid"}
            onClick={() => onViewportChange("desktop-grid")}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
              viewport === "desktop-grid"
                ? "bg-zinc-100 text-zinc-950 shadow-sm"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Desktop Home</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewport === "desktop-search"}
            onClick={() => onViewportChange("desktop-search")}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
              viewport === "desktop-search"
                ? "bg-zinc-100 text-zinc-950 shadow-sm"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            <List className="h-3.5 w-3.5" />
            <span>Search List</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewport === "mobile-feed"}
            onClick={() => onViewportChange("mobile-feed")}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
              viewport === "mobile-feed"
                ? "bg-zinc-100 text-zinc-950 shadow-sm"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span>Mobile Feed</span>
          </button>
        </div>

        {/* Right: YouTube Theme, Side-by-Side A/B, Highlight Mine */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Feed status pill */}
          <div className="hidden items-center gap-1.5 rounded-md border border-[#27272A] bg-[#18181B] px-2.5 py-1.5 text-[11px] text-zinc-400 xl:inline-flex">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                feedSource === "youtube" ? "bg-emerald-400" : "bg-amber-400"
              }`}
            />
            <span>{feedSource === "youtube" ? "Live Feed" : "Demo Feed"}</span>
            <span className="text-zinc-600">·</span>
            <span className="tabular-nums text-zinc-300">
              Slot #{userPosition + 1}
            </span>
          </div>

          {/* Side-by-Side A/B Toggle */}
          <button
            type="button"
            onClick={onSideBySideToggle}
            title={
              variantBReady
                ? "Show Variant A and Variant B side-by-side inside the feed"
                : "Upload Variant B to compare side-by-side"
            }
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all ${
              sideBySide
                ? "border-indigo-500/50 bg-indigo-500/15 text-indigo-300"
                : "border-[#27272A] bg-[#18181B] text-zinc-300 hover:border-zinc-700 hover:text-white"
            }`}
          >
            <Columns2 className="h-3.5 w-3.5" />
            <span>A/B Side-by-Side</span>
          </button>

          {/* Highlight Mine Toggle */}
          <button
            type="button"
            onClick={onHighlightMineToggle}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all ${
              highlightMine
                ? "border-[#EF4444]/60 bg-[#EF4444]/15 text-red-300"
                : "border-[#27272A] bg-[#18181B] text-zinc-300 hover:border-zinc-700 hover:text-white"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Highlight Mine</span>
          </button>

          {/* Independent YouTube Theme Toggle */}
          <div
            className="inline-flex items-center rounded-lg border border-[#27272A] bg-[#18181B] p-0.5"
            role="group"
            aria-label="YouTube Canvas Theme"
          >
            <button
              type="button"
              onClick={() => onThemeChange("dark")}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                isDark
                  ? "bg-zinc-800 text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
              title="YouTube Dark Mode (#0F0F0F)"
            >
              <Moon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">YT Dark</span>
            </button>
            <button
              type="button"
              onClick={() => onThemeChange("light")}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                !isDark
                  ? "bg-zinc-100 text-zinc-950"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
              title="YouTube Light Mode (#FFFFFF)"
            >
              <Sun className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">YT Light</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Live Stage */}
      <div className="flex-1 overflow-y-auto p-4 md:p-5">
        <div
          ref={exportRef}
          className={`mx-auto overflow-hidden rounded-2xl border border-[#27272A] shadow-2xl transition-colors ${
            viewport === "mobile-feed"
              ? "max-w-[460px] bg-[#121215] p-6"
              : `${ytBg}`
          }`}
        >
          {/* Mobile Phone Frame */}
          {viewport === "mobile-feed" ? (
            <div className="mx-auto w-[390px] max-w-full overflow-hidden rounded-[38px] border-[6px] border-[#27272A] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
              <div className={`${ytBg} flex flex-col`}>
                {/* iOS Status Bar */}
                <div
                  className={`flex items-center justify-between px-6 pb-1.5 pt-3 text-[12px] font-semibold ${ytIconText}`}
                >
                  <span>9:41</span>
                  <div className="h-5 w-24 rounded-full bg-black" />
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px]">5G</span>
                    <div className="h-2.5 w-5 rounded-[3px] border border-current p-[1px]">
                      <div className="h-full w-4/5 rounded-[1px] bg-current" />
                    </div>
                  </div>
                </div>

                {/* YouTube Mobile App Header */}
                <div
                  className={`flex items-center justify-between border-b px-3.5 py-2.5 ${ytBorder}`}
                >
                  <YouTubeWordmark isDark={isDark} />
                  <div className={`flex items-center gap-4 ${ytIconText}`}>
                    <Radio className="h-4 w-4" />
                    <Bell className="h-4 w-4" />
                    <Search className="h-4 w-4" />
                  </div>
                </div>

                {/* Mobile Category Chip Rail */}
                <div className="flex items-center gap-2 overflow-x-auto px-3 py-2.5">
                  {filterChips.slice(0, 5).map((chip, idx) => (
                    <span
                      key={chip}
                      className={`shrink-0 rounded-lg px-2.5 py-1 text-[12px] font-medium ${
                        idx === 0 ? ytChipActive : ytChipIdle
                      }`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                {/* Mobile Feed Stream */}
                <div className="max-h-[640px] overflow-y-auto">
                  {feedVideos.slice(0, 8).map((video) => (
                    <VideoCardMock
                      key={video.id}
                      video={video}
                      viewport="mobile-feed"
                      theme={youtubeTheme}
                      highlightMine={highlightMine}
                      showVariantBadge={sideBySide}
                    />
                  ))}
                </div>

                {/* YouTube Mobile Bottom Navigation Bar */}
                <div
                  className={`grid grid-cols-5 items-center border-t py-2 text-center ${ytBorder} ${ytIconText}`}
                >
                  <div className="flex flex-col items-center gap-0.5">
                    <Home className="h-4 w-4" />
                    <span className="text-[10px]">Home</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5 opacity-75">
                    <TvMinimalPlay className="h-4 w-4" />
                    <span className="text-[10px]">Shorts</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <PlusCircle className="h-6 w-6 stroke-[1.5]" />
                  </div>
                  <div className="flex flex-col items-center gap-0.5 opacity-75">
                    <Video className="h-4 w-4" />
                    <span className="text-[10px]">Subs</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5 opacity-75">
                    <UserCircle2 className="h-4 w-4" />
                    <span className="text-[10px]">You</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Desktop Home Grid & Desktop Search List */
            <div className={`${ytBg} min-h-[680px]`}>
              {/* Authentic YouTube Desktop Top Bar */}
              <div
                className={`flex items-center justify-between gap-4 border-b px-5 py-2.5 ${ytBorder}`}
              >
                <div className="flex items-center gap-4">
                  <Menu className={`h-5 w-5 ${ytIconText}`} />
                  <YouTubeWordmark isDark={isDark} />
                </div>

                <div className="hidden max-w-[520px] flex-1 items-center sm:flex">
                  <div
                    className={`flex h-9 flex-1 items-center rounded-l-full border px-4 text-[14px] ${ytSearchBg}`}
                  >
                    <span className="truncate opacity-80">
                      {viewport === "desktop-search"
                        ? keyword || "AI coding workflow"
                        : "Search"}
                    </span>
                  </div>
                  <div
                    className={`flex h-9 w-14 items-center justify-center rounded-r-full border border-l-0 ${ytSearchBtnBg}`}
                  >
                    <Search className="h-4 w-4" />
                  </div>
                  <div
                    className={`ml-3 flex h-9 w-9 items-center justify-center rounded-full ${
                      isDark ? "bg-[#222222] text-white" : "bg-[#F2F2F2] text-[#0F0F0F]"
                    }`}
                  >
                    <Mic className="h-4 w-4" />
                  </div>
                </div>

                <div className={`flex items-center gap-4 ${ytIconText}`}>
                  <Video className="h-5 w-5 opacity-90" />
                  <Bell className="h-5 w-5 opacity-90" />
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-semibold text-white">
                    U
                  </div>
                </div>
              </div>

              {/* Category Chips (Home Grid) or Filters Row (Search List) */}
              {viewport === "desktop-grid" ? (
                <div className="flex items-center gap-2.5 overflow-x-auto px-5 py-3">
                  {filterChips.map((chip, idx) => (
                    <span
                      key={chip}
                      className={`yt-font shrink-0 rounded-[8px] px-3 py-1.5 text-[13px] font-medium ${
                        idx === 0 ? ytChipActive : ytChipIdle
                      }`}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              ) : (
                <div
                  className={`mx-auto flex max-w-[1040px] items-center justify-between border-b px-5 py-2.5 ${ytBorder}`}
                >
                  <span
                    className={`yt-font text-xs ${
                      isDark ? "text-[#AAAAAA]" : "text-[#606060]"
                    }`}
                  >
                    Showing results for &ldquo;{keyword || "AI coding workflow"}&rdquo;
                  </span>
                  <div
                    className={`yt-font inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${ytIconText}`}
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    <span>Filters</span>
                  </div>
                </div>
              )}

              {/* Video Feed Content */}
              {viewport === "desktop-grid" ? (
                <div className="grid grid-cols-1 gap-x-4 gap-y-8 px-5 pb-8 pt-2 md:grid-cols-2 xl:grid-cols-3">
                  {feedVideos.map((video) => (
                    <VideoCardMock
                      key={video.id}
                      video={video}
                      viewport="desktop-grid"
                      theme={youtubeTheme}
                      highlightMine={highlightMine}
                      showVariantBadge={sideBySide}
                    />
                  ))}
                </div>
              ) : (
                <div className="mx-auto flex max-w-[1040px] flex-col gap-5 px-5 pb-8 pt-4">
                  {feedVideos.map((video) => (
                    <VideoCardMock
                      key={video.id}
                      video={video}
                      viewport="desktop-search"
                      theme={youtubeTheme}
                      highlightMine={highlightMine}
                      showVariantBadge={sideBySide}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Clean Subtle Watermark Footer (always crisp in PNG exports & subtle on stage) */}
          <div
            className={`flex items-center justify-between border-t px-4 py-2 text-[11px] ${
              viewport === "mobile-feed"
                ? "mt-4 rounded-xl border-[#27272A] bg-[#18181B] text-zinc-400"
                : isDark
                  ? "border-[#222222] bg-[#0B0B0B] text-zinc-500"
                  : "border-[#E5E5E5] bg-[#FAFAFA] text-zinc-500"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="font-medium text-zinc-400">
                {sideBySide
                  ? "A/B Comparison Mode (Variant A vs B)"
                  : `Active: Variant ${activeVariantId}`}
              </span>
              <span className="opacity-50">•</span>
              <span>
                {viewport === "desktop-grid"
                  ? "Desktop Home Grid"
                  : viewport === "desktop-search"
                    ? "Desktop Search List"
                    : "Mobile Feed (390px)"}
              </span>
              {isExporting && (
                <>
                  <span className="opacity-50">•</span>
                  <span className="text-zinc-300">Export Snapshot</span>
                </>
              )}
            </div>
            <span className="font-medium tracking-tight text-zinc-400">
              Tested on FeedDrop.app
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
