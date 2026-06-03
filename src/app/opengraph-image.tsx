import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} | Premium Stone Carpet & Marble Resin Systems`;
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
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0a0a0a 0%, #161310 100%)",
          padding: "72px",
          color: "#f6f6f6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "64px",
              height: "64px",
              borderRadius: "14px",
              background: "#c2a079",
              color: "#0a0a0a",
              fontSize: "34px",
              fontWeight: 800,
              letterSpacing: "-2px",
            }}
          >
            TF
          </div>
          <div style={{ display: "flex", fontSize: "30px", letterSpacing: "6px" }}>
            <span style={{ fontWeight: 500 }}>THINK&nbsp;</span>
            <span style={{ fontWeight: 800 }}>FORTE</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: "70px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-2px",
              maxWidth: "900px",
            }}
          >
            Seamless stone floors, poured in a single day.
          </div>
          <div
            style={{
              marginTop: "28px",
              fontSize: "30px",
              color: "#c2a079",
              fontWeight: 600,
            }}
          >
            One premium kit. Twelve designer finishes. Priced by the m².
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "40px",
            fontSize: "24px",
            color: "#a6a6a6",
          }}
        >
          <span>Free UK delivery over £250</span>
          <span>15-year warranty</span>
          <span>30-day returns</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
