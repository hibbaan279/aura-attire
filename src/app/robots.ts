import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/hibbaandagga2102", // Explicitly protect and exclude the private administrator route
        "/admin",
        "/hibbaandagga",
        "/api/",
        "/account/",
      ],
    },
    sitemap: "https://auraattire.com/sitemap.xml",
  };
}
