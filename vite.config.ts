import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { bridge } from './server/codex'
import { playgroundFiles } from './server/playground'

const host = '127.0.0.1'
export default defineConfig(({ mode }) => ({
  base: mode === 'playground' ? './' : '/',
  plugins: [
    react(),
    mode === 'playground'
      ? playgroundFiles()
      : {
          name: 'local-codex',
          configureServer(server) {
            server.middlewares.use(bridge())
          },
          configurePreviewServer(server) {
            server.middlewares.use(bridge())
          },
        },
  ],
  server: { host, strictPort: true, cors: false },
  preview: { host, strictPort: true, cors: false },
  worker: { format: 'es' },
  build: {
    outDir: mode === 'playground' ? 'site' : 'dist',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.endsWith('/three/build/three.core.js')) return 'three-core'
          if (id.includes('/three/build/')) return 'three-renderer'
        },
      },
    },
  },
}))
