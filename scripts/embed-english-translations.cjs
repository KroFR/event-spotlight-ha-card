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
// Locate the matching closing brace without depending on formatting.
const start = source.indexOf('{', begin + declaration.length);
if (start < 0) throw new Error('Unable to locate the English dictionary');
let depth = 0;
let quote = null;
let escaped = false;
let comment = null;
let end = -1;
for (let i = start; i < source.length; i++) {
  const char = source[i], next = source[i + 1];
  if (comment === 'line') { if (char === '\n') comment = null; continue; }
  if (comment === 'block') { if (char === '*' && next === '/') { comment = null; i++; } continue; }
  if (quote) {
    if (escaped) { escaped = false; continue; }
    if (char === '\\') { escaped = true; continue; }
    if (char === quote) quote = null;
    continue;
  }
  if (char === '/' && next === '/') { comment = 'line'; i++; continue; }
  if (char === '/' && next === '*') { comment = 'block'; i++; continue; }
  if (char === '"' || char === "'" || char === '`') { quote = char; continue; }
  if (char === '{') depth++;
  if (char === '}' && (depth -= 1) === 0) {
    let j = i + 1;
    while (source[j] === ' ' || source[j] === '\t') j++;
    if (source[j] !== ';') throw new Error('Expected semicolon after English dictionary');
    end = j + 1;
    break;
  }
}
if (end < 0) throw new Error('Unable to locate the end of the English dictionary');
const current = vm.runInNewContext(`${source.slice(begin, end)}\nTRANSLATIONS.en`, {}, { timeout: 1000 });
const equal = JSON.stringify(current) === JSON.stringify(dictionary);
const formatted = JSON.stringify(dictionary, null, '\t').split('\n').map((line) => `\t${line}`).join('\n');
const generated = `${marker}\nconst TRANSLATIONS = {\n\ten: ${formatted.trimStart()}\n};`;
const formatMatches = source.slice(begin, end) === generated.slice(marker.length + 1);
const preceding = source.slice(0, begin);
const hasMarker = preceding.endsWith(`${marker}\n`);
const from = hasMarker ? begin - marker.length - 1 : begin;
const markerCount = (source.match(/\/\/ Generated from dist\/translations\/en\.json\. Do not edit manually\./g) || []).length;
if (mode === '--check') {
  if (!equal || !hasMarker || markerCount !== 1 || !formatMatches) {
    console.error('Embedded English fallback is out of sync');
    process.exit(1);
  }
  console.log('Embedded English fallback is synchronized.');
} else if (!equal || !hasMarker || markerCount !== 1 || !formatMatches) {
  if (markerCount > 1) throw new Error('Duplicate generated comments found');
  fs.writeFileSync(target, source.slice(0, from) + generated + source.slice(end));
  console.log('Updated embedded English fallback.');
} else {
  console.log('Embedded English fallback is already synchronized.');
}
