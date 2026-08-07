import fs from 'node:fs'
import { minify_sync } from 'terser'

let FingerprintJS = fs.readFileSync('node_modules/@fingerprintjs/fingerprintjs/dist/fp.min.js').toString()
    .replace('*/\n\n', '*/\n')

let src = fs.readFileSync('main.js').toString()
    .replace(/import \w+ from ["']@fingerprintjs\/fingerprintjs["'];?/, '')
    .replace(/export default .+/, '')

let result = minify_sync(src, {
    format: {
        wrap_iife: false,
    },
})

let dst = FingerprintJS + '\n' + result.code

fs.writeFileSync('browser.min.js', dst)
