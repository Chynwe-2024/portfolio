// Convert PNG/JPG exports to WebP.
// Usage: node scripts/to-webp.mjs <input-dir> <output-dir> [maxWidth=2000]
// Every .png/.jpg in <input-dir> becomes <output-dir>/<name>.webp. Prints name, size and 1x dimensions.
import { mkdirSync, readdirSync } from 'node:fs'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const [inDir, outDir, maxArg] = process.argv.slice(2)
if (!inDir || !outDir) {
  console.error('Usage: node scripts/to-webp.mjs <input-dir> <output-dir> [maxWidth]')
  process.exit(1)
}
const maxWidth = Number(maxArg ?? 2000)
mkdirSync(outDir, { recursive: true })
for (const file of readdirSync(inDir)) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue
  const out = join(outDir, `${parse(file).name}.webp`)
  const info = await sharp(join(inDir, file))
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(out)
  console.log(`${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`)
}
