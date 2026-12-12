import { ImageResponse } from "next/og";

export const alt = "Vipul Chems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0E2F2A",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 600 }}>Vipul Chems</div>
        <div style={{ fontSize: 36, color: "#C6E96A", marginTop: 16 }}>
          Pharma, food and laboratory raw materials. Chennai.
        </div>
      </div>
    ),
    size,
  );
}
