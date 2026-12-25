import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { RuleScanner } from '../src/audit-worker.ts';
import { PatchValidator, CandidateApplier } from '../src/patch-coordinator.ts';
import { runExperiment } from '../src/experiment.ts';
import { pages } from '../fixtures/cases.ts';

const scanner = new RuleScanner();
before(() => scanner.start());
after(() => scanner.stop());

test('T-FR-4: five seeded violations are reported with all fields', async () => {
  const html = `<!DOCTYPE html><html lang="en"><head><title>t</title></head><body><main><h1>t</h1>
  <img src="data:,"><input type="text"><a href="#x"></a><button></button><iframe srcdoc="x"></iframe></main></body></html>`;
  const found = await scanner.scan(html);
  for (const rule of ['image-alt', 'label', 'link-name', 'button-name', 'frame-title']) {
    const f = found.find(x => x.ruleId === rule);
    assert.ok(f && f.impact && f.selector && f.scannerVersion, rule);
  }
});

test('T-FR-8: ten invalid patches are rejected', () => {
  const ok = { selector: '#a', op: 'setAttribute', name: 'alt', value: 'x' };
  const bad = [null, {}, { ...ok, selector: '' }, { ...ok, op: 'replacePage' }, { ...ok, name: 'onclick' },
    { ...ok, name: 'onerror' }, { ...ok, name: 'href' }, { ...ok, value: '<script>1</script>' },
    { ...ok, value: undefined }, { ...ok, html: '<p>' }];
  for (const p of bad) assert.notEqual(new PatchValidator().validate(p).length, 0, JSON.stringify(p));
  assert.deepEqual(new PatchValidator().validate(ok), []);
});

test('T-FR-9: diff equals the expected text for five patches', async () => {
  const expected: [string, any, string][] = [
    ['image', { selector: '#chart', op: 'setAttribute', name: 'alt', value: 'A' }, '- <img id="chart" src="data:,">\n+ <img id="chart" src="data:," alt="A">'],
    ['form', { selector: '#email', op: 'setAttribute', name: 'aria-label', value: 'E' }, '- <input id="email" type="text">\n+ <input id="email" type="text" aria-label="E">'],
    ['link', { selector: '#docs', op: 'setText', value: 'Docs' }, '- <a id="docs" href="#b">Documentation</a>\n+ <a id="docs" href="#b">Docs</a>'],
    ['button', { selector: '#save', op: 'setText', value: 'Send' }, '- <button id="save">Save</button>\n+ <button id="save">Send</button>'],
    ['button', { selector: '#icon', op: 'setAttribute', name: 'title', value: 'S' }, '- <button id="icon"></button>\n+ <button id="icon" title="S"></button>'],
  ];
  for (const [p, patch, text] of expected)
    assert.equal((await new CandidateApplier(scanner).apply(pages[p], patch)).diff, text);
});

test('T-FR-10: harmful patches rejected, correct accepted, stable in 3 runs', async () => {
  const table = await runExperiment(3);
  assert.ok(table.filter(r => r.harmful).every(r => r.decisions.every(d => !d)));
  assert.ok(table.filter(r => !r.harmful && r.decisions[0]).length >= 4);
  assert.ok(table.every(r => new Set(r.decisions).size === 1));
});
