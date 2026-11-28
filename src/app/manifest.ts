import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hendro Susanto | Application Developer & Software Engineer",
    short_name: "Hendro Susanto",
    description:
      "Personal portfolio of Hendro Susanto, an experienced Application Developer specializing in Banking Technology, Enterprise Systems, Backend Development, and Digital Platforms.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/icon-circle.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
