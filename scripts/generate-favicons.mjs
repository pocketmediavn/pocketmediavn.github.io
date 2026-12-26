import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT_DIR = fileURLToPath(new URL('..', import.meta.url))
const PUBLIC_DIR = path.join(ROOT_DIR, 'public')
const SOURCE_LOGO = path.join(PUBLIC_DIR, 'logo.avif')

function createRoundedTileSvg(size, radius, strokeWidth = 1) {
  const halfStroke = strokeWidth / 2
  const rectSize = size - strokeWidth
  return Buffer.from(
    `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">` +
      `<rect x="${halfStroke}" y="${halfStroke}" width="${rectSize}" height="${rectSize}" rx="${radius}" ` +
      `fill="#050505" stroke="rgba(255,255,255,0.12)" stroke-width="${strokeWidth}"/>` +
      `</svg>`
  )
}

async function generateRoundedFavicon({ logoBuffer, size, radius, paddingRatio, strokeWidth, outputPath }) {
  const innerSize = Math.round(size * (1 - paddingRatio * 2))
  const resizedLogo = await sharp(logoBuffer)
    .resize({
      width: innerSize,
      height: innerSize,
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
      kernel: sharp.kernel.lanczos3,
    })
    .png()
    .toBuffer()

  const backgroundTile = createRoundedTileSvg(size, radius, strokeWidth)

  await sharp(backgroundTile)
    .composite([{ input: resizedLogo, gravity: 'center' }])
    .png({ compressionLevel: 9, palette: false })
    .toFile(outputPath)
}

async function generateAppleTouchIcon({ logoBuffer, size, paddingRatio, outputPath }) {
  const innerSize = Math.round(size * (1 - paddingRatio * 2))
  const resizedLogo = await sharp(logoBuffer)
    .resize({
      width: innerSize,
      height: innerSize,
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
      kernel: sharp.kernel.lanczos3,
    })
    .png()
    .toBuffer()

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: '#050505',
    },
  })
    .composite([{ input: resizedLogo, gravity: 'center' }])
    .flatten({ background: '#050505' })
    .png({ compressionLevel: 9 })
    .toFile(outputPath)
}

async function main() {
  if (!fs.existsSync(SOURCE_LOGO)) {
    throw new Error(`Source logo not found: ${SOURCE_LOGO}`)
  }

  const trimmedLogo = await sharp(SOURCE_LOGO)
    .ensureAlpha()
    .trim({ threshold: 2 })
    .png()
    .toBuffer()

  const targets = [
    {
      name: 'favicon-32x32.png',
      run: () =>
        generateRoundedFavicon({
          logoBuffer: trimmedLogo,
          size: 32,
          radius: 7,
          paddingRatio: 0.12,
          strokeWidth: 1,
          outputPath: path.join(PUBLIC_DIR, 'favicon-32x32.png'),
        }),
    },
    {
      name: 'favicon-192x192.png',
      run: () =>
        generateRoundedFavicon({
          logoBuffer: trimmedLogo,
          size: 192,
          radius: 42,
          paddingRatio: 0.12,
          strokeWidth: 2,
          outputPath: path.join(PUBLIC_DIR, 'favicon-192x192.png'),
        }),
    },
    {
      name: 'apple-touch-icon.png',
      run: () =>
        generateAppleTouchIcon({
          logoBuffer: trimmedLogo,
          size: 180,
          paddingRatio: 0.14,
          outputPath: path.join(PUBLIC_DIR, 'apple-touch-icon.png'),
        }),
    },
  ]

  for (const target of targets) {
    await target.run()
    const filePath = path.join(PUBLIC_DIR, target.name)
    const meta = await sharp(filePath).metadata()
    const stats = fs.statSync(filePath)
    console.log(
      `[generate:favicons] public/${target.name} (${meta.width}x${meta.height}, ${meta.format}, ${stats.size} bytes)`
    )
  }
}

main().catch((error) => {
  console.error('[generate:favicons] Failed:', error)
  process.exit(1)
})
