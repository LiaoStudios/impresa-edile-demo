// Ottimizza le foto in _sorgenti-foto/full/*.jpg → public/images/<nome>.webp (1600px) + <nome>-sm.webp (800px).
// Quando arrivano le foto vere dell'impresa: mettile in _sorgenti-foto/full con lo stesso nome e rilancia `npm run images`.
import sharp from 'sharp'
import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'

const SRC = path.resolve('_sorgenti-foto/full')
const OUT = path.resolve('public/images')
await mkdir(OUT, { recursive: true })

const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
const sizes = {}
for (const f of files) {
  const name = f.replace(/\.[^.]+$/, '')
  const img = sharp(path.join(SRC, f)).rotate()
  const big = await img.clone().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(OUT, `${name}.webp`))
  await img.clone().resize({ width: 800, withoutEnlargement: true }).webp({ quality: 74 }).toFile(path.join(OUT, `${name}-sm.webp`))
  sizes[name] = [big.width, big.height]
  console.log('✓', name, `${big.width}×${big.height}`, `${Math.round(big.size / 1024)}KB`)
}
// Immagine Open Graph 1200×630
await sharp(path.join(SRC, 'hero-villa.jpg')).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 80 }).toFile(path.resolve('public/og-image.jpg'))
console.log('\nDimensioni (per src/data/images.ts):\n' + JSON.stringify(sizes))
