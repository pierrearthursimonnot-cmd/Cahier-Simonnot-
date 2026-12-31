import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = path.dirname(fileURLToPath(import.meta.url));
const scanner = path.resolve(directory, '../scripts/audit-anti-ia.mjs');
const cleanFixture = path.join(directory, 'fixtures/clean.js');
const findingsFixture = path.join(directory, 'fixtures/findings.js');

function run(arguments_) {
  const result = spawnSync(process.execPath, [scanner, ...arguments_], {
    encoding: 'utf8'
  });
  assert.equal(result.error, undefined);
  return result;
}

function parseJson(result) {
  return JSON.parse(result.stdout);
}

const clean = run(['--format', 'json', cleanFixture]);
assert.equal(clean.status, 0, clean.stderr);
const cleanReport = parseJson(clean);
assert.equal(cleanReport.summary.filesScanned, 1);
assert.equal(cleanReport.summary.qcmCount, 1);
assert.equal(cleanReport.summary.findingsCount, 0);

const findings = run(['--format', 'json', findingsFixture]);
assert.equal(findings.status, 1, findings.stderr);
const findingsReport = parseJson(findings);
assert.equal(findingsReport.summary.filesScanned, 1);
assert.equal(findingsReport.summary.qcmCount, 2);
for (const rule of [
  'tic-lexical',
  'em-dash',
  'emoji',
  'comment-ai',
  'comment-school',
  'qcm-length-bias'
]) {
  assert.ok(findingsReport.summary.byRule[rule] >= 1, `Règle absente : ${rule}`);
}

const noFail = run(['--no-fail', '--format', 'json', findingsFixture]);
assert.equal(noFail.status, 0, noFail.stderr);
assert.equal(parseJson(noFail).summary.findingsCount, findingsReport.summary.findingsCount);

const outputPath = path.join(directory, 'report-test.json');
const withOutput = run(['--format', 'json', '--output', outputPath, cleanFixture]);
assert.equal(withOutput.status, 0, withOutput.stderr);
assert.equal(parseJson(withOutput).summary.findingsCount, 0);
assert.equal(JSON.parse(fs.readFileSync(outputPath, 'utf8')).summary.qcmCount, 1);
fs.unlinkSync(outputPath);

const help = run(['--help']);
assert.equal(help.status, 0);
assert.match(help.stdout, /Usage :/);

const invalid = run(['--format', 'xml']);
assert.equal(invalid.status, 2);
assert.match(invalid.stderr, /--format attend text ou json/);

const missing = run(['--format', 'json', path.join(directory, 'fixtures/absent.js')]);
assert.equal(missing.status, 2);
assert.equal(parseJson(missing).summary.errorsCount, 1);

console.log('8 tests réussis : analyse propre, détections, mode non strict, sortie JSON, aide et erreurs.');
