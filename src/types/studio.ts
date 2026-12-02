export type VariantId = "A" | "B" | "C";

export type ViewportMode = "desktop-grid" | "desktop-search" | "mobile-feed";

export type YouTubeTheme = "dark" | "light";

export type PaywallTriggerReason = "search" | "diagnose" | "upgrade";

export interface ThumbnailVariant {
  id: VariantId;
  label: string;
  previewUrl: string | null;
  dataUrl: string | null;
  fileName: string | null;
  isSample?: boolean;
}

export interface VideoItem {
  id: string;
  title: string;
  channelName: string;
  channelAvatarUrl?: string;
  channelInitials: string;
  channelColor: string;
  verified?: boolean;
  thumbnailUrl: string;
  duration: string;
  viewsText: string;
  publishedText: string;
  descriptionSnippet: string;
  dominantColor: string;
  isUserVideo?: boolean;
  variantId?: VariantId;
}

export interface SearchFeedResponse {
  source: "youtube" | "mock";
  cached?: boolean;
  query: string;
  videos: VideoItem[];
  note?: string;
}

export interface CompetitorContext {
  title: string;
  dominantColor: string;
  channelName?: string;
}

export interface DiagnosisRequest {
  thumbnailBase64: string;
  title: string;
  channelName?: string;
  youtubeTheme?: YouTubeTheme;
  competitors: CompetitorContext[];
}

export interface DiagnosisResult {
  glanceScore: number;
  mobileReadability: "High" | "Medium" | "Low";
  contrastAlert: string;
  actionableFixes: string[];
  source?: "gemini" | "openai" | "mock";
}

export interface UsageQuotaState {
  freeSearchesUsed: number;
  freeDiagnosesUsed: number;
  maxFreeSearches: number;
  maxFreeDiagnoses: number;
}
