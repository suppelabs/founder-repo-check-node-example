const test = require('node:test');
const assert = require('node:assert/strict');

function total(cents) {
  return cents.reduce((sum, price) => sum + price, 0);
}

test('an empty cart costs nothing', () => assert.equal(total([]), 0));
test('sum line prices in cents', () => assert.equal(total([125, 99]), 224));
