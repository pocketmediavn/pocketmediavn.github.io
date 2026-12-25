import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT_DIR = fileURLToPath(new URL('..', import.meta.url))
const RAW_ASSETS_DIR = path.join(ROOT_DIR, 'raw-assets')
const OUTPUT_MEDIA_DIR = path.join(ROOT_DIR, 'src', 'assets', 'media')
const SUPPORTED_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp'])

function walkImages(dir) {
  const results = []
  if (!fs.existsSync(dir)) {
    return results
  }

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkImages(fullPath))
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase()
      if (SUPPORTED_EXTS.has(ext)) {
        results.push(fullPath)
      }
    }
  }

  return results
}

function formatKb(bytes) {
  return (bytes / 1024).toFixed(1)
}

async function main() {
  if (!fs.existsSync(RAW_ASSETS_DIR)) {
    console.log('[optimize:images] raw-assets/ does not exist. Nothing to optimize.')
    process.exit(0)
  }

  const files = walkImages(RAW_ASSETS_DIR)
  if (files.length === 0) {
    console.log('[optimize:images] raw-assets/ has no JPG/PNG/WebP images. Nothing to optimize.')
    process.exit(0)
  }

  let totalInputBytes = 0
  let totalOutputBytes = 0

  for (const inputPath of files) {
    const relPath = path.relative(RAW_ASSETS_DIR, inputPath)
    const parsed = path.parse(relPath)
    const outputRelPath = path.join(parsed.dir, `${parsed.name}.avif`)
    const outputPath = path.join(OUTPUT_MEDIA_DIR, outputRelPath)

    fs.mkdirSync(path.dirname(outputPath), { recursive: true })

    const inputStat = fs.statSync(inputPath)
    await sharp(inputPath)
      .rotate()
      .avif({ quality: 80, effort: 6 })
      .toFile(outputPath)

    const outputStat = fs.statSync(outputPath)
    totalInputBytes += inputStat.size
    totalOutputBytes += outputStat.size

    const savedBytes = inputStat.size - outputStat.size
    const savedPct = inputStat.size > 0 ? ((savedBytes / inputStat.size) * 100).toFixed(1) : '0.0'
    const normalizedRelIn = relPath.split(path.sep).join('/')
    const normalizedRelOut = outputRelPath.split(path.sep).join('/')

    console.log(
      `[optimize:images] ${normalizedRelIn} -> src/assets/media/${normalizedRelOut} ` +
      `(${formatKb(inputStat.size)} KB -> ${formatKb(outputStat.size)} KB, ` +
      `saved ${formatKb(savedBytes)} KB / ${savedPct}%)`
    )
  }

  const totalSaved = totalInputBytes - totalOutputBytes
  console.log(
    `[optimize:images] Completed ${files.length} image(s): ` +
    `${formatKb(totalInputBytes)} KB -> ${formatKb(totalOutputBytes)} KB ` +
    `(total saved ${formatKb(totalSaved)} KB).`
  )
}

main().catch((error) => {
  console.error('[optimize:images] Failed:', error)
  process.exit(1)
})
