import { VideoItem } from "@/types/studio";

const AI_CODING_VIDEOS: VideoItem[] = [
  {
    id: "mock-ai-1",
    title: "I Replaced My Entire IDE Setup With AI Agents for 30 Days",
    channelName: "Fireship Labs",
    channelInitials: "FL",
    channelColor: "#EF4444",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "12:41",
    viewsText: "1.4M views",
    publishedText: "5 days ago",
    descriptionSnippet:
      "I tested autonomous coding agents across 6 production repos. Here is the exact workflow, what broke in production, and how much time it actually saved.",
    dominantColor: "#1E293B",
  },
  {
    id: "mock-ai-2",
    title: "The New AI Coding Workflow Senior Engineers Are Quietly Using",
    channelName: "Theo Builds",
    channelInitials: "TB",
    channelColor: "#8B5CF6",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "19:08",
    viewsText: "642K views",
    publishedText: "2 weeks ago",
    descriptionSnippet:
      "Stop prompting in huge chat windows. Splitting specs, diffs, and verification loops changed how our team ships TypeScript features.",
    dominantColor: "#0F172A",
  },
  {
    id: "mock-ai-3",
    title: "Cursor vs Claude Code vs Windsurf — Real Full-Stack Benchmark",
    channelName: "DevStack Daily",
    channelInitials: "DD",
    channelColor: "#0EA5E9",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "24:15",
    viewsText: "489K views",
    publishedText: "6 days ago",
    descriptionSnippet:
      "Same Next.js SaaS brief, three AI coding tools, zero cherry-picking. Full cost breakdown, latency, and code quality review.",
    dominantColor: "#064E3B",
  },
  {
    id: "mock-ai-4",
    title: "Why 90% of Developers Prompt AI Wrong (And How to Fix It)",
    channelName: "ByteCraft",
    channelInitials: "BC",
    channelColor: "#F59E0B",
    verified: false,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "11:22",
    viewsText: "318K views",
    publishedText: "1 week ago",
    descriptionSnippet:
      "Context rot kills AI output quality after turn 4. Learn the 3-file context pattern that keeps generated code clean and deterministic.",
    dominantColor: "#1F2937",
  },
  {
    id: "mock-ai-5",
    title: "Building a $10k/mo Micro-SaaS in One Weekend Using AI",
    channelName: "Marc Ships",
    channelInitials: "MS",
    channelColor: "#10B981",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "16:54",
    viewsText: "892K views",
    publishedText: "3 weeks ago",
    descriptionSnippet:
      "From landing page wireframe to Stripe checkout in 48 hours. Complete breakdown of my Next.js boilerplate, prompts, and launch distribution.",
    dominantColor: "#0C4A6E",
  },
  {
    id: "mock-ai-6",
    title: "My Minimalist Desk & Terminal Setup for AI-First Engineering",
    channelName: "Kieran Dev",
    channelInitials: "KD",
    channelColor: "#EC4899",
    verified: false,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "14:07",
    viewsText: "215K views",
    publishedText: "4 days ago",
    descriptionSnippet:
      "Ghostty, tmux, Neovim, and multi-agent worktrees running side-by-side on a single ultrawide monitor without context switching.",
    dominantColor: "#3F3F46",
  },
  {
    id: "mock-ai-7",
    title: "How I Review 3,000 Lines of AI-Generated Code in 10 Minutes",
    channelName: "Pragmatic Systems",
    channelInitials: "PS",
    channelColor: "#6366F1",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "15:39",
    viewsText: "276K views",
    publishedText: "1 month ago",
    descriptionSnippet:
      "Writing code is cheap now; verifying invariants is everything. Here is my automated type-check, contract test, and diff triage system.",
    dominantColor: "#1E1B4B",
  },
  {
    id: "mock-ai-8",
    title: "Local LLMs for Coding in 2026: Are They Finally Good Enough?",
    channelName: "Hardware & Weights",
    channelInitials: "HW",
    channelColor: "#14B8A6",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "21:11",
    viewsText: "534K views",
    publishedText: "9 days ago",
    descriptionSnippet:
      "Testing quantized coding models on M4 Max and dual 4090 rigs against frontier API models on real refactoring tasks.",
    dominantColor: "#111827",
  },
  {
    id: "mock-ai-9",
    title: "Next.js App Router + AI SDK: Build a Production App From Scratch",
    channelName: "Code With Elena",
    channelInitials: "CE",
    channelColor: "#F97316",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "38:45",
    viewsText: "194K views",
    publishedText: "2 weeks ago",
    descriptionSnippet:
      "Full step-by-step tutorial covering streaming structured JSON, rate limiting, caching, and zero-downtime edge deployments.",
    dominantColor: "#27272A",
  },
  {
    id: "mock-ai-10",
    title: "Don't Learn Frameworks in 2026 — Learn These 5 Engineering Skills",
    channelName: "Staff Eng Unfiltered",
    channelInitials: "SE",
    channelColor: "#E11D48",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "13:18",
    viewsText: "748K views",
    publishedText: "3 weeks ago",
    descriptionSnippet:
      "AI can scaffold any UI in seconds. Here are the architecture, debugging, and product taste skills that keep engineers irreplaceable.",
    dominantColor: "#292524",
  },
  {
    id: "mock-ai-11",
    title: "Design Engineering Secret: Make Any Dark Mode SaaS Look Like Linear",
    channelName: "Rauno & Studio",
    channelInitials: "RS",
    channelColor: "#3B82F6",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "17:04",
    viewsText: "412K views",
    publishedText: "8 days ago",
    descriptionSnippet:
      "1px zinc borders, calibrated elevation, subtle radial sheen, and crisp tabular numbers — a practical guide to high-craft UI polish.",
    dominantColor: "#09090B",
  },
];

