import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { categories, domains, risks, diy, sources, skills, projects } from './catalog.mjs';

assert.equal(categories.length, 72);
assert.equal(new Set(categories.map(c => c.id)).size, categories.length);
assert.equal(new Set(skills.map(s => s.id)).size, skills.length);
for (const c of categories) {
  assert.ok(domains[c.domain], c.id);
  assert.ok(skills.some(s => s.category === c.id), 'Empty category: ' + c.id);
}
for (const s of skills) {
  assert.ok(categories.some(c => c.id === s.category) && risks[s.risk] && diy[s.diy], s.id);
  assert.ok(s.normal.length >= 2 && s.shortcut.length >= 1);
  assert.ok(s.title && s.terms && s.time && s.sources.length);
  assert.notDeepEqual(s.normal, s.shortcut);
  if (s.risk === 'high' || s.risk === 'urgent') assert.ok(s.caution, s.id);
  for (const id of s.sources) assert.ok(sources[id], s.id + ' ' + id);
}
for (const [label,url,region,kind] of Object.values(sources)) {
  assert.ok(label && region && kind && new URL(url).protocol === 'https:');
}
for (const [,repo] of projects) assert.match(repo, /^[\w.-]+\/[\w.-]+$/);
const html = readFileSync(new URL('index.html', import.meta.url),'utf8');
assert.ok(html.includes('lang="zh-CN"') && html.includes('data:image/jpeg;base64,'));
assert.ok(!html.includes('/* CATALOG */') && !html.includes('/* APP */'));
console.log({categories:categories.length, skills:skills.length, sources:Object.keys(sources).length, projects:projects.length});

