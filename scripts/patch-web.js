#!/usr/bin/env node
/**
 * Turn an `expo export --platform web` output folder into a GitHub Pages site.
 *
 *   npx expo export --platform web --output-dir dist
 *   node scripts/patch-web.js dist
 *
 * - sets the page title, description and social preview tags
 * - copies docs/og.png next to the build
 * - copies index.html to 404.html so unknown paths still boot the app
 * - copies index.html into a folder per route so /sales and friends return 200
 * - adds .nojekyll so Jekyll does not drop the _expo folder
 */
const fs = require('fs');
const path = require('path');

const dist = process.argv[2] || 'dist';
const SITE = 'https://mahmoudelhawagry7.github.io/farms-app/';
const TITLE = 'Farms | Poultry farm management app';
const DESCRIPTION =
  'Arabic-first poultry farm management app built with React Native, Expo and expo-router: cycles, weights, expenses, sales, invoices, sensor readings and reminders.';

const indexPath = path.join(dist, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

const head = [
  `<meta name="description" content="${DESCRIPTION}" />`,
  `<meta name="theme-color" content="#1F7A44" />`,
  `<meta property="og:type" content="website" />`,
  `<meta property="og:title" content="${TITLE}" />`,
  `<meta property="og:description" content="${DESCRIPTION}" />`,
  `<meta property="og:url" content="${SITE}" />`,
  `<meta property="og:image" content="${SITE}og.png" />`,
  `<meta name="twitter:card" content="summary_large_image" />`,
  `<meta name="twitter:title" content="${TITLE}" />`,
  `<meta name="twitter:description" content="${DESCRIPTION}" />`,
  `<meta name="twitter:image" content="${SITE}og.png" />`,
].join('\n    ');

html = html.replace(/<title>.*?<\/title>/, `<title>${TITLE}</title>`);
html = html.replace('</head>', `  ${head}\n  </head>`);
fs.writeFileSync(indexPath, html);

const og = 'docs/og.png';
if (fs.existsSync(og)) fs.copyFileSync(og, path.join(dist, 'og.png'));

fs.writeFileSync(path.join(dist, '404.html'), html);
fs.writeFileSync(path.join(dist, '.nojekyll'), '');

const appDir = 'src/app';
const routes = fs
  .readdirSync(appDir)
  .filter((f) => f.endsWith('.tsx') && !f.startsWith('_') && f !== 'index.tsx')
  .map((f) => f.replace(/\.tsx$/, ''));

for (const route of routes) {
  const dir = path.join(dist, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

console.log(`patched ${dist}: ${routes.length} route folders + 404.html + .nojekyll`);
