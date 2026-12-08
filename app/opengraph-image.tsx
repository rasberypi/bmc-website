import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

/**
 * 1200×630 Open Graph image (shown when the site is shared on Facebook, LinkedIn, X, WhatsApp…).
 * Generated at build time with the company logo from public/logo.png.
 */
export const alt = `${site.name} | Best Marketing Agency in USA`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public", "logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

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
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 40, fontWeight: 800 }}>
          {/* Light tile behind the dark logo, as in the navbar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 10,
              borderRadius: 20,
              background: "linear-gradient(135deg, #ffffff, #f1f5f9)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse only supports <img> */}
            <img src={logoSrc} width={130} height={100} alt="" style={{ objectFit: "contain" }} />
          </div>
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.05 }}>Best Marketing Agency in USA</div>
          <div style={{ fontSize: 30, color: "#8FE8DA" }}>SEO · Paid Ads · Social · Web Development · Design</div>
        </div>
      </div>
    ),
    size,
  );
}
