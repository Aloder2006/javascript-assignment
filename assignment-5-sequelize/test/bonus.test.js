const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');

const code = readFileSync(join(__dirname, '../bonus.js'), 'utf8');
const removeElement = runInNewContext(`${code}\nremoveElement`);

test('Remove Element writes the remaining items in place', () => {
  for (const [nums, val, expected] of [
    [[3, 2, 2, 3], 3, [2, 2]],
    [[0, 1, 2, 2, 3, 0, 4, 2], 2, [0, 1, 3, 0, 4]],
    [[], 1, []],
    [[1, 1], 1, []],
    [[1, 2], 3, [1, 2]]
  ]) {
    const k = removeElement(nums, val);
    assert.equal(k, expected.length);
    assert.deepEqual(nums.slice(0, k), expected);
  }
});
