import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/v-lab-ai-hub/",
  server: { port: 5173, host: "0.0.0.0" }
});
