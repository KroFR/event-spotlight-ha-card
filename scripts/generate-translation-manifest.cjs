#!/usr/bin/env node

/** Build the language manifest from the distributed JSON dictionaries. */
const fs = require('node:fs');
const path = require('node:path');
const directory = path.resolve(__dirname, '../dist/translations');
const mode = process.argv[2];

if (!['--write', '--check'].includes(mode) || process.argv.length !== 3) {
  console.error('Usage: node scripts/generate-translation-manifest.cjs --write|--check');
  process.exit(2);
}

const manifest = {};

for (const file of fs.readdirSync(directory).filter(name => name.endsWith('.json') && name !== 'manifest.json').sort()) {
  const code = path.basename(file, '.json');
  if (!/^[a-z]{2,3}(?:-[a-z0-9]+)*$/.test(code)) throw new Error(`Invalid language code: ${code}`);
  const dictionary = JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8'));
  if (typeof dictionary?.meta?.name !== 'string' || !dictionary.meta.name.trim()) throw new Error(`Missing meta.name: ${file}`);
  manifest[code] = dictionary.meta.name;
}

if (!manifest.en) throw new Error('Missing English translation: en.json');

const target = path.join(directory, 'manifest.json');
const content = JSON.stringify(manifest, null, 2) + '\n';

if (mode === '--write') { fs.writeFileSync(target, content); console.log('Updated dist/translations/manifest.json'); }
else if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== content) { console.error('Translation manifest is out of sync'); process.exit(1); }
else console.log('Translation manifest is synchronized.');
