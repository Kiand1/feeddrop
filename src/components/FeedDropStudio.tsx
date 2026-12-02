"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { INITIAL_VARIANTS } from "@/lib/default-thumbnails";
import { INITIAL_MOCK_FEED } from "@/lib/mock-feed";
import {
  canUseFreeDiagnosis,
  canUseFreeSearch,
  getUsageQuota,
  incrementFreeDiagnosis,
  incrementFreeSearch,
  MAX_FREE_DIAGNOSES,
  MAX_FREE_SEARCHES,
} from "@/lib/usage-quota";
import {
  DiagnosisResult,
  PaywallTriggerReason,
  SearchFeedResponse,
  ThumbnailVariant,
  UsageQuotaState,
  VariantId,
  VideoItem,
  ViewportMode,
  YouTubeTheme,
} from "@/types/studio";
import { ControlSidebar } from "./ControlSidebar";
import { DiagnosisPanel } from "./DiagnosisPanel";
import { PaywallModal } from "./PaywallModal";
import { PreviewCanvas } from "./PreviewCanvas";

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

function getChannelInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "YC";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function FeedDropStudio() {
  const exportRef = useRef<HTMLDivElement>(null);
  const objectUrlsRef = useRef<string[]>([]);

  // Variants A/B/C
  const [variants, setVariants] = useState<ThumbnailVariant[]>(INITIAL_VARIANTS);
  const [activeVariantId, setActiveVariantId] = useState<VariantId>("A");

  // User video metadata
  const [title, setTitle] = useState<string>(
    "My 2026 AI Coding Workflow (Ship 10x Faster Without Burnout)"
  );
  const [channelName, setChannelName] = useState<string>("Your Channel");
  const [duration, setDuration] = useState<string>("14:28");
  const [channelAvatarUrl, setChannelAvatarUrl] = useState<string | null>(null);

  // Competitor feed context
  const [keyword, setKeyword] = useState<string>("AI coding workflow");
  const [competitors, setCompetitors] = useState<VideoItem[]>(INITIAL_MOCK_FEED);
  const [feedSource, setFeedSource] = useState<"youtube" | "mock">("mock");
  const [userPosition, setUserPosition] = useState<number>(1); // 0-indexed (Slot #2)
  const [isFetchingFeed, setIsFetchingFeed] = useState<boolean>(false);

  // Preview stage state
  const [viewport, setViewport] = useState<ViewportMode>("desktop-grid");
  const [youtubeTheme, setYoutubeTheme] = useState<YouTubeTheme>("dark");
  const [sideBySide, setSideBySide] = useState<boolean>(false);
  const [highlightMine, setHighlightMine] = useState<boolean>(true);

  // AI Diagnosis drawer state
  const [diagnosisOpen, setDiagnosisOpen] = useState<boolean>(false);
  const [isDiagnosing, setIsDiagnosing] = useState<boolean>(false);
  const [diagnosisError, setDiagnosisError] = useState<string | null>(null);
  const [diagnosisResult, setDiagnosisResult] =
    useState<DiagnosisResult | null>(null);

  // Export PNG state
  const [isExporting, setIsExporting] = useState<boolean>(false);

  // Freemium quota & Paywall modal
  const [quota, setQuota] = useState<UsageQuotaState>({
    freeSearchesUsed: 0,
    freeDiagnosesUsed: 0,
    maxFreeSearches: MAX_FREE_SEARCHES,
    maxFreeDiagnoses: MAX_FREE_DIAGNOSES,
  });
  const [paywallOpen, setPaywallOpen] = useState<boolean>(false);
  const [paywallReason, setPaywallReason] =
    useState<PaywallTriggerReason>("upgrade");

  // Toast feedback
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  useEffect(() => {
    setQuota(getUsageQuota());
    return () => {
      for (const url of objectUrlsRef.current) {
        URL.revokeObjectURL(url);
      }
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const activeVariant = useMemo(
    () => variants.find((v) => v.id === activeVariantId) ?? variants[0],
    [variants, activeVariantId]
  );

  const handleUploadVariant = useCallback(
    async (id: VariantId, file: File) => {
      const objectUrl = URL.createObjectURL(file);
      objectUrlsRef.current.push(objectUrl);

      let dataUrl: string | null = null;
      try {
        dataUrl = await fileToDataUrl(file);
      } catch {
        dataUrl = null;
      }

      setVariants((prev) =>
        prev.map((variant) =>
          variant.id === id
            ? {
                ...variant,
                previewUrl: objectUrl,
                dataUrl: dataUrl ?? objectUrl,
                fileName: file.name,
                isSample: false,
              }
            : variant
        )
      );
      setActiveVariantId(id);
      showToast(`Loaded ${file.name} into Variant ${id}`);
    },
    [showToast]
  );

  const handleClearVariant = useCallback((id: VariantId) => {
    setVariants((prev) =>
      prev.map((variant) =>
        variant.id === id
          ? {
              ...variant,
              previewUrl: null,
              dataUrl: null,
              fileName: null,
              isSample: false,
            }
          : variant
      )
    );
  }, []);

  const handleUploadAvatar = useCallback(
    (file: File) => {
      const objectUrl = URL.createObjectURL(file);
      objectUrlsRef.current.push(objectUrl);
      setChannelAvatarUrl(objectUrl);
      showToast("Updated channel avatar");
    },
    [showToast]
  );

  const handleShufflePosition = useCallback(() => {
    setUserPosition((prev) => {
      let next = Math.floor(Math.random() * 6);
      if (next === prev) {
        next = (prev + 1 + Math.floor(Math.random() * 5)) % 6;
      }
      return next;
    });
  }, []);

  const handleFetchLiveFeed = useCallback(async () => {
    if (!canUseFreeSearch()) {
      setPaywallReason("search");
      setPaywallOpen(true);
      return;
    }

    setIsFetchingFeed(true);
    try {
      const res = await fetch("/api/youtube/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: keyword.trim() || "AI coding workflow" }),
      });

      if (!res.ok) {
        throw new Error(`Feed request failed (${res.status})`);
      }

      const data = (await res.json()) as SearchFeedResponse;
      if (Array.isArray(data.videos) && data.videos.length > 0) {
        setCompetitors(data.videos);
        setFeedSource(data.source);
        const updatedQuota = incrementFreeSearch();
        setQuota(updatedQuota);
        showToast(
          data.source === "youtube"
            ? `Fetched ${data.videos.length} live YouTube videos${data.cached ? " (cached)" : ""}`
            : `Loaded curated ${data.query} demo feed`
        );
      }
    } catch (err) {
      console.error(err);
      showToast("Could not fetch feed — keeping current videos.");
    } finally {
      setIsFetchingFeed(false);
    }
  }, [keyword, showToast]);

  const handleRunEyeTest = useCallback(async () => {
    const targetVariant = activeVariant;
    const base64Payload = targetVariant.dataUrl ?? targetVariant.previewUrl;

    if (!base64Payload) {
      showToast(`Upload an image for Variant ${activeVariantId} first.`);
      return;
    }

    if (!canUseFreeDiagnosis()) {
      setPaywallReason("diagnose");
      setPaywallOpen(true);
      return;
    }

    setDiagnosisOpen(true);
    setIsDiagnosing(true);
    setDiagnosisError(null);

    try {
      const res = await fetch("/api/ai/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          thumbnailBase64: base64Payload,
          title: title.trim() || "Untitled Video",
          channelName: channelName.trim() || "Your Channel",
          youtubeTheme,
          competitors: competitors.slice(0, 3).map((c) => ({
            title: c.title,
            dominantColor: c.dominantColor,
            channelName: c.channelName,
          })),
        }),
      });

      if (!res.ok) {
        const errBody = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        throw new Error(errBody.error || `Diagnosis failed (${res.status})`);
      }

      const result = (await res.json()) as DiagnosisResult;
      setDiagnosisResult(result);
      const updatedQuota = incrementFreeDiagnosis();
      setQuota(updatedQuota);
    } catch (err) {
      setDiagnosisError(
        err instanceof Error ? err.message : "Unexpected error during diagnosis"
      );
    } finally {
      setIsDiagnosing(false);
    }
  }, [
    activeVariant,
    activeVariantId,
    channelName,
    competitors,
    showToast,
    title,
    youtubeTheme,
  ]);

  const handleExportCard = useCallback(async () => {
    const node = exportRef.current;
    if (!node) return;

    setIsExporting(true);
    try {
      let dataUrl: string;
      try {
        dataUrl = await toPng(node, {
          pixelRatio: 2,
          cacheBust: true,
          backgroundColor: youtubeTheme === "dark" ? "#09090B" : "#FFFFFF",
        });
      } catch {
        // Fallback if remote font embedding hits CORS
        dataUrl = await toPng(node, {
          pixelRatio: 2,
          skipFonts: true,
          backgroundColor: youtubeTheme === "dark" ? "#09090B" : "#FFFFFF",
        });
      }

      const link = document.createElement("a");
      const slug = (keyword.trim() || "feeddrop")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .slice(0, 32);
      link.download = `feeddrop-${slug}-${sideBySide ? "ab" : `var-${activeVariantId.toLowerCase()}`}.png`;
      link.href = dataUrl;
      link.click();
      showToast("Exported comparison card (PNG)");
    } catch (err) {
      console.error("[FeedDrop] Export failed:", err);
      showToast("Export failed — try switching to local/sample assets.");
    } finally {
      setIsExporting(false);
    }
  }, [activeVariantId, keyword, showToast, sideBySide, youtubeTheme]);

  // Build user VideoItem(s) and merge seamlessly into competitor feed
  const feedVideos = useMemo<VideoItem[]>(() => {
    const safeChannel = channelName.trim() || "Your Channel";
    const safeTitle =
      title.trim() || "Your Video Title Will Appear Here in Live Context";
    const safeDuration = duration.trim() || "14:28";
    const initials = getChannelInitials(safeChannel);

    const buildUserCard = (variant: ThumbnailVariant): VideoItem => ({
      id: `user-video-${variant.id}`,
      title: safeTitle,
      channelName: safeChannel,
      channelAvatarUrl: channelAvatarUrl ?? undefined,
      channelInitials: initials,
      channelColor: "#EF4444",
      verified: true,
      thumbnailUrl: variant.previewUrl ?? "",
      duration: safeDuration,
      viewsText: "18K views",
      publishedText: "2 hours ago",
      descriptionSnippet:
        "Previewing how your thumbnail, title clamping, and visual contrast perform organically beside top-ranking competitor videos.",
      dominantColor: "#18181B",
      isUserVideo: true,
      variantId: variant.id,
    });

    const userCards: VideoItem[] = [];
    if (sideBySide) {
      const varA = variants.find((v) => v.id === "A") ?? variants[0];
      const varB = variants.find((v) => v.id === "B") ?? variants[1];
      userCards.push(buildUserCard(varA));
      if (varB) userCards.push(buildUserCard(varB));
    } else {
      userCards.push(buildUserCard(activeVariant));
    }

    const merged = [...competitors];
    const clampedPos = Math.min(Math.max(0, userPosition), merged.length);
    merged.splice(clampedPos, 0, ...userCards);
    return merged;
  }, [
    activeVariant,
    channelAvatarUrl,
    channelName,
    competitors,
    duration,
    sideBySide,
    title,
    userPosition,
    variants,
  ]);

  return (
    <main className="flex min-h-screen w-full flex-col bg-[#09090B] text-zinc-100 lg:h-screen lg:flex-row lg:overflow-hidden">
      <ControlSidebar
        variants={variants}
        activeVariantId={activeVariantId}
        onSelectVariant={setActiveVariantId}
        onUploadVariant={handleUploadVariant}
        onClearVariant={handleClearVariant}
        title={title}
        onTitleChange={setTitle}
        channelName={channelName}
        onChannelNameChange={setChannelName}
        duration={duration}
        onDurationChange={setDuration}
        channelAvatarUrl={channelAvatarUrl}
        onUploadAvatar={handleUploadAvatar}
        onClearAvatar={() => setChannelAvatarUrl(null)}
        keyword={keyword}
        onKeywordChange={setKeyword}
        onFetchLiveFeed={handleFetchLiveFeed}
        isFetchingFeed={isFetchingFeed}
        onShufflePosition={handleShufflePosition}
        userPosition={userPosition}
        onRunEyeTest={handleRunEyeTest}
        isDiagnosing={isDiagnosing}
        onExportCard={handleExportCard}
        isExporting={isExporting}
        quota={quota}
        onOpenPaywall={() => {
          setPaywallReason("upgrade");
          setPaywallOpen(true);
        }}
      />

      <PreviewCanvas
        exportRef={exportRef}
        viewport={viewport}
        onViewportChange={setViewport}
        youtubeTheme={youtubeTheme}
        onThemeChange={setYoutubeTheme}
        sideBySide={sideBySide}
        onSideBySideToggle={() => setSideBySide((prev) => !prev)}
        highlightMine={highlightMine}
        onHighlightMineToggle={() => setHighlightMine((prev) => !prev)}
        feedVideos={feedVideos}
        keyword={keyword}
        feedSource={feedSource}
        userPosition={userPosition}
        activeVariantId={activeVariantId}
        variants={variants}
        isExporting={isExporting}
      />

      <DiagnosisPanel
        open={diagnosisOpen}
        onClose={() => setDiagnosisOpen(false)}
        loading={isDiagnosing}
        error={diagnosisError}
        result={diagnosisResult}
        thumbnailUrl={activeVariant.previewUrl}
        title={title}
        activeVariantId={activeVariantId}
        onRerun={handleRunEyeTest}
      />

      <PaywallModal
        open={paywallOpen}
        reason={paywallReason}
        quota={quota}
        onClose={() => setPaywallOpen(false)}
      />

      {/* Subtle Toast Banner */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 rounded-lg border border-[#27272A] bg-[#18181B]/95 px-3.5 py-2 text-xs font-medium text-zinc-100 shadow-xl backdrop-blur-md"
        >
          {toast}
        </div>
      )}
    </main>
  );
}
