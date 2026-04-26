import { ImageResponse } from "next/og";

// Route segment config
export const runtime = "edge";

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #00f5ff, #b44dff)",
          borderRadius: "8px",
          color: "black",
          fontSize: "18px",
          fontWeight: 900,
          fontFamily: "monospace",
        }}
      >
        MJ
      </div>
    ),
    { ...size }
  );
}
