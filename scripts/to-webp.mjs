// Convert PNG/JPG exports to WebP.
// Usage: node scripts/to-webp.mjs <input-dir> <output-dir> [maxWidth=2000]
//    or: node scripts/to-webp.mjs <input.png> <output.webp> [maxWidth=2000]
// Every .png/.jpg in <input-dir> becomes <output-dir>/<name>.webp. Prints name, size and 1x dimensions.
import { mkdirSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, parse } from 'node:path'
import sharp from 'sharp'

const [inPath, outPath, maxArg] = process.argv.slice(2)
if (!inPath || !outPath) {
  console.error('Usage: node scripts/to-webp.mjs <input-dir|input-file> <output-dir|output.webp> [maxWidth]')
  process.exit(1)
}
const maxWidth = Number(maxArg ?? 2000)

async function convert(input, output) {
  const info = await sharp(input)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 90, smartSubsample: true, effort: 6 })
    .toFile(output)
  console.log(`${output}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`)
}

if (statSync(inPath).isFile()) {
  mkdirSync(dirname(outPath), { recursive: true })
  await convert(inPath, outPath)
} else {
  mkdirSync(outPath, { recursive: true })
  for (const file of readdirSync(inPath)) {
    if (!/\.(png|jpe?g)$/i.test(file)) continue
    await convert(join(inPath, file), join(outPath, `${parse(file).name}.webp`))
  }
}
