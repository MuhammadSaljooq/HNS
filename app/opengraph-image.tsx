import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.fullName} — ${site.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/nhs-logo-metal.png"));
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
          background: "#fbfbfc",
          color: "#0c0d0f",
          padding: "72px",
          fontFamily: "monospace",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={282} height={120} alt="" />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 96,
            lineHeight: 1.0,
            letterSpacing: "-0.04em",
          }}
        >
          <span>Your Business,</span>
          <span style={{ display: "flex" }}>
            Our&nbsp;
            <span style={{ borderBottom: "8px solid #56616e" }}>Software</span>
            <span style={{ color: "#56616e" }}>.</span>
          </span>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 24,
            color: "#555a62",
            maxWidth: 900,
          }}
        >
          Custom software built around the way your business works.
        </div>
      </div>
    ),
    { ...size },
  );
}
