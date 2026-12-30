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

const before = structuredClone([...cart.entries()]);
for (const invalid of [{ use: 'garage' }, { finish: 'unknown' }, { quantity: -1 },
  { quantity: 0.5 }, { quantity: Number.MAX_SAFE_INTEGER }]) {
  assert.throws(() => add(cart, { ...room, ...invalid }), RangeError);
  assert.deepEqual([...cart.entries()], before);
}

// A repeat order must update only the matching width, even with the same finish.
for (const [use, narrow, wide] of [['room', 90, 95], ['service', 75, 80]]) {
  const order = new Map();
  const line = { use, width: narrow, finish: 'raw', quantity: 2 };
  add(order, line);
  add(order, { ...line, width: wide, quantity: 4 });
  add(order, { ...line, quantity: 1 });
  assert.equal(order.size, 2);
  assert.deepEqual(order.get(`${use}/${narrow}/raw`), { ...line, height: 220, quantity: 3 });
  assert.deepEqual(order.get(`${use}/${wide}/raw`), { ...line, width: wide, height: 220, quantity: 4 });
}

// The safe integer limit applies to each line, including repeat orders.
const boundaryCart = new Map();
const limit = Number.MAX_SAFE_INTEGER;
const oneMore = { ...room, quantity: 1 };
add(boundaryCart, { ...room, quantity: limit - 1 });
add(boundaryCart, oneMore);
assert.equal(boundaryCart.get('room/90/raw').quantity, limit);
const atLimit = structuredClone(boundaryCart);
assert.throws(() => add(boundaryCart, oneMore), RangeError);
assert.deepEqual(boundaryCart, atLimit);

// An overflow on one line must leave other finishes available.
add(boundaryCart, { ...oneMore, finish: 'primed' });
assert.equal(boundaryCart.get('room/90/primed').quantity, 1);
assert.equal(boundaryCart.get('room/90/raw').quantity, limit);
