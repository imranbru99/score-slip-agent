import { ImageResponse } from "next/og";

export const alt = "Score Slip manila folder with the Reading line 18 of 20, 90 percent.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f3e6c8",
          color: "#161616",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, textTransform: "uppercase" }}>Score Slip</div>
        <div style={{ fontSize: 72, marginTop: 16 }}>Reading</div>
        <div
          style={{
            marginTop: 28,
            fontSize: 42,
            border: "6px solid #111111",
            padding: "16px 22px",
            letterSpacing: 1,
          }}
        >
          18 of 20, 90 percent.
        </div>
      </div>
    ),
    { ...size },
  );
}
