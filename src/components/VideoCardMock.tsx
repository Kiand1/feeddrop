"use client";

import React, { useState } from "react";
import { MoreVertical } from "lucide-react";
import { VideoItem, ViewportMode, YouTubeTheme } from "@/types/studio";

interface VideoCardMockProps {
  video: VideoItem;
  viewport: ViewportMode;
  theme: YouTubeTheme;
  highlightMine: boolean;
  showVariantBadge?: boolean;
}

function VerifiedCheckIcon({ isDark }: { isDark: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="inline-block h-[13px] w-[13px] shrink-0 align-middle"
      fill={isDark ? "#AAAAAA" : "#606060"}
      aria-label="Verified channel"
    >
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    </svg>
  );
}

function ChannelAvatar({
  video,
  sizeClass,
}: {
  video: VideoItem;
  sizeClass: string;
}) {
  if (video.channelAvatarUrl) {
    return (
      <img
        src={video.channelAvatarUrl}
        alt={video.channelName}
        crossOrigin="anonymous"
        className={`${sizeClass} shrink-0 rounded-full object-cover`}
      />
    );
  }
  return (
    <div
      className={`${sizeClass} flex shrink-0 select-none items-center justify-center rounded-full text-[12px] font-semibold tracking-tight text-white`}
      style={{ backgroundColor: video.channelColor || "#3F3F46" }}
    >
      {video.channelInitials}
    </div>
  );
}

function ThumbnailMedia({
  video,
  roundedClass,
  showVariantBadge,
  highlightMine,
}: {
  video: VideoItem;
  roundedClass: string;
  showVariantBadge?: boolean;
  highlightMine: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative aspect-video w-full overflow-hidden bg-zinc-900 ${roundedClass}`}
      style={{ backgroundColor: video.dominantColor || "#18181B" }}
    >
      {video.thumbnailUrl && !imgFailed ? (
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          crossOrigin={video.thumbnailUrl.startsWith("http") ? "anonymous" : undefined}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.015]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-950 p-4 text-center">
          <span className="text-xs font-medium text-zinc-400">
            {video.isUserVideo ? "Drop a thumbnail in sidebar" : video.channelName}
          </span>
        </div>
      )}

      {/* Subtle variant tag only when Highlight Mine or Side-by-Side comparison is active */}
      {video.isUserVideo && (highlightMine || showVariantBadge) && video.variantId && (
        <div className="pointer-events-none absolute left-2 top-2 flex items-center gap-1 rounded bg-[#EF4444] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm">
          <span>Variant {video.variantId}</span>
        </div>
      )}

      {/* Pixel-accurate YouTube duration pill */}
      <div className="pointer-events-none absolute bottom-[6px] right-[6px] rounded-[4px] bg-black/80 px-[5px] py-[2px] text-[12px] font-medium leading-[14px] tracking-[0.02em] text-white tabular-nums">
        {video.duration || "14:28"}
      </div>
    </div>
  );
}

export function VideoCardMock({
  video,
  viewport,
  theme,
  highlightMine,
  showVariantBadge = false,
}: VideoCardMockProps) {
  const isDark = theme === "dark";
  const primaryText = isDark ? "text-[#F1F1F1]" : "text-[#0F0F0F]";
  const secondaryText = isDark ? "text-[#AAAAAA]" : "text-[#606060]";
  const isHighlighted = Boolean(video.isUserVideo && highlightMine);

  // Exact 2px solid #EF4444 highlight ring when enabled
  const highlightWrapperClass = isHighlighted
    ? "outline outline-2 outline-[#EF4444] outline-offset-4 rounded-[14px]"
    : "";

  if (viewport === "desktop-search") {
    return (
      <article
        className={`yt-font group flex flex-col gap-4 sm:flex-row ${highlightWrapperClass}`}
      >
        <div className="w-full shrink-0 sm:w-[340px] lg:w-[380px]">
          <ThumbnailMedia
            video={video}
            roundedClass="rounded-[12px]"
            highlightMine={highlightMine}
            showVariantBadge={showVariantBadge}
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col pt-0.5">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={`line-clamp-2 text-[18px] font-normal leading-[26px] ${primaryText}`}
            >
              {video.title}
            </h3>
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              className={`mt-0.5 shrink-0 rounded-full p-1 opacity-0 transition-opacity group-hover:opacity-100 ${secondaryText}`}
            >
              <MoreVertical className="h-4 w-4" />
            </button>
          </div>

          <p className={`mt-0.5 text-[12px] leading-[18px] ${secondaryText}`}>
            {video.viewsText} • {video.publishedText}
          </p>

          <div className="my-2.5 flex items-center gap-2">
            <ChannelAvatar video={video} sizeClass="h-6 w-6" />
            <span className={`truncate text-[12px] ${secondaryText}`}>
              {video.channelName}
            </span>
            {video.verified && <VerifiedCheckIcon isDark={isDark} />}
          </div>

          <p className={`line-clamp-2 text-[12px] leading-[18px] ${secondaryText}`}>
            {video.descriptionSnippet}
          </p>
        </div>
      </article>
    );
  }

  if (viewport === "mobile-feed") {
    return (
      <article
        className={`yt-font group flex flex-col pb-4 ${
          isHighlighted ? "ring-2 ring-inset ring-[#EF4444]" : ""
        }`}
      >
        <ThumbnailMedia
          video={video}
          roundedClass="rounded-none"
          highlightMine={highlightMine}
          showVariantBadge={showVariantBadge}
        />

        <div className="flex items-start gap-3 px-3 pt-3">
          <ChannelAvatar video={video} sizeClass="h-9 w-9 mt-0.5" />
          <div className="min-w-0 flex-1">
            <h3
              className={`line-clamp-2 text-[14px] font-medium leading-[20px] ${primaryText}`}
            >
              {video.title}
            </h3>
            <p className={`mt-1 truncate text-[12px] leading-[16px] ${secondaryText}`}>
              {video.channelName} • {video.viewsText} • {video.publishedText}
            </p>
          </div>
          <MoreVertical className={`mt-0.5 h-4 w-4 shrink-0 ${secondaryText}`} />
        </div>
      </article>
    );
  }

  // Default: Desktop Home Grid
  return (
    <article
      className={`yt-font group flex cursor-pointer flex-col ${highlightWrapperClass}`}
    >
      <ThumbnailMedia
        video={video}
        roundedClass="rounded-[12px]"
        highlightMine={highlightMine}
        showVariantBadge={showVariantBadge}
      />

      <div className="mt-3 flex items-start gap-3">
        <ChannelAvatar video={video} sizeClass="h-9 w-9 mt-0.5" />

        <div className="min-w-0 flex-1 pr-1">
          <h3
            className={`line-clamp-2 text-[15px] font-medium leading-[22px] tracking-[-0.005em] ${primaryText}`}
          >
            {video.title}
          </h3>

          <div className={`mt-1 flex items-center gap-1 text-[13px] leading-[18px] ${secondaryText}`}>
            <span className="truncate">{video.channelName}</span>
            {video.verified && <VerifiedCheckIcon isDark={isDark} />}
          </div>

          <p className={`text-[13px] leading-[18px] ${secondaryText}`}>
            {video.viewsText} • {video.publishedText}
          </p>
        </div>

        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          className={`mt-0.5 shrink-0 rounded-full p-0.5 opacity-0 transition-opacity group-hover:opacity-100 ${secondaryText}`}
        >
          <MoreVertical className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
