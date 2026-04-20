import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react({
      // Pin babel root to project directory to prevent traversal EPERM issues
      babel: {
        configFile: false,
        root: path.resolve(__dirname, "."),
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Suppress legacy API deprecation warning
        silenceDeprecations: ["legacy-js-api", "import"],
      },
    },
  },
  build: {
    outDir: "www",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
      },
    },
  },
  server: {
    port: 3000,
    host: true,
  },
  // Prevent Vite from scanning outside project root
  root: path.resolve(__dirname, "."),
});
