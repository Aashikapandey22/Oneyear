import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/**
 * Exposes the exact files currently present inside `public/images` and `public/videos`
 * via `virtual:asset-manifest`, preventing 404 console errors for reserved / pending slots
 * while immediately activating any dropped-in files.
 */
function assetManifestPlugin() {
  const virtualModuleId = 'virtual:asset-manifest'
  const resolvedVirtualModuleId = '\0' + virtualModuleId

  const readDirFiles = (dirPath) => {
    try {
      if (!fs.existsSync(dirPath)) return []
      return fs
        .readdirSync(dirPath)
        .filter((f) => !f.startsWith('.'))
        .sort()
    } catch {
      return []
    }
  }

  return {
    name: 'our-first-year-asset-manifest',
    resolveId(id) {
      if (id === virtualModuleId) return resolvedVirtualModuleId
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        const images = readDirFiles(path.join(__dirname, 'public', 'images'))
        const videos = readDirFiles(path.join(__dirname, 'public', 'videos'))
        const audio = readDirFiles(path.join(__dirname, 'public', 'audio'))
        return `
          export const availableImages = new Set(${JSON.stringify(images)});
          export const availableVideos = new Set(${JSON.stringify(videos)});
          export const availableAudio = new Set(${JSON.stringify(audio)});
        `
      }
    },
    configureServer(server) {
      const publicDir = path.join(__dirname, 'public')
      server.watcher.add(publicDir)
      const invalidate = (file) => {
        if (file.startsWith(publicDir)) {
          const mod = server.moduleGraph.getModuleById(resolvedVirtualModuleId)
          if (mod) {
            server.moduleGraph.invalidateModule(mod)
            server.ws.send({ type: 'full-reload' })
          }
        }
      }
      server.watcher.on('add', invalidate)
      server.watcher.on('unlink', invalidate)
    },
  }
}

export default defineConfig({
  base: '/',
  plugins: [react(), assetManifestPlugin()],
  build: {
    chunkSizeWarningLimit: 700,
  },
  server: {
    port: 5173,
    host: true,
  },
})
