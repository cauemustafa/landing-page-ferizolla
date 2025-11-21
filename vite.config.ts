import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Optimize chunk sizes
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          ui: ['@radix-ui/react-slot', 'class-variance-authority', 'clsx', 'tailwind-merge'],
        },
      },
    },
    // Ensure assets have content hashes for cache busting
    assetsInlineLimit: 4096,
    // Optimize CSS code splitting
    cssCodeSplit: true,
    // Enable minification with esbuild (faster than terser)
    minify: 'esbuild',
  },
  esbuild: {
    // Drop console and debugger statements in production
    drop: mode === 'production' ? ['console', 'debugger'] : [],
  },
}));
