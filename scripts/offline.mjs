// Build the same React entry as one file that also works from a file:// URL.
import { build } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'

const directory = 'dist'
const html = readFileSync(join(directory, 'index.html'), 'utf8')
const cssPath = html.match(/href="([^"]+\.css)"/)[1]
const css = readFileSync(join(directory, cssPath), 'utf8').replace(/url\(([^)]+)\)/g, (match, raw) => {
  const name = basename(raw.replace(/["']/g, ''))
  if (!/\.(woff2?|ttf)$/.test(name)) return match
  return `url(data:font/${name.split('.').pop()};base64,${readFileSync(join(directory, 'assets', name)).toString('base64')})`
})
const result = await build({
  entryPoints: ['src/main.tsx'], bundle: true, format: 'iife', jsx: 'automatic',
  loader: { '.css': 'empty' }, minify: true, write: false,
  define: { 'process.env.NODE_ENV': '"production"' },
})
const script = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
writeFileSync(join(directory, 'index.html'), html
  .replace(/<script type="module"[^>]*><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]+>/, () => `<style>${css}</style>`)
  .replace('</body>', () => `<script>${script}</script></body>`))
