const {test} = require('node:test');
const assert = require('node:assert/strict');
const {check, bookings} = require('../code-based/rules.js');

const cases = [
  ['T1 free', 720, 120, false, 'AVAILABLE'],
  ['T2 overlap', 630, 30, false, 'OVERLAP'],
  ['T3 blocked', 660, 30, true, 'BLOCKED'],
  ['T4 zero duration', 720, 0, false, 'DURATION'],
  ['T5 duration above 120', 660, 121, false, 'DURATION'],
  ['T6 past start', 510, 30, false, 'PAST_TIME'],
  ['T7 adjacent', 660, 30, false, 'AVAILABLE'],
];
for (const [name, start, duration, blocked, expected] of cases) {
  test(name, () => {
    const decision = check(start, duration, blocked);
    assert.equal(decision.reasonCode, expected);
    assert.equal(decision.available, expected === 'AVAILABLE');
    assert.ok(decision.message.length > 0);
  });
}
test('T8 booking unchanged after all checks', () => {
  assert.deepEqual(bookings, [[600, 660]]);
  const before = structuredClone(bookings);
  for (const [, start, duration, blocked] of cases) check(start, duration, blocked);
  assert.deepEqual(bookings, before);
});
