import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Vellora", short_name: "Vellora", description: "AI-powered digital invitation creator", start_url: "/dashboard", display: "standalone", background_color: "#FFF9F0", theme_color: "#111018", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}