const HOME_GYM_VIDEOS: VideoItem[] = [
  {
    id: "mock-gym-1",
    title: "Ultimate Garage Home Gym Tour ($2,500 Budget Build)",
    channelName: "Garage Iron",
    channelInitials: "GI",
    channelColor: "#EF4444",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "16:22",
    viewsText: "924K views",
    publishedText: "1 week ago",
    descriptionSnippet:
      "Everything you actually need for strength and hypertrophy in a 1-car garage — rack, barbell, adjustable dumbbells, and stall mats.",
    dominantColor: "#18181B",
  },
  {
    id: "mock-gym-2",
    title: "5 Home Gym Mistakes That Waste Thousands of Dollars",
    channelName: "Strength Lab",
    channelInitials: "SL",
    channelColor: "#F59E0B",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "12:09",
    viewsText: "518K views",
    publishedText: "3 weeks ago",
    descriptionSnippet:
      "Before you buy cheap Amazon racks or oversized cable machines, watch this space-planning and resale value breakdown.",
    dominantColor: "#27272A",
  },
  {
    id: "mock-gym-3",
    title: "Small Apartment Home Gym Setup — Zero Wall Damage",
    channelName: "Minimalist Fit",
    channelInitials: "MF",
    channelColor: "#10B981",
    verified: false,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "10:44",
    viewsText: "341K views",
    publishedText: "5 days ago",
    descriptionSnippet:
      "Foldable bench, compact adjustable dumbbells, and sound-dampening tiles that fit inside a 6x8ft spare bedroom corner.",
    dominantColor: "#1F2937",
  },
  {
    id: "mock-gym-4",
    title: "Best Adjustable Dumbbells Tested After 2 Years of Heavy Drops",
    channelName: "Lift Review Co",
    channelInitials: "LR",
    channelColor: "#3B82F6",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "18:31",
    viewsText: "689K views",
    publishedText: "2 weeks ago",
    descriptionSnippet:
      "Long-term durability test comparing Rep, Nuobell, Ironmaster, and PowerBlock across speed of change, knurling, and rattle.",
    dominantColor: "#111827",
  },
  {
    id: "mock-gym-5",
    title: "I Built a Dream Aesthetic Home Gym in 72 Hours",
    channelName: "Noah Builds",
    channelInitials: "NB",
    channelColor: "#8B5CF6",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "20:15",
    viewsText: "1.1M views",
    publishedText: "1 month ago",
    descriptionSnippet:
      "Full transformation with matte charcoal walls, LED hex lighting, oak wall slats, mirrors, and custom plate storage.",
    dominantColor: "#0F172A",
  },
  {
    id: "mock-gym-6",
    title: "Power Rack vs Functional Trainer: Which One Should You Buy First?",
    channelName: "Barbell Blueprint",
    channelInitials: "BB",
    channelColor: "#0EA5E9",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "14:50",
    viewsText: "287K views",
    publishedText: "6 days ago",
    descriptionSnippet:
      "Comparing footprint, ceiling height clearance, progressive overload ceiling, and hybrid all-in-one trainers.",
    dominantColor: "#1E293B",
  },
  {
    id: "mock-gym-7",
    title: "Home Gym Lighting & Mirror Guide That Makes Any Space Look Pro",
    channelName: "Studio Spaces",
    channelInitials: "SS",
    channelColor: "#EC4899",
    verified: false,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "11:16",
    viewsText: "192K views",
    publishedText: "2 weeks ago",
    descriptionSnippet:
      "Overhead diffusion, 4000K color temperature, and frameless mirror mounting tips that completely transform dark basements.",
    dominantColor: "#292524",
  },
  {
    id: "mock-gym-8",
    title: "Why I Quit Commercial Gyms Forever (5-Year Cost Breakdown)",
    channelName: "Everyday Athlete",
    channelInitials: "EA",
    channelColor: "#14B8A6",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "13:04",
    viewsText: "764K views",
    publishedText: "3 weeks ago",
    descriptionSnippet:
      "Zero commute, zero waiting for squat racks, and the exact break-even math after factoring in memberships and gas.",
    dominantColor: "#1C1917",
  },
  {
    id: "mock-gym-9",
    title: "Best Rubber Flooring for Garage Gyms (Stall Mats vs Pro Tiles)",
    channelInitials: "GI",
    channelName: "Garage Iron",
    channelColor: "#EF4444",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "09:58",
    viewsText: "163K views",
    publishedText: "10 days ago",
    descriptionSnippet:
      "Smell, deadlift shock absorption, seam gaps, and moisture trapping tested side-by-side in a humid garage.",
    dominantColor: "#27272A",
  },
  {
    id: "mock-gym-10",
    title: "My 45-Minute Upper/Lower Home Gym Routine (Dumbbells + Pull-Up Bar)",
    channelName: "Coach Devon",
    channelInitials: "CD",
    channelColor: "#F97316",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "15:27",
    viewsText: "445K views",
    publishedText: "4 days ago",
    descriptionSnippet:
      "Minimal equipment, maximum tension. Exact sets, reps, and progression targets you can run four days a week.",
    dominantColor: "#18181B",
  },
  {
    id: "mock-gym-11",
    title: "Touring Subscribers' Craziest Home Gyms ($500 to $50,000)",
    channelName: "Strength Lab",
    channelInitials: "SL",
    channelColor: "#F59E0B",
    verified: true,
    thumbnailUrl:
      "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1280&h=720&q=80",
    duration: "22:48",
    viewsText: "1.3M views",
    publishedText: "2 months ago",
    descriptionSnippet:
      "Reacting to 12 viewer-submitted basement, shed, and garage gym setups and stealing the smartest storage hacks.",
    dominantColor: "#09090B",
  },
];

