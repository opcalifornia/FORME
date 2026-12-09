export const site = {
  name: "FORME",
  tagline: "Athletic Apparel",
  slogan: "Move better. Live more.",
  description: "FORME Athletic Apparel. Performance training wear in black, built to move better and live more.",
  url: process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
};
