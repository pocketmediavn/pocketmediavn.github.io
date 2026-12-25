import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin, type ViteDevServer } from 'vite'

const VIDEO_EXTENSIONS = new Set(['.mp4', '.mov', '.webm', '.m4v'])
const VIRTUAL_VIDEOS_ID = 'virtual:available-videos'
const RESOLVED_VIRTUAL_VIDEOS_ID = `\0${VIRTUAL_VIDEOS_ID}`

function scanAvailableVideos(videosDir: string): string[] {
  if (!fs.existsSync(videosDir)) {
    return []
  }

  const results: string[] = []

  const walk = (currentDir: string) => {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true })
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name)
      if (entry.isDirectory()) {
        walk(fullPath)
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase()
        if (VIDEO_EXTENSIONS.has(ext)) {
          const relPath = path.relative(videosDir, fullPath).split(path.sep).join('/')
          results.push(`/videos/${relPath}`)
        }
      }
    }
  }

  walk(videosDir)
  results.sort()
  return results
}

function githubPagesSpa404Plugin(): Plugin {
  return {
    name: 'github-pages-spa-404',
    closeBundle() {
      const indexHtmlPath = fileURLToPath(new URL('./dist/index.html', import.meta.url))
      const notFoundHtmlPath = fileURLToPath(new URL('./dist/404.html', import.meta.url))
      if (fs.existsSync(indexHtmlPath)) {
        fs.copyFileSync(indexHtmlPath, notFoundHtmlPath)
      }
    },
  }
}

function availableVideosVirtualPlugin(): Plugin {
  const videosDir = fileURLToPath(new URL('./public/videos', import.meta.url))

  return {
    name: 'available-videos-virtual',
    resolveId(id) {
      if (id === VIRTUAL_VIDEOS_ID) {
        return RESOLVED_VIRTUAL_VIDEOS_ID
      }
      return null
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_VIDEOS_ID) {
        const videos = scanAvailableVideos(videosDir)
        return `export const availableVideos = ${JSON.stringify(videos)};\n`
      }
      return null
    },
    configureServer(server: ViteDevServer) {
      if (fs.existsSync(videosDir)) {
        server.watcher.add(videosDir)
      }
      const handleVideoChange = (changedPath: string) => {
        const normalizedChanged = path.resolve(changedPath)
        const normalizedVideosDir = path.resolve(videosDir)
        if (normalizedChanged.startsWith(normalizedVideosDir)) {
          const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_VIDEOS_ID)
          if (mod) {
            server.moduleGraph.invalidateModule(mod)
            server.ws.send({ type: 'full-reload', path: '*' })
          }
        }
      }
      server.watcher.on('add', handleVideoChange)
      server.watcher.on('unlink', handleVideoChange)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
    availableVideosVirtualPlugin(),
    githubPagesSpa404Plugin(),
  ],
})
