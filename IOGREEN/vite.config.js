import path from 'path';
import { fileURLToPath } from 'url';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
    plugins: [
        react(),
        tailwindcss()
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src')
        }
    },
    server: {
        port: 5173,
        allowedHosts: true,
        host: true,
        proxy: {
            '/iofarms': {
                target: 'http://127.0.0.1:5175',
                changeOrigin: true,
                ws: true
            }
        }
    },
    preview: {
        allowedHosts: true,
        host: true
    },
    build: {
        chunkSizeWarningLimit: 1200,
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules/chart.js')) {
                        return 'vendor-charts';
                    }
                    if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router-dom')) {
                        return 'vendor-react';
                    }
                    if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) {
                        return 'vendor-motion';
                    }
                }
            }
        }
    }
});
