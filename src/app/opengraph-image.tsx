import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Puneeth Rama Pavan | AI & Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(to right, #050505, #111111)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          padding: "40px",
          color: "white",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid rgba(255,255,255,0.1)",
            padding: "80px",
            borderRadius: "40px",
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <h1
            style={{
              fontSize: "80px",
              fontWeight: 800,
              letterSpacing: "-0.05em",
              marginBottom: "20px",
              color: "white",
              textAlign: "center",
            }}
          >
            Katta Puneeth Rama Pavan
          </h1>
          <h2
            style={{
              fontSize: "40px",
              fontWeight: 600,
              color: "#a1a1aa",
              textAlign: "center",
              letterSpacing: "-0.02em",
            }}
          >
            AI • Computer Vision • Full Stack Developer
          </h2>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
