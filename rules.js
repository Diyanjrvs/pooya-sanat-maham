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
if (typeof module !== 'undefined') module.exports = { widths, add };
