import { ImageResponse } from "next/og";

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
          background: "linear-gradient(135deg, #FF3366, #FF9933)",
          borderRadius: "8px",
          color: "white",
          fontSize: "22px",
          fontWeight: "900",
          fontFamily: "Inter, sans-serif",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        }}
      >
        C
      </div>
    ),
    { ...size }
  );
}
