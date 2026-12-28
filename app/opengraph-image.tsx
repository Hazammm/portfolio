import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name}, AI Engineer and Certified Ethical Hacker`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const root = process.cwd();
  const [photo, regular, bold] = await Promise.all([
    readFile(join(root, "assets/hazam-liaqat.jpg")),
    readFile(join(root, "node_modules/@fontsource/inter/files/inter-latin-400-normal.woff")),
    readFile(join(root, "node_modules/@fontsource/inter/files/inter-latin-700-normal.woff")),
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 96px",
          background: "linear-gradient(135deg, #0a6fe8 0%, #005fcc 48%, #00489a 100%)",
          color: "#ffffff",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ fontSize: 80, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>{profile.name}</div>
          <div style={{ fontSize: 38, fontWeight: 700, marginTop: 18, color: "#dbeafe" }}>
            AI Engineer · Certified Ethical Hacker
          </div>
          <div style={{ fontSize: 30, marginTop: 32, lineHeight: 1.4 }}>
            LLM applications, AI agents and RAG systems with LangGraph, FastAPI and MCP.
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          width={320}
          height={320}
          alt=""
          style={{ borderRadius: 9999, border: "8px solid rgba(255,255,255,0.9)", objectFit: "cover" }}
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
