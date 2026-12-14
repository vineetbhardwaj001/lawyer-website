import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const port = Number(process.env.PORT) || 8765;
const renderAllowedHosts = ['lawyer-website-7uw4.onrender.com', '.onrender.com'];

export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    host: true,
    port,
    allowedHosts: renderAllowedHosts
  },
  preview: {
    host: true,
    port,
    allowedHosts: renderAllowedHosts
  }
});
