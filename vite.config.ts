import { defineConfig } from 'vite';
import path from 'path';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';

export default defineConfig({
    plugins: [
        react(),
        babel({ presets: [reactCompilerPreset()] })
    ],
    resolve: {
    alias: {
        '@components': path.resolve(__dirname, './src/components'),
        '@features': path.resolve(__dirname, './src/features'),
        '@shared': path.resolve(__dirname, './src/shared'),
    },
  },
    server: {
        proxy: {
            '/dummy-api': {
                target: 'https://dummyjson.com',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/dummy-api/, ''),
            },
        },
    },
})