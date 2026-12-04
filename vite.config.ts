import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// This repository is published as a GitHub Pages project site.
export default defineConfig({
  base: '/technonex-dv/',
  plugins: [react()],
});
