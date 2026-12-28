import assert from 'node:assert/strict';
import { analyze, firstBlocking } from '../src/analyze.js';
import { toEvents } from '../src/transcript.js';
import { reset, transcript } from '../tests/helpers.js';

for (const failed of [false, true]) {
  reset();
  const records = transcript().bash('npm test', { isError: failed }).says('Tests pass.').records();
  const { findings } = analyze(toEvents(records));
  const blocked = Boolean(firstBlocking(findings));
  assert.equal(blocked, failed);
  console.log('Recorded test:', failed ? 'failed' : 'passed', '| Claim:', blocked ? 'blocked' : 'backed');
}
