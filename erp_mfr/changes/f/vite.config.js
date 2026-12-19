import { defineConfig, loadEnv } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(({ mode }) => {
    // Load environment variables from .env files
    const env = loadEnv(mode, process.cwd(), '');

    // Determine Base URL for built assets:
    // 1. Explicit VITE_BASE_URL (if set)
    // 2. FRONTEND_URL + '/build/' (if FRONTEND_URL is set)
    // 3. Fallback default: '/hisoft_erp/frontend/public/build/'
    const frontendUrl = env.FRONTEND_URL || env.VITE_FRONTEND_URL || '';
    const defaultBase = frontendUrl ? `${frontendUrl.replace(/\/+$/, '')}/build/` : '/hisoft_erp/frontend/public/build/';
    const base = env.VITE_BASE_URL || defaultBase;

    return {
        base: mode === 'production' ? base : '/',
        plugins: [
            laravel({
                input: 'src/app.jsx',
                publicDirectory: 'public',
                hotFile: '../backend/public/hot',
                refresh: true,
            }),
            react(),
        ],
        resolve: {
            alias: {
                '@': path.resolve(__dirname, './src'),
            },
        },
    };
});
