import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Vacation Man LLC: Vacation Rentals, Northern Michigan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const badge = await readFile(join(process.cwd(), "public/brand/logo-badge.png"));
  const badgeDataUri = `data:image/png;base64,${badge.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 60,
          padding: "0 80px",
          background: "#06201f",
          color: "#f7f4ec",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={badgeDataUri} width={420} height={420} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 24, letterSpacing: 4, color: "#e79b11", textTransform: "uppercase" }}>Vacation Man LLC</div>
          <div style={{ fontSize: 66, lineHeight: 1.05, marginTop: 16, display: "flex", flexDirection: "column" }}>
            <span>Vacation Rentals,</span>
            <span>Northern Michigan</span>
          </div>
          <div style={{ fontSize: 28, marginTop: 24, color: "#8bd3c7" }}>Cabins on the Green · Lake, MI · Opening 2027</div>
        </div>
      </div>
    ),
    size,
  );
}
