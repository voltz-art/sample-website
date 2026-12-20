import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Enables React Fast Refresh (via Oxc in Vite 8) and the Tailwind CSS v4 compiler plugin
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
