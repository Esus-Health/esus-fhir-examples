'use strict';

const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');

const read = file => readFileSync(join(__dirname, file), 'utf8');

function runPage() {
  const html = read('index.html');
  const elements = new Map([...html.matchAll(/id="([^"]+)"/g)].map(([, id]) => [id, {}]));
  const mode = elements.get('reference');
  mode.value = html.match(/<option value="([^"]+)"/)[1];
  mode.addEventListener = (event, fn) => {
    assert.equal(event, 'change');
    mode.change = fn;
  };
  const context = vm.createContext({ document: { getElementById: id => elements.get(id) } });
  for (const [, source] of html.matchAll(/<script defer src="([^"]+)"><\/script>/g)) {
    assert.ok(!source.includes(':') && !source.startsWith('/'));
    vm.runInContext(read(source), context, { filename: source });
  }
  return {
    enablePinned() { mode.value = 'pinned'; mode.change(); },
    display() { return elements.get('summary').textContent; },
    data() { return JSON.parse(elements.get('resources').textContent); }
  };
}

test('the HTML entry point resolves the current, corrected version by default', () => {
  const page = runPage();
  assert.match(page.display(), /version 2 .*corrected .*41/);
  const { report, resolvedObservation, observationHistory, referencedPatient } = page.data();
  assert.equal(report.result[0].reference, 'Observation/' + resolvedObservation.id);
  assert.equal(report.subject.reference, 'Patient/' + referencedPatient.id);
  assert.equal(resolvedObservation.subject.reference, report.subject.reference);
  assert.equal(observationHistory.type, 'history');
  assert.deepEqual(observationHistory.entry.map(({ resource, response }) =>
    [resource.meta.versionId, resource.status, response.status]), [
    ['2', 'corrected', '200 OK'], ['1', 'final', '201 Created']
  ]);
  assert.ok(observationHistory.entry.every(({ resource }) => resource.id === resolvedObservation.id));
});

test('choosing the version-specific reference resolves the original without mutating history', () => {
  const page = runPage();
  const original = page.data();
  page.enablePinned();
  const pinned = page.data();
  assert.match(page.display(), /version 1 .*final .*47/);
  assert.equal(pinned.report.result[0].reference, 'Observation/demo-observation/_history/1');
  assert.equal(pinned.resolvedObservation.meta.versionId, '1');
  assert.deepEqual(pinned.observationHistory, original.observationHistory);
});
