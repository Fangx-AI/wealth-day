const test = require('node:test');
const assert = require('node:assert/strict');
const { compareSavings, normalizeSpend } = require('../app.js');

test('minimum and near-minimum use the actual reduction', () => {
  for (const amount of [0, -500, '', undefined, 100]) {
    assert.equal(normalizeSpend(amount), 100);
    assert.equal(compareSavings({ cash: 100, income: 100, spend: amount }).cutAmt, 0);
  }
  assert.equal(compareSavings({ cash: 0, income: 101, spend: 101 }).cutAmt, 1);
});

test('equal income and expenses', () => {
  assert.deepEqual(compareSavings({ cash: 0, income: 500, spend: 500 }),
    { cutAmt: 100, cutGain: 3, raiseGain: 2.4 });
});

test('a deficit consumes cash before it adds runway', () => {
  for (const [cash, gain] of [[0, 0], [1200, 0], [1600, 1]]) {
    assert.equal(compareSavings({ cash, income: 300, spend: 500 }).cutGain, gain);
  }
});
