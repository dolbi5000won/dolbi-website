import { ImageResponse } from "next/og";

export const alt = "DOLBI STUDIO — Technology Meets Creativity.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "center",
      width: "100%", height: "100%", padding: "90px", color: "#f5f5f7",
      backgroundImage: "linear-gradient(135deg, #08090d 25%, #37245b 75%, #10313b)",
    }}>
      <div style={{ color: "#22d3ee", fontSize: 25, letterSpacing: 5 }}>AI POWERED CREATIVE STUDIO</div>
      <div style={{ display: "flex", fontSize: 100, fontWeight: 800, letterSpacing: -6 }}>
        DOLBI STUDIO<span style={{ color: "#a78bfa" }}>.</span>
      </div>
      <div style={{ fontSize: 38 }}>Technology Meets Creativity.</div>
    </div>,
    size,
  );
}
