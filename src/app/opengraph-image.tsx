import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} — ${siteConfig.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "radial-gradient(circle at 15% 10%, #13305a 0%, #0B1120 55%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "linear-gradient(135deg, #38BDF8, #818CF8)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0B1120",
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            {siteConfig.shortName}
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#34d399" }}>● {siteConfig.availability}</div>
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>{siteConfig.name}</div>
        <div
          style={{
            display: "flex",
            fontSize: 40,
            marginTop: 12,
            backgroundImage: "linear-gradient(90deg, #38BDF8, #818CF8)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {siteConfig.title}
        </div>
        <div style={{ display: "flex", fontSize: 26, marginTop: 36, color: "#94A3B8", maxWidth: 940, lineHeight: 1.4 }}>
          C# · .NET · ASP.NET Core · React · Next.js · Azure · AI Integration
        </div>
      </div>
    ),
    size,
  );
}
