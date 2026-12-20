import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({ base: '/AERO-command/', plugins: [react(), VitePWA({ registerType: 'autoUpdate', includeAssets: ['favicon.svg'], manifest: { name: 'AERO COMMAND', short_name: 'AERO CMD', description: 'AFCAT and Aeronautical Engineering preparation', theme_color: '#071426', background_color: '#071426', display: 'standalone', start_url: '/aero-command/', scope: '/aero-command/', icons: [{ src: '/pwa-192.png', sizes: '192x192', type: 'image/png' }, { src: '/pwa-512.png', sizes: '512x512', type: 'image/png' }] } })] });
