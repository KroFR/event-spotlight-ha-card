const { test } = require('node:test');
const assert = require('node:assert/strict');
const { card, editor, context, source } = require('./fixtures/card.cjs');
const payload = '<img src=x onerror=alert(1)>"\'&';
const escaped = '&lt;img src=x onerror=alert(1)&gt;&quot;&#039;&amp;';

test('card and editor escape HTML and attribute metacharacters', () => {
  assert.equal(card()._escape(payload), escaped);
  assert.equal(editor()._escapeAttribute(payload), escaped);
});
test('untrusted calendar and rule labels are escaped in all six layouts', () => {
  for (const layout of ['bubble','chips','mushroom','pro','square','ticker']) {
    const instance = card({ layout, show_description: true, show_location: true, show_calendar_source: true, rules: [{action:'include',field:'summary',operator:'contains',value:'Event',label:payload}] });
    instance._events = [{summary:'Event',label:payload,description:payload,location:payload,calendar_name:payload,calendar:'calendar.test',start:'2099-01-01',start_date:new Date(2099,0,1),end_date:null,primary_rule_index:0,default_icon:'mdi:calendar'}];
    instance._render();
    const html=instance.shadowRoot.innerHTML;
    assert.ok(html.includes(escaped), `Missing escaped label in ${layout}`);
    assert.ok(!html.includes(payload), `Raw HTML in ${layout}`);
    assert.ok(!html.includes('<img src=x onerror='), `Executable markup in ${layout}`);
  }
});
test('card title is escaped before rendering', () => {
  const instance = card({name:payload,show_empty_state:true});
  instance._render();
  assert.ok(instance.shadowRoot.innerHTML.includes(escaped));
  assert.ok(!instance.shadowRoot.innerHTML.includes(payload));
});
test('editor calendar labels and rule inputs are escaped', () => {
  const instance = editor({rules:[{action:'include',field:'summary',operator:'contains',value:payload,rule_name:payload,label:payload}]});
  assert.ok(instance._ruleRow(instance._config.rules[0],0).includes(escaped));
  instance._hass.states['calendar.test'] = {attributes:{friendly_name:payload,icon:'mdi:calendar'}};
  instance._config.calendars=[{entity:'calendar.test'}];
  assert.ok(instance._calendarSettingsRows().includes(escaped));
});
test('icons reject unknown prefixes, markup and extra separators', () => {
  const instance = card();
  for (const value of ['javascript:alert(1)','mdi:calendar" onload="alert(1)','evil:icon','mdi:one:two','mdi:<svg>']) {
    assert.equal(instance._safeIcon(value),'mdi:calendar');
    assert.equal(editor()._safeIcon(value),'mdi:calendar');
  }
  assert.equal(instance._safeIcon('mdi:calendar-star'),'mdi:calendar-star');
});
test('custom colors reject CSS breakout and markup', () => {
  const instance = card();
  for (const value of ['red; background:url(javascript:alert(1))','<svg>','" onmouseover="alert(1)','red}body{display:none']) {
    assert.equal(instance._safeCustomColor(value),'');
    assert.equal(instance._resolveUiColor(value),'var(--primary-color)');
  }
  assert.equal(instance._safeCustomColor('#abc'),'#abc');
});
test('invalid and oversized regular expressions are rejected', () => {
  const instance=card();
  for (const pattern of ['(', 'a'.repeat(257),'(a+)+$','.+*']) assert.equal(instance._safeRegex(pattern),null);
  assert.equal(instance._safeRegex('Birthday')?.test('Birthday party'),true);
});
test('calendar and rule inputs are length-limited', () => {
  const instance=card({rules:[]});
  const event=instance._decorate({summary:'X'.repeat(900),description:'Y'.repeat(9000),location:'Z'.repeat(2000),start:'2099-01-01'}, {entity:'calendar.test'});
  assert.ok(event.summary.length<=513);
  assert.ok(event.description.length<=8193);
  assert.ok(event.location.length<=1025);
  assert.equal(instance._clampedNumber(9999,30,1,365),365);
});
test('language codes cannot introduce arbitrary translation paths', async () => {
  const {resolveLanguage,loadManifest}=context;
  // Dynamic functions are lexical bindings inside the VM, not global properties.
  const vm=require('node:vm');
  await vm.runInContext('loadManifest()',context);
  for(const value of ['../../secret','de/../../secret','javascript:alert(1)','__proto__']) {
    assert.equal(vm.runInContext(`resolveLanguage({}, ${JSON.stringify(value)})`,context),'en');
  }
});
test('translation dictionaries reject unexpected keys and placeholder changes', () => {
  const vm=require('node:vm');
  const english=JSON.parse(JSON.stringify(vm.runInContext('TRANSLATIONS.en',context)));
  english.card.in_days='In {other} days';
  context.testDictionary=english;
  assert.equal(vm.runInContext('isValidTranslationDictionary(testDictionary)',context),false);
  delete english.card.today;
  assert.equal(vm.runInContext('isValidTranslationDictionary(testDictionary)',context),false);
});
test('no dynamic code execution or unsafe HTML sink introduced', () => {
  assert.doesNotMatch(source,/\b(?:eval|Function)\s*\(/);
  assert.doesNotMatch(source,/\.insertAdjacentHTML\s*\(/);
  assert.doesNotMatch(source,/\.outerHTML\s*=/);
  assert.match(source,/this\.shadowRoot\.innerHTML\s*=/);
  assert.match(source,/this\.innerHTML\s*=/);
});