export function getMockFeed(query: string): VideoItem[] {
  const normalized = query.trim().toLowerCase();

  if (
    normalized.includes("gym") ||
    normalized.includes("fitness") ||
    normalized.includes("workout") ||
    normalized.includes("home gym")
  ) {
    return HOME_GYM_VIDEOS;
  }

  if (
    !normalized ||
    normalized.includes("ai") ||
    normalized.includes("cod") ||
    normalized.includes("dev") ||
    normalized.includes("saas") ||
    normalized.includes("workflow") ||
    normalized.includes("tech")
  ) {
    return AI_CODING_VIDEOS;
  }

  // Blend & lightly adapt the first 2 titles to reflect the custom niche query
  const topicLabel = query
    .trim()
    .split(/\s+/)
    .slice(0, 4)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return AI_CODING_VIDEOS.map((item, idx) => {
    if (idx === 0) {
      return {
        ...item,
        id: `mock-custom-0-${normalized.slice(0, 12)}`,
        title: `The Complete ${topicLabel} Guide Nobody Talks About`,
      };
    }
    if (idx === 1) {
      return {
        ...item,
        id: `mock-custom-1-${normalized.slice(0, 12)}`,
        title: `I Tested Top ${topicLabel} Setups for 30 Days — Honest Results`,
      };
    }
    if (idx === 3) {
      return {
        ...item,
        id: `mock-custom-3-${normalized.slice(0, 12)}`,
        title: `7 ${topicLabel} Mistakes Beginners Always Make`,
      };
    }
    return item;
  });
}

export const INITIAL_MOCK_FEED: VideoItem[] = AI_CODING_VIDEOS;
