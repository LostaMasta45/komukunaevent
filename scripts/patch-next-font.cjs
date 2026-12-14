const fs = require('node:fs');
const path = require('node:path');

const loaderPath = path.join(
  process.cwd(),
  'node_modules/next/dist/compiled/@next/font/dist/google/loader.js'
);

if (fs.existsSync(loaderPath)) {
  const src = fs.readFileSync(loaderPath, 'utf8');
  const needle = '/\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl)[1]';
  const replacement = '(/\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl)?.[1] || "woff2")';
  if (src.includes(needle)) {
    fs.writeFileSync(loaderPath, src.replace(needle, replacement));
    console.log('[patch-next-font] Patched next/font Google loader for extensionless font URLs.');
  } else {
    console.log('[patch-next-font] Loader already patched or signature changed.');
  }
}
