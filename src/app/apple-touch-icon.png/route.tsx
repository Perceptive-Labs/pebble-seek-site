import { ImageResponse } from "next/og";

// Static export: generate this file once at build time.
export const dynamic = "force-static";

const size = { width: 180, height: 180 };

/**
 * Home-screen icon, written as /apple-touch-icon.png: the PebbleSeek ring in brand blue
 * (the logo PNGs are too small to scale up). Named `*.png` so the export keeps the extension.
 */
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff" }}>
        <div
          style={{
            width: 118,
            height: 104,
            borderRadius: "50%",
            border: "12px solid #004aad",
            transform: "rotate(-14deg)",
          }}
        />
      </div>
    ),
    size,
  );
}
