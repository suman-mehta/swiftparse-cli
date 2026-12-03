import test from 'node:test';
import assert from 'node:assert/strict';
import { writeFile, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const cliPath = `${__dirname}/../src/index.js`;

test('parse-json command outputs formatted JSON', async (t) => {
  const tempFile = `${__dirname}/temp.json`;
  await writeFile(tempFile, '{"a":1,"b":[2,3]}', 'utf8');
  const result = spawnSync('node', [cliPath, 'parse-json', tempFile], { encoding: 'utf8' });
  await rm(tempFile);
  assert.strictEqual(result.status, 0);
  const expected = JSON.stringify({ a: 1, b: [2, 3] }, null, 2);
  assert.strictEqual(result.stdout.trim(), expected);
});