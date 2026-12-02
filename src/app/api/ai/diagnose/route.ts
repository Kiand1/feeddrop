import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { DiagnosisRequest, DiagnosisResult } from "@/types/studio";

function normalizeDiagnosis(
  raw: Partial<DiagnosisResult>,
  source: DiagnosisResult["source"]
): DiagnosisResult {
  const numericScore =
    typeof raw.glanceScore === "number" && Number.isFinite(raw.glanceScore)
      ? Math.min(100, Math.max(1, Math.round(raw.glanceScore)))
      : 82;

  const readability =
    raw.mobileReadability === "High" ||
    raw.mobileReadability === "Medium" ||
    raw.mobileReadability === "Low"
      ? raw.mobileReadability
      : numericScore >= 78
        ? "High"
        : numericScore >= 58
          ? "Medium"
          : "Low";

  const contrastAlert =
    typeof raw.contrastAlert === "string" && raw.contrastAlert.trim().length > 0
      ? raw.contrastAlert.trim()
      : "Your darker edge tones sit close to YouTube Dark Mode (#0F0F0F); consider adding a crisp rim light or lighter subject separation.";

  const fixes = Array.isArray(raw.actionableFixes)
    ? raw.actionableFixes
        .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
        .map((item) => item.trim())
        .slice(0, 4)
    : [];

  while (fixes.length < 3) {
    const defaults = [
      "Keep on-thumbnail text under 4 bold words so viewers decode the promise inside 0.5 seconds on 390px mobile feeds.",
      "Increase luminance contrast between your primary focal element and the outer canvas edge to avoid blending into neighboring thumbnails.",
      "Leave breathing room in the bottom-right corner so YouTube's duration pill never overlaps key text or icons.",
    ];
    fixes.push(defaults[fixes.length]);
  }

  return {
    glanceScore: numericScore,
    mobileReadability: readability,
    contrastAlert,
    actionableFixes: fixes,
    source,
  };
}

