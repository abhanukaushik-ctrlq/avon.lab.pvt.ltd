import type { MetadataRoute } from "next";
import { BASE_PATH } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Avon Food Lab — Testing you can build on.",
    short_name: "Avon Food Lab",
    description:
      "NABL-accredited lab in Delhi for food, water, nutraceutical, AYUSH & cosmetic testing.",
    start_url: `${BASE_PATH}/`,
    display: "standalone",
    background_color: "#f4f2ea",
    theme_color: "#0f3d33",
    icons: [
      {
        src: `${BASE_PATH}/logo.png`,
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
