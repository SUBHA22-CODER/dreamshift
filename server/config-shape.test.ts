import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const data = fs.mkdtempSync(path.join(os.tmpdir(), 'td-configshape-'));
process.env.TASKDESK_DATA = data;
process.on('exit', () => fs.rmSync(data, { recursive: true, force: true }));
fs.writeFileSync(path.join(data, 'vault.json'), JSON.stringify({ accounts: {}, grants: [null] }));
fs.writeFileSync(path.join(data, 'settings.json'), 'null');

const v = await import('./vault.ts');
const settings = await import('./settings.ts');

test('a wrong-shape vault.json grant entry does not stop the service at start (#1693)', () => {
  const ids = v.openGrantTaskIds();
  assert.ok(Array.isArray(ids));
});

test('a wrong-shape settings.json does not break getSettings (#1693)', () => {
  const s = settings.getSettings(null);
  assert.equal(typeof s.name, 'string');
});
