import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

/**
 * Auto-generated 1200×630 Open Graph image — no static asset required.
 * Replace with a designed image (public/og.png + metadata.openGraph.images) if preferred.
 */
export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #06111F 0%, #10223F 55%, #0B6A62 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 34, fontWeight: 700 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#0EA594",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            V
          </div>
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05 }}>Marketing that pays for itself.</div>
          <div style={{ fontSize: 30, color: "#8FE8DA" }}>SEO · Paid Ads · Social · Web Development · Design</div>
        </div>
      </div>
    ),
    size,
  );
}
