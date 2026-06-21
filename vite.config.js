import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Avoid Vite's Windows real-path helper, which can fail with `spawn EPERM`
    // in restricted terminals and some antivirus-controlled folders.
    preserveSymlinks: true,
  },
  server: {
    host: "127.0.0.1",
  },
});
