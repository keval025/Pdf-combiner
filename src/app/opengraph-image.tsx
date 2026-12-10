import { ImageResponse } from "next/og";

export const alt = "Bass Carpentry: Artisan Custom Carpentry in Austin, TX";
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
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #5b3a24, #2f1d11)",
          color: "#faf6ee",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 8, color: "#c9a26b", textTransform: "uppercase" }}>Austin, Texas</div>
        <div style={{ fontSize: 108, fontWeight: 700, marginTop: 20, fontFamily: "Georgia, serif" }}>Bass Carpentry</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#e8dcc6" }}>Artisan Custom Carpentry in the Austin Area</div>
        <div style={{ marginTop: 48, fontSize: 28, color: "#c9a26b" }}>Registered &amp; Insured General Contractor</div>
      </div>
    ),
    size,
  );
}
