import { NextRequest, NextResponse } from "next/server";
import { getMockFeed } from "@/lib/mock-feed";
import { SearchFeedResponse, VideoItem } from "@/types/studio";

const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

interface CacheEntry {
  expiresAt: number;
  payload: SearchFeedResponse;
}

const searchCache = new Map<string, CacheEntry>();

const CHANNEL_PALETTE = [
  "#EF4444",
  "#F97316",
  "#F59E0B",
  "#10B981",
  "#0EA5E9",
  "#3B82F6",
  "#6366F1",
  "#8B5CF6",
  "#EC4899",
  "#14B8A6",
];

function hashColor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return CHANNEL_PALETTE[hash % CHANNEL_PALETTE.length];
}

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "YT";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function parseIsoDuration(iso: string | undefined): string {
  if (!iso) return "12:34";
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return "12:34";
  const hours = Number.parseInt(match[1] ?? "0", 10);
  const minutes = Number.parseInt(match[2] ?? "0", 10);
  const seconds = Number.parseInt(match[3] ?? "0", 10);
  const secStr = String(seconds).padStart(2, "0");
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${secStr}`;
  }
  return `${minutes}:${secStr}`;
}

function formatViewCount(raw: string | undefined): string {
  const count = Number.parseInt(raw ?? "0", 10);
  if (!Number.isFinite(count) || count <= 0) return "12K views";
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(count >= 10_000_000 ? 0 : 1)}M views`;
  }
  if (count >= 1_000) {
    return `${Math.round(count / 1_000)}K views`;
  }
  return `${count} views`;
}

function formatRelativeTime(publishedAt: string | undefined): string {
  if (!publishedAt) return "2 weeks ago";
  const published = Date.parse(publishedAt);
  if (!Number.isFinite(published)) return "2 weeks ago";
  const diffSeconds = Math.max(60, Math.floor((Date.now() - published) / 1000));
  const units: Array<[number, string]> = [
    [31_536_000, "year"],
    [2_592_000, "month"],
    [604_800, "week"],
    [86_400, "day"],
    [3_600, "hour"],
    [60, "minute"],
  ];
  for (const [seconds, label] of units) {
    const val = Math.floor(diffSeconds / seconds);
    if (val >= 1) {
      return `${val} ${label}${val > 1 ? "s" : ""} ago`;
    }
  }
  return "Just now";
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

interface YouTubeSearchItem {
  id?: { videoId?: string };
  snippet?: {
    title?: string;
    channelTitle?: string;
    publishedAt?: string;
    description?: string;
    thumbnails?: {
      maxres?: { url?: string };
      high?: { url?: string };
      medium?: { url?: string };
    };
  };
}

interface YouTubeVideoDetail {
  id?: string;
  contentDetails?: { duration?: string };
  statistics?: { viewCount?: string };
}

export async function POST(request: NextRequest) {
  let rawQuery = "AI coding workflow";
  try {
    const body = (await request.json()) as { query?: unknown };
    if (typeof body?.query === "string" && body.query.trim().length > 0) {
      rawQuery = body.query.trim().slice(0, 120);
    }
  } catch {
    // Use default query when request body is empty or malformed
  }

  const cacheKey = rawQuery.toLowerCase();
  const cached = searchCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return NextResponse.json<SearchFeedResponse>({
      ...cached.payload,
      cached: true,
    });
  }

  const apiKey = process.env.YOUTUBE_API_KEY?.trim();

  if (!apiKey) {
    const fallback: SearchFeedResponse = {
      source: "mock",
      query: rawQuery,
      videos: getMockFeed(rawQuery),
      note: "Showing curated demo feed (set YOUTUBE_API_KEY for live YouTube results).",
    };
    return NextResponse.json<SearchFeedResponse>(fallback);
  }

  try {
    const searchParams = new URLSearchParams({
      part: "snippet",
      type: "video",
      maxResults: "11",
      q: rawQuery,
      relevanceLanguage: "en",
      key: apiKey,
    });

    const searchRes = await fetch(
      `https://www.googleapis.com/youtube/v3/search?${searchParams.toString()}`,
      { cache: "no-store" }
    );

    if (!searchRes.ok) {
      throw new Error(`YouTube search API responded with ${searchRes.status}`);
    }

    const searchJson = (await searchRes.json()) as {
      items?: YouTubeSearchItem[];
    };
    const items = (searchJson.items ?? []).filter((item) => item.id?.videoId);

    if (items.length === 0) {
      throw new Error("YouTube search returned no videos");
    }

    const videoIds = items
      .map((item) => item.id?.videoId)
      .filter((id): id is string => Boolean(id));

    const detailParams = new URLSearchParams({
      part: "contentDetails,statistics",
      id: videoIds.join(","),
      key: apiKey,
    });

    const detailsRes = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?${detailParams.toString()}`,
      { cache: "no-store" }
    );

    const detailsMap = new Map<string, YouTubeVideoDetail>();
    if (detailsRes.ok) {
      const detailsJson = (await detailsRes.json()) as {
        items?: YouTubeVideoDetail[];
      };
      for (const detail of detailsJson.items ?? []) {
        if (detail.id) detailsMap.set(detail.id, detail);
      }
    }

    const videos: VideoItem[] = items.map((item, idx) => {
      const videoId = item.id?.videoId ?? `yt-${idx}`;
      const snippet = item.snippet;
      const detail = detailsMap.get(videoId);
      const channelName = decodeHtmlEntities(
        snippet?.channelTitle ?? "YouTube Creator"
      );
      const thumb =
        snippet?.thumbnails?.maxres?.url ??
        snippet?.thumbnails?.high?.url ??
        snippet?.thumbnails?.medium?.url ??
        `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

      return {
        id: videoId,
        title: decodeHtmlEntities(snippet?.title ?? "Untitled YouTube Video"),
        channelName,
        channelInitials: getInitials(channelName),
        channelColor: hashColor(channelName),
        verified: Number.parseInt(detail?.statistics?.viewCount ?? "0", 10) >= 100_000,
        thumbnailUrl: thumb,
        duration: parseIsoDuration(detail?.contentDetails?.duration),
        viewsText: formatViewCount(detail?.statistics?.viewCount),
        publishedText: formatRelativeTime(snippet?.publishedAt),
        descriptionSnippet:
          decodeHtmlEntities(snippet?.description ?? "").slice(0, 160) ||
          "Watch the full breakdown, benchmarks, and practical takeaways in this video.",
        dominantColor: "#18181B",
      };
    });

    const payload: SearchFeedResponse = {
      source: "youtube",
      cached: false,
      query: rawQuery,
      videos,
    };

    searchCache.set(cacheKey, {
      expiresAt: Date.now() + CACHE_TTL_MS,
      payload,
    });

    return NextResponse.json<SearchFeedResponse>(payload);
  } catch (error) {
    console.warn("[FeedDrop] YouTube API fallback triggered:", error);
    const fallback: SearchFeedResponse = {
      source: "mock",
      query: rawQuery,
      videos: getMockFeed(rawQuery),
      note: "Live YouTube API unavailable or quota reached — displaying curated fallback feed.",
    };
    return NextResponse.json<SearchFeedResponse>(fallback);
  }
}
