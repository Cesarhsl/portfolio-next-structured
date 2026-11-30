import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem de prévia usada no LinkedIn, WhatsApp etc. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "radial-gradient(circle at 85% 10%, #1d5246 0%, #0e1513 55%)",
          color: "#f1f3ec",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#f1f3ec",
              color: "#0e1513",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            CL
          </div>
          <div style={{ fontSize: 26, color: "#9fb3ab", letterSpacing: 4, textTransform: "uppercase" }}>
            {site.location}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>{site.shortName}</div>
          <div style={{ marginTop: 28, fontSize: 38, color: "#6ee7c3" }}>{site.role}</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 24, color: "#9fb3ab" }}>
          {["Agentes de IA", "LLMs & RAG", "Node.js / TypeScript", "Python", "Dados"].map((t) => (
            <div key={t} style={{ border: "1px solid #2b3a35", borderRadius: 999, padding: "10px 22px" }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
