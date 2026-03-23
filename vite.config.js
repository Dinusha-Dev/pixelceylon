import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import compression from 'vite-plugin-compression';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Generate .gz and .br pre-compressed files — serve these with your CDN/server
    // for automatic gzip/brotli delivery (Netlify, Vercel, Cloudflare handle this natively)
    compression({ algorithm: 'gzip',   ext: '.gz'  }),
    compression({ algorithm: 'brotliCompress', ext: '.br' }),
  ],
  build: {
    rollupOptions: {
      output: {
        // Separate vendor chunks so browser caches them independently from app code.
        // Leaflet (~142 KB) and React vendor are the largest — splitting prevents a full
        // re-download of these libraries on every app deployment.
        manualChunks: {
          'leaflet':      ['leaflet'],
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'emailjs':      ['@emailjs/browser'],
        },
      },
    },
  },
});
