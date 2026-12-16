import { ImageResponse } from "next/og";
import { logoDataUri } from "@/lib/logo-svg";

export const dynamic = "force-static";

/** 512×512 raster logo for Organization JSON-LD and the web manifest (Google needs a raster logo). */
export function GET() {
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element
    <div style={{ width: "100%", height: "100%", display: "flex" }}><img src={logoDataUri} width={512} height={512} alt="" /></div>,
    { width: 512, height: 512 }
  );
}
