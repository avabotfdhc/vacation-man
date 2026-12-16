import { ImageResponse } from "next/og";
import { logoDataUri } from "@/lib/logo-svg";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#0c1d15" }}><img src={logoDataUri} width={180} height={180} alt="" /></div>,
    size
  );
}
