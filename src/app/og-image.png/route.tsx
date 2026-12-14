import { ImageResponse } from "next/og";

// Static export: generate this file once at build time.
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

/**
 * Social preview image (Open Graph and Twitter), written as /og-image.png at build time.
 * A route named `*.png` (rather than the opengraph-image convention) keeps the .png extension
 * in the static export, so any host serves it as image/png.
 */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #ffffff 0%, #eef4fd 60%, #dbe7fa 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 52, height: 46, borderRadius: "50%", border: "7px solid #004aad", transform: "rotate(-14deg)" }} />
          <div style={{ fontSize: 40, fontWeight: 700, color: "#0b1220" }}>PebbleSeek</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 700, color: "#0b1220", lineHeight: 1.1 }}>Interview every applicant.</div>
          <div style={{ fontSize: 68, fontWeight: 700, color: "#004aad", lineHeight: 1.1 }}>Meet only the best.</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#3b4557" }}>
            AI resume screening, AI video interviews and coding assessments.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#004aad", fontWeight: 600 }}>pebbleseek.com</div>
      </div>
    ),
    size,
  );
}
