import { ThumbnailVariant } from "@/types/studio";

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

const SAMPLE_VARIANT_A_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">
  <defs>
    <linearGradient id="bgA" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#071326"/>
      <stop offset="55%" stop-color="#0F2747"/>
      <stop offset="100%" stop-color="#1E1B4B"/>
    </linearGradient>
    <radialGradient id="glowA" cx="72%" cy="45%" r="48%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accentA" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#818CF8"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#bgA)"/>
  <rect width="1280" height="720" fill="url(#glowA)"/>
  <g opacity="0.14" stroke="#94A3B8" stroke-width="1">
    <line x1="0" y1="120" x2="1280" y2="120"/>
    <line x1="0" y1="240" x2="1280" y2="240"/>
    <line x1="0" y1="360" x2="1280" y2="360"/>
    <line x1="0" y1="480" x2="1280" y2="480"/>
    <line x1="0" y1="600" x2="1280" y2="600"/>
    <line x1="256" y1="0" x2="256" y2="720"/>
    <line x1="512" y1="0" x2="512" y2="720"/>
    <line x1="768" y1="0" x2="768" y2="720"/>
    <line x1="1024" y1="0" x2="1024" y2="720"/>
  </g>
  <rect x="740" y="96" width="464" height="528" rx="28" fill="#090F1D" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="3"/>
  <circle cx="784" cy="140" r="9" fill="#EF4444"/>
  <circle cx="814" cy="140" r="9" fill="#F59E0B"/>
  <circle cx="844" cy="140" r="9" fill="#22C55E"/>
  <rect x="780" y="186" width="220" height="18" rx="9" fill="#38BDF8" opacity="0.85"/>
  <rect x="780" y="226" width="360" height="14" rx="7" fill="#334155"/>
  <rect x="780" y="258" width="310" height="14" rx="7" fill="#334155"/>
  <rect x="780" y="308" width="384" height="118" rx="18" fill="#111C33" stroke="#38BDF8" stroke-opacity="0.35" stroke-width="2"/>
  <text x="808" y="356" fill="#7DD3FC" font-family="Inter,system-ui,sans-serif" font-size="24" font-weight="700">AI AGENT PIPELINE</text>
  <text x="808" y="396" fill="#E2E8F0" font-family="ui-monospace,monospace" font-size="26" font-weight="700">10.4x FASTER SHIP</text>
  <rect x="780" y="456" width="180" height="122" rx="18" fill="#172554"/>
  <text x="808" y="512" fill="#93C5FD" font-family="Inter,system-ui,sans-serif" font-size="20" font-weight="600">BUGS</text>
  <text x="808" y="556" fill="#FFFFFF" font-family="Inter,system-ui,sans-serif" font-size="44" font-weight="900">-78%</text>
  <rect x="984" y="456" width="180" height="122" rx="18" fill="#0F3A4A"/>
  <text x="1012" y="512" fill="#67E8F9" font-family="Inter,system-ui,sans-serif" font-size="20" font-weight="600">SPEED</text>
  <text x="1012" y="556" fill="#FFFFFF" font-family="Inter,system-ui,sans-serif" font-size="44" font-weight="900">10x</text>
  <rect x="78" y="110" width="246" height="48" rx="24" fill="url(#accentA)"/>
  <text x="106" y="142" fill="#020617" font-family="Inter,system-ui,sans-serif" font-size="22" font-weight="900" letter-spacing="1.5">2026 STACK</text>
  <text x="74" y="294" fill="#FFFFFF" font-family="Inter,system-ui,sans-serif" font-size="112" font-weight="900" letter-spacing="-3">STOP</text>
  <text x="74" y="416" fill="#38BDF8" font-family="Inter,system-ui,sans-serif" font-size="112" font-weight="900" letter-spacing="-3">CODING</text>
  <text x="74" y="538" fill="#F8FAFC" font-family="Inter,system-ui,sans-serif" font-size="112" font-weight="900" letter-spacing="-3">SLOW.</text>
  <text x="78" y="612" fill="#94A3B8" font-family="Inter,system-ui,sans-serif" font-size="34" font-weight="600">My real 4-agent workflow</text>
</svg>
`;

const SAMPLE_VARIANT_B_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">
  <defs>
    <linearGradient id="bgB" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#18181B"/>
      <stop offset="100%" stop-color="#09090B"/>
    </linearGradient>
    <radialGradient id="glowB" cx="28%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#bgB)"/>
  <rect width="1280" height="720" fill="url(#glowB)"/>
  <rect x="64" y="64" width="1152" height="592" rx="32" fill="none" stroke="#F59E0B" stroke-opacity="0.35" stroke-width="4"/>
  <rect x="108" y="118" width="214" height="52" rx="12" fill="#EF4444"/>
  <text x="134" y="153" fill="#FFFFFF" font-family="Inter,system-ui,sans-serif" font-size="26" font-weight="900" letter-spacing="1">BEFORE → AFTER</text>
  <text x="104" y="330" fill="#FDE047" font-family="Inter,system-ui,sans-serif" font-size="136" font-weight="900" letter-spacing="-4">10X AI</text>
  <text x="104" y="468" fill="#FFFFFF" font-family="Inter,system-ui,sans-serif" font-size="116" font-weight="900" letter-spacing="-3">WORKFLOW</text>
  <rect x="108" y="518" width="490" height="78" rx="18" fill="#F59E0B"/>
  <text x="142" y="570" fill="#09090B" font-family="Inter,system-ui,sans-serif" font-size="38" font-weight="900">12 MIN → 90 SECONDS</text>
  <g transform="translate(808,136)">
    <rect width="364" height="448" rx="28" fill="#1F1F23" stroke="#52525B" stroke-width="3"/>
    <rect x="28" y="32" width="308" height="170" rx="18" fill="#27272A"/>
    <text x="54" y="96" fill="#A1A1AA" font-family="Inter,system-ui,sans-serif" font-size="24" font-weight="700">OLD SETUP</text>
    <text x="54" y="164" fill="#EF4444" font-family="Inter,system-ui,sans-serif" font-size="64" font-weight="900">4.5 HRS</text>
    <rect x="28" y="232" width="308" height="184" rx="18" fill="#14532D" stroke="#22C55E" stroke-width="3"/>
    <text x="54" y="294" fill="#86EFAC" font-family="Inter,system-ui,sans-serif" font-size="24" font-weight="700">NEW AI FLOW</text>
    <text x="54" y="372" fill="#FFFFFF" font-family="Inter,system-ui,sans-serif" font-size="72" font-weight="900">18 MIN</text>
  </g>
</svg>
`;

export const INITIAL_VARIANTS: ThumbnailVariant[] = [
  {
    id: "A",
    label: "Variant A",
    previewUrl: svgToDataUrl(SAMPLE_VARIANT_A_SVG),
    dataUrl: svgToDataUrl(SAMPLE_VARIANT_A_SVG),
    fileName: "sample-cyber-blue.svg",
    isSample: true,
  },
  {
    id: "B",
    label: "Variant B",
    previewUrl: svgToDataUrl(SAMPLE_VARIANT_B_SVG),
    dataUrl: svgToDataUrl(SAMPLE_VARIANT_B_SVG),
    fileName: "sample-high-contrast.svg",
    isSample: true,
  },
  {
    id: "C",
    label: "Variant C",
    previewUrl: null,
    dataUrl: null,
    fileName: null,
    isSample: false,
  },
];
