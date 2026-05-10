import sharp from 'sharp'
import { mkdirSync } from 'fs'

mkdirSync('public/icons', { recursive: true })

await sharp('src/assets/icons/icon-home.png')
  .resize(192, 192)
  .toFile('public/icons/pwa-192.png')

await sharp('src/assets/icons/icon-home.png')
  .resize(512, 512)
  .toFile('public/icons/pwa-512.png')

console.log('PWA icons generated: public/icons/pwa-192.png, pwa-512.png')
