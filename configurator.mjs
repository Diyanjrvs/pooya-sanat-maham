import assert from 'node:assert/strict';
import rules from './rules.js';
const { add } = rules;

const cart = new Map();
const room = { use: 'room', width: 90, finish: 'raw', quantity: 2 };
add(cart, room);
add(cart, { ...room, quantity: 1 });
add(cart, { ...room, finish: 'primed' });
add(cart, { ...room, use: 'service', width: 80 });
assert.equal(cart.get('room/90/raw').quantity, 3);
assert.equal(cart.get('room/90/primed').quantity, 2);
assert.throws(() => add(cart, { ...room, width: 80 }), RangeError);
assert.throws(() => add(cart, { ...room, quantity: 0 }), RangeError);
assert.equal(cart.size, 3);
console.table([...cart.values()]);

const before = [...cart.entries()];
for (const invalid of [{ use: 'garage' }, { finish: 'unknown' }, { quantity: -1 },
  { quantity: 0.5 }, { quantity: Number.MAX_SAFE_INTEGER }]) {
  assert.throws(() => add(cart, { ...room, ...invalid }), RangeError);
  assert.deepEqual([...cart.entries()], before);
}
