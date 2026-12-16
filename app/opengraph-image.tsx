import { ImageResponse } from "next/og";
import { portfolioData } from "@/lib/portfolio-data";

export const alt = `${portfolioData.name}, ${portfolioData.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #030712, #0c2a43)",
          color: "#f8fafc",
        }}
      >
        <div style={{ fontSize: 92 }}>{portfolioData.name}</div>
        <div style={{ marginTop: 20, fontSize: 40, color: "#7dd3fc" }}>{portfolioData.role}</div>
        <div style={{ marginTop: 48, fontSize: 30, color: "#cbd5e1" }}>
          WOLFX, Elite Chauffeurs, All-Cures and more
        </div>
      </div>
    ),
    size
  );
}
