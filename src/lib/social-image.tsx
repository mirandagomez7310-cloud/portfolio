import { ImageResponse } from "next/og";

export const socialSize = { width: 1200, height: 630 };

export function socialImage(title: string, tagline: string, color: string) {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", background: "#101522", color: "#f5f2e8", padding: 76 }}>
      <div style={{ fontSize: 78, fontWeight: 700 }}>{title}</div>
      <div style={{ fontSize: 40, marginTop: 22 }}>{tagline}</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: color, borderRadius: 12, height: 12, marginTop: 76 }}>
        {[1, 2, 3, 4].map((station) => <div key={station} style={{ width: 28, height: 28, border: "6px solid " + color, borderRadius: 14, background: "#101522" }} />)}
      </div>
    </div>,
    socialSize,
  );
}
