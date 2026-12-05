import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "DARK ATLAS — атлас неизвестного",
    short_name: "DARK ATLAS",
    description:
      "Интерактивная исследовательская платформа: атлас, расследования, архив и граф связей.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0c10",
    theme_color: "#0a0c10",
    orientation: "any",
    lang: "ru",
    icons: [
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
