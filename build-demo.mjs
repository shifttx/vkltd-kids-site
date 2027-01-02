// Standalone copy for offline presentations. No bundler or dependencies.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { extname } from 'node:path';

const read = file => readFileSync(file, 'utf8');
const types = { '.woff2':'font/woff2', '.webp':'image/webp', '.svg':'image/svg+xml' };
function inline(file) {
  return 'data:' + types[extname(file)] + ';base64,' + readFileSync(file).toString('base64');
}

const media = {};
for (const folder of ['assets','assets/brands','assets/candy']) {
  for (const name of readdirSync(folder).filter(name => name.endsWith('.webp'))) {
    const path = folder + '/' + name;
    media[path] = inline(path);
  }
}
const js = read('app.js').replace(/src="(assets\/[^"]+\.webp)"/g, (_, path) =>
  'src="${media[`' + path + '`]}"');
const html = read('index.html')
  .replace('<html lang="ru">', '<html lang="ru" data-demo>')
  .replace('<link rel="stylesheet" href="styles.css">', () => '<style>' + read('styles.css') + '</style>')
  .replace(/assets\/[\w/-]+\.(?:svg|woff2|webp)/g, path => media[path] || inline(path))
  .replace('  <script src="app.js" defer></script>', '')
  .replace('</body>', () => '<script>const media=' + JSON.stringify(media) + ';\n' + js + '</script>\n</body>');

mkdirSync('dist', { recursive:true });
writeFileSync('dist/VK.html', html);
writeFileSync('dist/VK-animated.html', html);
