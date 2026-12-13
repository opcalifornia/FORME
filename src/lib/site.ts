export const site = {
  name: "FORME",
  tagline: "Athletic Apparel",
  slogan: "Move better. Live more.",
  description: "FORME Athletic Apparel. Performance training wear in black, built to move better and live more.",
  /** Social profile URLs: footer icons appear only for the ones filled in. */
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || "",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "",
    pinterest: process.env.NEXT_PUBLIC_PINTEREST_URL || "",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
};
