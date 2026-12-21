import viteReact from "@vitejs/plugin-react";
import { outgrid } from "outgrid/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    viteReact(),
    outgrid({
      breakpoint: {
        480: "480px",
        640: "640px",
        768: "768px",
        1080: "1080px",
      },
      frame: {
        maxWidth: "90rem",
        padding: "1.5rem",
      },
      column: 12,
      gutter: {
        x: "clamp(0.5rem, 2.2vw, 2rem)",
        y: "clamp(0.5rem, 2.2vw, 2rem)",
      },
      source: ["**/*.{ts,tsx}"],
      output: {
        css: "css/outgrid.css",
        type: "gen/outgrid.d.ts",
        config: {
          path: "config/outgrid.config.ts",
          name: "OUTGRID",
        },
      },
    }),
  ],
});
