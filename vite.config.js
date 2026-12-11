import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// BASE_PATH is only set for the GitHub Pages preview (e.g. /T-J-Cleaning/). Cloudflare builds use '/'.
export default defineConfig({ base: process.env.BASE_PATH || '/', plugins: [react()] });
