import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) =>{
  process.env = { ...process.env, ...loadEnv(mode, process.cwd()) }

  return {
    plugins: [react(), tailwindcss()],
    base: process.env.VITE_BASE_NAME,
    server: {
      port: Number(process.env.VITE_DEV_SERVER_PORT) || 5174,
      open: true,
      allowedHosts: ['deidre-fibroplastic-causatively.ngrok-free.dev'],
    },
    optimizeDeps: {
      include: ['@emotion/react', '@emotion/styled'],
    },
    resolve: {
      alias: {
        '@emotion/core': '@emotion/react',
      },
    }
  }
})
