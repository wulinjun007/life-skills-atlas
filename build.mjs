import { readFile, writeFile } from 'node:fs/promises';
import { categories, domains, risks, diy, sources, skills, projects } from './catalog.mjs';

const iconNames = [
  ...Object.values(domains).map(([, icon]) => icon), 'layers', 'list-tree',
  'list-checks', 'zap', 'shield-alert', 'search', 'x', 'globe', 'github',
  'external-link', 'chevron-right', 'chevron-left', 'chevron-down', 'clock', 'grid-2x2',
];
const icons = Object.fromEntries(await Promise.all([...new Set(iconNames)].map(async name => [
  name, (await readFile(new URL('./node_modules/lucide-static/icons/' + name + '.svg', import.meta.url), 'utf8'))
    .trim().replace('<svg', '<svg aria-hidden="true" focusable="false"'),
])));
const read = name => readFile(new URL(name, import.meta.url), 'utf8');
const [template, css, app] = await Promise.all(['shell.html', 'theme.css', 'app.js'].map(read));
let photo = '';
try {
  photo = (await readFile(new URL('tools.jpg', import.meta.url))).toString('base64');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
const data = JSON.stringify({ categories, domains, risks, diy, sources, skills, projects, icons }).replaceAll('<','\\u003c');
const html = template.replace('/* THEME */', () => css.replace('/* PHOTO */', () =>
  photo ? '.intro-art{background-image:url(data:image/jpeg;base64,' + photo + ')}' : ''
)).replace('/* CATALOG */', () => 'const CATALOG = ' + data + ';')
  .replace('/* APP */', () => app);
await writeFile(new URL('index.html', import.meta.url), html);

