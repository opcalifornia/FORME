import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "FORME Athletic Apparel. Move better. Live more.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** OG card built from the real logo raster (public/brand/forme-logo.png) when present. */
export default async function OG() {
  const file = path.join(process.cwd(), "public", "brand", "forme-logo.png");
  const logo = fs.existsSync(file) ? `data:image/png;base64,${fs.readFileSync(file).toString("base64")}` : null;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(70% 60% at 50% 40%, #1d1d1f 0%, #050505 75%)",
          color: "#eef0f3",
        }}
      >
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logo} alt="" height={300} style={{ objectFit: "contain" }} />
        ) : (
          <div style={{ fontSize: 120, letterSpacing: 40, fontWeight: 700 }}>FORME</div>
        )}
        <div style={{ marginTop: 40, fontSize: 24, letterSpacing: 10, color: "#8a8c90" }}>MOVE BETTER. LIVE MORE.</div>
      </div>
    ),
    size,
  );
}
