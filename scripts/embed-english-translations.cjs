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
if (!dictionary || typeof dictionary !== 'object' || Array.isArray(dictionary) || dictionary.meta?.name !== 'English') {
  throw new Error('Invalid English dictionary');
}
const source = fs.readFileSync(target, 'utf8');
const marker = '// Generated from dist/translations/en.json. Do not edit manually.';
const declaration = 'const TRANSLATIONS =';
const begin = source.indexOf(declaration);
if (begin < 0 || source.indexOf(declaration, begin + declaration.length) !== -1) {
  throw new Error('Expected exactly one embedded TRANSLATIONS declaration');
}
// The dictionary ends at its own top-level closing line, not at the next section header.
const closing = /^};[ \t]*$/gm;
closing.lastIndex = begin + declaration.length;
const match = closing.exec(source);
if (!match) throw new Error('Unable to locate the end of the English dictionary');
const end = match.index + match[0].length;
const current = vm.runInNewContext(`${source.slice(begin, end)}\nTRANSLATIONS.en`, {}, { timeout: 1000 });
const equal = JSON.stringify(current) === JSON.stringify(dictionary);
const preceding = source.slice(0, begin);
const hasMarker = preceding.endsWith(`${marker}\n`);
const from = hasMarker ? begin - marker.length - 1 : begin;
const markerCount = (source.match(/\/\/ Generated from dist\/translations\/en\.json\. Do not edit manually\./g) || []).length;
if (mode === '--check') {
  if (!equal || !hasMarker || markerCount !== 1) {
    console.error('Embedded English fallback is out of sync');
    process.exit(1);
  }
  console.log('Embedded English fallback is synchronized.');
} else if (!equal || !hasMarker || markerCount !== 1) {
  if (markerCount > 1) throw new Error('Duplicate generated comments found');
  const generated = `${marker}\nconst TRANSLATIONS = { en: ${JSON.stringify(dictionary, null, 2)}
};`;
  fs.writeFileSync(target, source.slice(0, from) + generated + source.slice(end));
  console.log('Updated embedded English fallback.');
} else {
  console.log('Embedded English fallback is already synchronized.');
}
