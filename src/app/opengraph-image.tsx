import { ImageResponse } from "next/og";
import { BrandMark } from "@/lib/brand-mark";

export const alt = "Iqbal Darmawan — IT Application Management & Partnership at Bank Jatim";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0a0a0f",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(203,96,64,0.55), transparent 45%), radial-gradient(circle at 10% 95%, rgba(37,113,128,0.55), transparent 45%)",
          color: "#f5efe9",
          fontFamily: "sans-serif",
        }}
      >
        <BrandMark size={120} />
        <div style={{ display: "flex", fontSize: 84, fontWeight: 800, marginTop: 48, letterSpacing: -2 }}>
          Iqbal Darmawan
        </div>
        <div style={{ display: "flex", fontSize: 38, marginTop: 16, color: "#FD8B51", fontWeight: 700 }}>
          IT Application Management & Partnership · Bank Jatim
        </div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 14, color: "#b8b3c4" }}>
          Fullstack & OutSystems Developer · Designer
        </div>
      </div>
    ),
    size
  );
}
