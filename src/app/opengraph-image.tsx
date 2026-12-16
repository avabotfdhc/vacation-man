import { ImageResponse } from "next/og";
import { logoDataUri } from "@/lib/logo-svg";

export const alt = "Vacation Man LLC: Vacation Rentals, Northern Michigan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 60, padding: "0 80px", background: "#0c1d15", color: "#f7f4ee" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoDataUri} width={420} height={420} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 24, letterSpacing: 4, color: "#e8b35c", textTransform: "uppercase" }}>Vacation Man LLC</div>
          <div style={{ fontSize: 66, lineHeight: 1.05, marginTop: 16, display: "flex", flexDirection: "column" }}>
            <span>Vacation Rentals,</span>
            <span>Northern Michigan</span>
          </div>
          <div style={{ fontSize: 28, marginTop: 24, color: "#dcebf1" }}>Cabins on the Green · Lake, MI · Opening 2027</div>
        </div>
      </div>
    ),
    size
  );
}
