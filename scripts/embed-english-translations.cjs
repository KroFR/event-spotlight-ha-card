#!/usr/bin/env node
/** Synchronize the embedded English fallback from dist/translations/en.json. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const mode = process.argv[2];
if (!['--write', '--check'].includes(mode) || process.argv.length !== 3) {
  console.error('Usage: node scripts/embed-english-translations.cjs --write|--check');
  process.exit(2);
}
const root = path.resolve(__dirname, '..');
const target = path.join(root, 'dist/event-spotlight-card.js');
const dictionary = JSON.parse(fs.readFileSync(path.join(root, 'dist/translations/en.json'), 'utf8'));
if (!dictionary || Array.isArray(dictionary) || dictionary.meta?.name !== 'English') throw new Error('Invalid English dictionary');
const source = fs.readFileSync(target, 'utf8');
const marker = '// Generated from dist/translations/en.json. Do not edit manually.';
const begin = source.indexOf('const TRANSLATIONS =');
const end = source.indexOf('// English is always available; other dictionaries are loaded on demand.', begin);
if (begin < 0 || end < begin) throw new Error('Unable to locate embedded English block');
let from = begin;
const preceding = source.slice(0, begin);
if (preceding.endsWith(marker + '\n')) from = begin - marker.length - 1;
const current = vm.runInNewContext(source.slice(begin, end) + '\nTRANSLATIONS.en', {}, { timeout: 1000 });
const equal = JSON.stringify(current) === JSON.stringify(dictionary);
const markerCount = (source.slice(Math.max(0, from - marker.length - 2), end).match(/Generated from dist\/translations\/en\.json/g) || []).length;
if (mode === '--check') {
  if (!equal || markerCount > 1) { console.error('Embedded English fallback is out of sync'); process.exit(1); }
  console.log('Embedded English fallback is synchronized.');
} else if (!equal || markerCount !== 1) {
  const generated = `${marker}\nconst TRANSLATIONS = { en: ${JSON.stringify(dictionary, null, 2)} };\n`;
  fs.writeFileSync(target, source.slice(0, from) + generated + source.slice(end));
  console.log('Updated embedded English fallback.');
} else console.log('Embedded English fallback is already synchronized.');
