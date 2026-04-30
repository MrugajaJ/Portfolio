import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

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
          background: "#040812",
          borderRadius: "6px",
          border: "1.5px solid #00f5ff",
          position: "relative",
        }}
      >
        {/* Corner accent top-left */}
        <div
          style={{
            position: "absolute",
            top: 2,
            left: 2,
            width: 5,
            height: 5,
            borderTop: "1.5px solid #00f5ff",
            borderLeft: "1.5px solid #00f5ff",
            display: "flex",
          }}
        />
        {/* Corner accent bottom-right */}
        <div
          style={{
            position: "absolute",
            bottom: 2,
            right: 2,
            width: 5,
            height: 5,
            borderBottom: "1.5px solid #b44dff",
            borderRight: "1.5px solid #b44dff",
            display: "flex",
          }}
        />
        {/* Initials */}
        <span
          style={{
            fontSize: 14,
            fontWeight: 900,
            fontFamily: "monospace",
            background: "linear-gradient(135deg, #00f5ff 0%, #b44dff 100%)",
            backgroundClip: "text",
            color: "transparent",
            letterSpacing: "-1px",
          }}
        >
          MJ
        </span>
      </div>
    ),
    { ...size }
  );
}
