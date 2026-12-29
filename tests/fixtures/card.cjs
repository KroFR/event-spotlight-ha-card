const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.resolve(__dirname, '../../dist/event-spotlight-card.js'), 'utf8');
const registry = new Map();
class HTMLElement {
  constructor() { this.isConnected = false; this.classList = { toggle() {} }; }
  attachShadow() { this.shadowRoot = { innerHTML: '', querySelector: () => null, querySelectorAll: () => [] }; }
}
const context = { HTMLElement, document: { currentScript: { src: 'https://ha.example/hacsfiles/event-spotlight-card/event-spotlight-card.js' }, scripts: [], activeElement: null },
  customElements: { get: key => registry.get(key), define: (key, value) => registry.set(key, value) },
  window: { customCards: [] }, console: { info() {}, warn() {}, error() {} },
  fetch: async () => ({ ok: false, status: 404 }), URL, Date, Intl, setTimeout: () => 1, clearTimeout() {}, setInterval: () => 1, clearInterval() {}, queueMicrotask };
vm.runInNewContext(source, context, { filename: 'event-spotlight-card.js' });
const Card = registry.get('event-spotlight-card');
const Editor = registry.get('event-spotlight-card-editor');
function card(config = {}) {
  const instance = new Card();
  instance._config = { type: 'custom:event-spotlight-card', calendars: [], rules: [], ...config };
  instance._hass = { locale: { language: 'en' }, themes: { darkMode: false }, states: {}, config: { time_zone: 'Europe/Paris' } };
  instance.attachShadow();
  return instance;
}
function editor(config = {}) {
  const instance = new Editor();
  instance._config = { type: 'custom:event-spotlight-card', calendars: [], rules: [], ...config };
  instance._hass = { locale: { language: 'en' }, states: {}, themes: { darkMode: false } };
  return instance;
}
module.exports = { card, editor, Card, Editor, context, source };
