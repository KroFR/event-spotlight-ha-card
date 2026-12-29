/** Translation manifest and dynamic loading regression tests. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const directory = path.join(root, 'dist/translations');
const source = fs.readFileSync(path.join(root, 'dist/event-spotlight-card.js'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(directory, 'manifest.json')));
const dictionaries = Object.fromEntries(Object.keys(manifest).map(code => [code, JSON.parse(fs.readFileSync(path.join(directory, `${code}.json`)))]));
const english = dictionaries.en;
const flatten = (object, prefix = '', result = new Map()) => {
  for (const [key, value] of Object.entries(object)) {
    const name = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) flatten(value, name, result);
    else result.set(name, value);
  }
  return result;
};
const placeholders = text => [...text.matchAll(/\{([^{}]+)\}/g)].map(match => match[1]).sort();
for (const [code, name] of Object.entries(manifest)) {
  test(`${code}: dictionary keys and placeholders match English`, () => {
    assert.match(code, /^[a-z]{2,3}(?:-[a-z0-9]+)*$/);
    assert.equal(dictionaries[code].meta.name, name);
    const reference = flatten(english), actual = flatten(dictionaries[code]);
    assert.deepEqual([...actual.keys()].sort(), [...reference.keys()].sort());
    for (const [key, value] of actual) {
      assert.equal(typeof value, 'string', key);
      assert.ok(value.trim(), key);
      assert.deepEqual(placeholders(value), placeholders(reference.get(key)), key);
    }
  });
}
test('manifest exactly lists distributed languages', () => {
  const codes = fs.readdirSync(directory).filter(name => name.endsWith('.json') && name !== 'manifest.json').map(name => name.slice(0, -5)).sort();
  assert.deepEqual(Object.keys(manifest).sort(), codes);
  assert.equal(manifest.en, 'English');
});
const start = source.indexOf('const TRANSLATIONS =');
const end = source.indexOf('/* ---------------------------------------------------------------------- */\n/*  Main card', start);
assert.ok(start >= 0 && end > start);
const block = source.slice(start, end);
function runtime(serve) {
  const calls = [];
  const context = { document: { currentScript: { src: 'https://ha.example/hacsfiles/event-spotlight-card/event-spotlight-card.js' }, scripts: [] },
    URL, Map, Object, Intl, Date, console: { warn() {} }, fetch: url => { calls.push(String(url)); return serve(String(url)); } };
  const api = vm.runInNewContext(`${block}\n({loadManifest,loadLanguage,prepareLanguage,resolveLanguage,translate,isValidTranslationDictionary,loadedTranslations})`, context);
  return { ...api, calls };
}
const response = value => Promise.resolve({ ok: true, json: async () => value });
const serve = url => {
  const file = url.split('/').at(-1);
  if (file === 'manifest.json') return response(manifest);
  return dictionaries[file.replace(/\.json$/, '')] ? response(dictionaries[file.replace(/\.json$/, '')]) : Promise.resolve({ ok: false, status: 404 });
};
test('auto and manual language selection normalize BCP 47', async () => {
  const app = runtime(serve); await app.loadManifest();
  assert.equal(app.resolveLanguage({ locale: { language: 'FR_ca' } }), 'fr');
  assert.equal(app.resolveLanguage({ locale: { language: 'de-AT' } }), 'de');
  assert.equal(app.resolveLanguage({ locale: { language: 'fr' } }, 'de-DE'), 'de');
  assert.equal(app.resolveLanguage({ locale: { language: 'xx' } }), 'en');
});
test('concurrent requests share downloads and preserve {n}', async () => {
  const app = runtime(serve);
  await Promise.all([app.prepareLanguage({ locale: { language: 'de' } }), app.prepareLanguage({ locale: { language: 'de' } })]);
  assert.equal(app.calls.filter(url => url.endsWith('/manifest.json')).length, 1);
  assert.equal(app.calls.filter(url => url.endsWith('/de.json')).length, 1);
  assert.equal(app.translate('de', 'card.in_days', { n: 3 }), 'In 3 Tagen');
});
test('English fallback needs no English dictionary request', async () => {
  const app = runtime(serve); await app.prepareLanguage({ locale: { language: 'en' } });
  assert.equal(app.calls.filter(url => url.endsWith('/en.json')).length, 0);
  assert.equal(app.translate('en', 'card.today'), english.card.today);
});
test('missing manifest and missing dictionary retain English', async () => {
  const missing = runtime(async () => ({ ok: false, status: 404 }));
  await missing.prepareLanguage({ locale: { language: 'fr' } });
  assert.equal(missing.resolveLanguage({ locale: { language: 'fr' } }), 'en');
  const app = runtime(url => url.endsWith('/manifest.json') ? serve(url) : Promise.resolve({ ok: false, status: 404 }));
  await app.prepareLanguage({ locale: { language: 'de' } });
  assert.equal(app.translate('de', 'card.today'), english.card.today);
});
test('invalid keys, placeholders and types are rejected', async () => {
  for (const mutate of [
    value => { delete value.card.today; },
    value => { value.card.in_days = 'In {wrong} Tagen'; },
    value => { value.card.today = 42; },
  ]) {
    const invalid = JSON.parse(JSON.stringify(dictionaries.de)); mutate(invalid);
    const app = runtime(url => url.endsWith('/manifest.json') ? serve(url) : response(invalid));
    await app.prepareLanguage({ locale: { language: 'de' } });
    assert.equal(app.loadedTranslations.has('de'), false);
    assert.equal(app.translate('de', 'card.today'), english.card.today);
  }
});
test('card and editor reject stale language responses', () => {
  const card = source.slice(source.indexOf('class EventSpotlightCard extends'), source.indexOf('class EventSpotlightCardEditor extends'));
  const editor = source.slice(source.indexOf('class EventSpotlightCardEditor extends'));
  for (const part of [card, editor]) {
    assert.match(part, /const request = \(this\._languageRequest =/);
    assert.match(part, /request !== this\._languageRequest/);
  }
});
