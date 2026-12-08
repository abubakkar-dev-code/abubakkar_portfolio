import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'API_PROXY_TARGET');
  return {
    plugins: [react()],
    base: './',
    build: {
      rollupOptions: {
        input: {
          portfolio: fileURLToPath(new URL('./index.html', import.meta.url)),
          contact: fileURLToPath(new URL('./contact/index.html', import.meta.url)),
          form: fileURLToPath(new URL('./form/index.html', import.meta.url)),
        },
      },
    },
    server: {
      proxy: {
        '/api': env.API_PROXY_TARGET || 'http://127.0.0.1:5000',
      },
    },
  };
});