function buildSmartMockDiagnosis(payload: DiagnosisRequest): DiagnosisResult {
  const title = payload.title.trim();
  const titleLen = title.length;
  const hasNumber = /\d/.test(title);
  const isDarkCanvas = (payload.youtubeTheme ?? "dark") === "dark";
  const topCompetitors = payload.competitors.slice(0, 3);
  const darkCompetitors = topCompetitors.filter((c) => {
    const hex = c.dominantColor.replace("#", "");
    if (hex.length !== 6) return true;
    const r = Number.parseInt(hex.slice(0, 2), 16);
    const g = Number.parseInt(hex.slice(2, 4), 16);
    const b = Number.parseInt(hex.slice(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance < 0.35;
  }).length;

  let score = 78;
  if (titleLen >= 24 && titleLen <= 56) score += 6;
  if (titleLen > 65) score -= 9;
  if (hasNumber) score += 4;
  if (payload.thumbnailBase64.includes("high-contrast") || payload.thumbnailBase64.includes("FDE047")) {
    score += 4;
  }

  const clampedScore = Math.min(94, Math.max(54, score));
  const readability: DiagnosisResult["mobileReadability"] =
    titleLen > 68 ? "Medium" : clampedScore >= 80 ? "High" : "Medium";

  const contrastAlert = isDarkCanvas
    ? darkCompetitors >= 2
      ? `Your dark tones compete with ${darkCompetitors} of the top 3 dark competitor cards on YouTube Dark Mode (#0F0F0F); adding a subtle warm rim light or brighter focal cutout will create instant scroll-stop separation.`
      : "Your dark blue background blends slightly into YouTube Dark Mode (#0F0F0F); consider adding a subtle rim light or higher-luminance focal subject."
    : "On YouTube Light Mode (#FFFFFF), the high-contrast dark frame pops nicely, though micro-text near the edges loses clarity at mobile feed scale.";

  const actionableFixes: string[] = [
    titleLen > 60
      ? `Trim your title from ${titleLen} characters to under 55 characters so the core hook stays visible before mobile 2-line truncation.`
      : "Create complementary tension between thumbnail text and title — avoid repeating the exact same words in both places.",
    "Boost subject-to-background separation by +15% brightness or a 2px–4px rim glow so the card breaks out of neighboring dark thumbnails.",
    "Keep the bottom-right 18% of the canvas free of text or badges so YouTube's timestamp pill never obscures your focal point.",
  ];

  return {
    glanceScore: clampedScore,
    mobileReadability: readability,
    contrastAlert,
    actionableFixes,
    source: "mock",
  };
}

function parseDataUrl(dataUrl: string): { mimeType: string; base64Data: string } | null {
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!match) return null;
  return { mimeType: match[1], base64Data: match[2] };
}

function buildSystemPrompt(payload: DiagnosisRequest): string {
  const competitorLines = payload.competitors
    .slice(0, 3)
    .map(
      (c, i) =>
        `${i + 1}. "${c.title}" (dominant color: ${c.dominantColor}${c.channelName ? `, channel: ${c.channelName}` : ""})`
    )
    .join("\n");

  return [
    "You are an expert YouTube packaging strategist performing a strict 0.5-second first-glance thumbnail & title diagnosis.",
    `User Video Title: "${payload.title}" (${payload.title.length} chars)`,
    `Active YouTube Canvas Theme: ${payload.youtubeTheme === "light" ? "Light (#FFFFFF)" : "Dark (#0F0F0F)"}`,
    "Top 3 Surrounding Competitor Videos:",
    competitorLines || "1. Generic tech benchmark video (#18181B)",
    "",
    "Evaluate visual contrast against YouTube's UI and neighboring thumbnails, mobile readability at 390px viewport width, focal hierarchy, and title-thumbnail synergy.",
    "Return ONLY valid JSON matching this exact schema:",
    JSON.stringify({
      glanceScore: 82,
      mobileReadability: "High",
      contrastAlert:
        "One concise sentence identifying the biggest contrast or blend risk.",
      actionableFixes: [
        "Specific concrete fix #1",
        "Specific concrete fix #2",
        "Specific concrete fix #3",
      ],
    }),
  ].join("\n");
}

function extractJsonObject(text: string): Partial<DiagnosisResult> {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  const firstBrace = candidate.indexOf("{");
  const lastBrace = candidate.lastIndexOf("}");
  const slice =
    firstBrace !== -1 && lastBrace !== -1
      ? candidate.slice(firstBrace, lastBrace + 1)
      : candidate;
  return JSON.parse(slice) as Partial<DiagnosisResult>;
}

export async function POST(request: NextRequest) {
  let body: Partial<DiagnosisRequest> = {};
  try {
    body = (await request.json()) as Partial<DiagnosisRequest>;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const payload: DiagnosisRequest = {
    thumbnailBase64: typeof body.thumbnailBase64 === "string" ? body.thumbnailBase64 : "",
    title: typeof body.title === "string" && body.title.trim() ? body.title.trim() : "Untitled Video",
    channelName: typeof body.channelName === "string" ? body.channelName : "Your Channel",
    youtubeTheme: body.youtubeTheme === "light" ? "light" : "dark",
    competitors: Array.isArray(body.competitors) ? body.competitors.slice(0, 5) : [],
  };

  if (!payload.thumbnailBase64) {
    return NextResponse.json(
      { error: "Please upload or select a thumbnail before running AI Eye-Test." },
      { status: 400 }
    );
  }

  const parsedImage = parseDataUrl(payload.thumbnailBase64);
  const isRasterImage =
    parsedImage !== null &&
    ["image/png", "image/jpeg", "image/jpg", "image/webp"].includes(
      parsedImage.mimeType.toLowerCase()
    );

  const prompt = buildSystemPrompt(payload);

  // 1. Try Gemini via @google/genai when GEMINI_API_KEY is configured
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    try {
      const ai = new GoogleGenAI({ apiKey: geminiKey });
      const parts: Array<
        | { text: string }
        | { inlineData: { mimeType: string; data: string } }
      > = [{ text: prompt }];

      if (isRasterImage && parsedImage) {
        parts.push({
          inlineData: {
            mimeType: parsedImage.mimeType,
            data: parsedImage.base64Data,
          },
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [{ role: "user", parts }],
        config: {
          responseMimeType: "application/json",
          temperature: 0.4,
        },
      });

      const responseText = response.text ?? "";
      const parsed = extractJsonObject(responseText);
      return NextResponse.json<DiagnosisResult>(
        normalizeDiagnosis(parsed, "gemini")
      );
    } catch (err) {
      console.warn("[FeedDrop] Gemini diagnosis failed, checking fallback:", err);
    }
  }

  // 2. Try OpenAI Vision when OPENAI_API_KEY is configured
  const openAiKey = process.env.OPENAI_API_KEY?.trim();
  if (openAiKey) {
    try {
      const userContent: Array<
        | { type: "text"; text: string }
        | { type: "image_url"; image_url: { url: string; detail: "low" | "high" } }
      > = [{ type: "text", text: prompt }];

      if (isRasterImage) {
        userContent.push({
          type: "image_url",
          image_url: { url: payload.thumbnailBase64, detail: "low" },
        });
      }

      const openAiRes = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          response_format: { type: "json_object" },
          temperature: 0.4,
          messages: [
            {
              role: "system",
              content:
                "You analyze YouTube thumbnails and titles for 0.5-second glance impact and return strict JSON.",
            },
            { role: "user", content: userContent },
          ],
        }),
      });

      if (!openAiRes.ok) {
        throw new Error(`OpenAI API responded with ${openAiRes.status}`);
      }

      const openAiJson = (await openAiRes.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const content = openAiJson.choices?.[0]?.message?.content ?? "";
      const parsed = extractJsonObject(content);
      return NextResponse.json<DiagnosisResult>(
        normalizeDiagnosis(parsed, "openai")
      );
    } catch (err) {
      console.warn("[FeedDrop] OpenAI diagnosis failed, falling back to mock:", err);
    }
  }

  // 3. Deterministic structured fallback when no AI key is set
  await new Promise((resolve) => setTimeout(resolve, 450));
  return NextResponse.json<DiagnosisResult>(buildSmartMockDiagnosis(payload));
}
