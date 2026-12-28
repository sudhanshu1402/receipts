# Contributing to receipts

Use Node.js 20 or newer. From a clone, run:

```sh
npm ci
node examples/check-claim.mjs
npm test
```

The [example](examples/check-claim.mjs) keeps the sentence "Tests pass." fixed and flips one recorded tool result. The first claim is backed, the second blocked. It uses synthetic records and never runs the command in the transcript.

## A good first change

Start with [tests/analyze.test.js](tests/analyze.test.js). Use the builder in [tests/helpers.js](tests/helpers.js) to reproduce a missed claim or a false positive. Add the closest counterexample, then run `node --test tests/analyze.test.js` while editing. Check which messages fall inside the claim window before widening a matcher.

In the PR, show the two synthetic inputs, expected verdicts and test output. Keep real conversations, paths and credentials out of fixtures and issue reports.
