import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitIssueKey } from './issuekey.ts';

test('splitIssueKey: the key at the start or end becomes a badge, the rest stays the title', () => {
  assert.deepEqual(splitIssueKey('LIN-39: rebase, merge and deploy'), { title: 'rebase, merge and deploy', key: 'LIN-39' });
  assert.deepEqual(splitIssueKey('[ENG-7] Fix login'), { title: 'Fix login', key: 'ENG-7' });
  assert.deepEqual(splitIssueKey('LIN-4 – new onboarding'), { title: 'new onboarding', key: 'LIN-4' });
  assert.deepEqual(splitIssueKey('Fix login (LIN-12)'), { title: 'Fix login', key: 'LIN-12' });
  assert.deepEqual(splitIssueKey('Look at LIN-3 and LIN-4'), { title: 'Look at LIN-3 and LIN-4' });
  assert.deepEqual(splitIssueKey('LIN-39'), { title: 'LIN-39' });
  assert.deepEqual(splitIssueKey('LIN-531 call tests without caller history'), { title: 'call tests without caller history', key: 'LIN-531' });
});

test('splitIssueKey: a standard, hash or model name written like a key stays in the title', () => {
  for (const t of ['UTF-8 decoding of pasted names', 'SHA-256 sums for the release', 'GPT-5 model picker', 'COVID-19 dashboard data', 'ISO-8601 dates in exports', 'Add support for HTTP/2 (RFC-9113)', '[MP-3] uploads'])
    assert.deepEqual(splitIssueKey(t), { title: t }, t);
  assert.deepEqual(splitIssueKey('UTF-8 names (LIN-7)'), { title: 'UTF-8 names', key: 'LIN-7' });
  assert.deepEqual(splitIssueKey('SHAPE-12: new shapes'), { title: 'new shapes', key: 'SHAPE-12' });
});
