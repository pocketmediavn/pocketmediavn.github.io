import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT_DIR = fileURLToPath(new URL('..', import.meta.url))
const VIDEOS_DIR = path.join(ROOT_DIR, 'public', 'videos')
const VIDEO_EXTS = new Set(['.mp4', '.mov', '.webm', '.m4v'])
const MAX_BYTES = 15 * 1024 * 1024 // 15MB
const isStrict = process.argv.includes('--strict')

function walkVideos(dir) {
  const results = []
  if (!fs.existsSync(dir)) {
    return results
  }

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkVideos(fullPath))
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase()
      if (VIDEO_EXTS.has(ext)) {
        results.push(fullPath)
      }
    }
  }

  return results
}

function main() {
  if (!fs.existsSync(VIDEOS_DIR)) {
    console.log('[check:videos] public/videos/ not found. 0 video(s) checked.')
    process.exit(0)
  }

  const videoFiles = walkVideos(VIDEOS_DIR).sort()
  if (videoFiles.length === 0) {
    console.log('[check:videos] No video files found in public/videos/.')
    process.exit(0)
  }

  let oversizedCount = 0

  for (const filePath of videoFiles) {
    const stat = fs.statSync(filePath)
    const sizeMb = (stat.size / (1024 * 1024)).toFixed(2)
    const relPath = path.relative(VIDEOS_DIR, filePath).split(path.sep).join('/')

    if (stat.size > MAX_BYTES) {
      oversizedCount += 1
      console.warn(
        `[WARN] Video vượt quá 15MB (${sizeMb} MB): public/videos/${relPath} — ` +
        `Vui lòng nén lại chuẩn H.264 <= 15MB trước khi đẩy lên GitHub Pages.`
      )
    } else {
      console.log(`[check:videos] OK (${sizeMb} MB): public/videos/${relPath}`)
    }
  }

  if (oversizedCount > 0 && isStrict) {
    console.error(`[check:videos] Strict mode enabled: ${oversizedCount} video(s) exceeded 15MB.`)
    process.exit(1)
  }
}

main()
