import assert from 'node:assert/strict';

// A small public demonstration of the selection rules. Dimensions in cm.
const widths = { room: [90, 95], service: [75, 80] };
function add(cart, { use, width, finish, quantity }) {
  if (!Object.hasOwn(widths, use) || !widths[use].includes(width))
    throw new RangeError('Unsupported width for this application');
  if (!['raw', 'primed'].includes(finish))
    throw new RangeError('Unknown finish');
  const key = [use, width, finish].join('/');
  const total = (cart.get(key)?.quantity ?? 0) + quantity;
  if (!Number.isSafeInteger(quantity) || quantity < 1 || !Number.isSafeInteger(total))
    throw new RangeError('Invalid quantity');
  cart.set(key, { use, width, height: 220, finish, quantity: total });
}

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
