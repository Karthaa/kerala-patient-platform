import { ImageResponse } from "next/og";

export const alt = "CareShore: your shore of care in Kerala";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b3a3a", color: "white", padding: "64px 72px 170px", position: "relative" }}>
        <div style={{ position: "absolute", right: -120, top: 40, width: 520, height: 520, borderRadius: 9999, background: "#e8a33d", opacity: 0.9, display: "flex" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, background: "#0e6b66", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 44, fontWeight: 700 }}>
          <span style={{ display: "flex" }}>Care</span><span style={{ display: "flex", color: "#e8a33d", marginLeft: -20 }}>Shore</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 760, position: "relative" }}>
          <div style={{ fontSize: 72, lineHeight: 1.05, fontWeight: 700, display: "flex" }}>Treatment in Kerala, without the worry.</div>
          <div style={{ fontSize: 28, color: "#e3efea", display: "flex" }}>Pickup, stay, meals, a bystander and translation. One coordinator.</div>
        </div>
      </div>
    ),
    size,
  );
}
