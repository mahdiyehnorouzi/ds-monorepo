import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: [
      "@mahdiyehnorouzi/ds-lit",
      "@mahdiyehnorouzi/ds-stencil",
      "@mahdiyehnorouzi/ds-stencil/loader",
    ],
  },
});