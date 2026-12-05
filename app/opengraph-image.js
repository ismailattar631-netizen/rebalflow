import { ImageResponse } from "next/og";

export const alt = "Rebalflow — AI UGC Ads Agency for Brands";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 80px",
          background:
            "radial-gradient(circle at 85% 15%, rgba(124,92,255,0.45), transparent 45%), radial-gradient(circle at 10% 90%, rgba(255,92,138,0.35), transparent 45%), #0b0b12",
          color: "#f4f4fa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: "linear-gradient(135deg, #ff5c8a, #7c5cff)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 44,
              fontWeight: 900,
              color: "#fff",
            }}
          >
            R
          </div>
          <div style={{ fontSize: 40, fontWeight: 800 }}>Rebalflow</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              fontWeight: 700,
              color: "#ff5c8a",
              letterSpacing: 3,
              textTransform: "uppercase",
              marginBottom: 18,
            }}
          >
            AI UGC Ads Agency
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 78, fontWeight: 900, lineHeight: 1.05, maxWidth: 1000 }}>
            Scroll-stopping UGC ads, made with AI.
          </div>
        </div>

        <div style={{ display: "flex", gap: 36, fontSize: 28, color: "#a3a3b8" }}>
          <span>Reels</span>
          <span>TikTok</span>
          <span>YouTube Shorts</span>
          <span>Meta Ads</span>
          <span style={{ marginLeft: "auto", color: "#f4f4fa", fontWeight: 700 }}>rebalflow.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
