const get = selector => document.querySelector(selector);
const cart = new Map();
const application = get('#use');
application.onchange = () => {
  get('#width').replaceChildren(...widths[application.value].map(w => new Option(w, w)));
};
application.onchange();
function render() {
  const list = get('ul');
  list.replaceChildren();
  for (const [key, line] of cart) {
    const row = document.createElement('li');
    row.textContent = [line.use, line.width + ' × ' + line.height + ' cm', line.finish,
      'Qty ' + line.quantity].join(' · ');
    const remove = document.createElement('button');
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', 'Remove ' + row.textContent);
    remove.onclick = () => { cart.delete(key); render(); get('form button').focus(); };
    row.append(remove);
    list.append(row);
  }
  get('output').textContent = 'Configurations: ' + cart.size;
}
get('form').onsubmit = event => {
  event.preventDefault();
  try {
    add(cart, { use: application.value, width: Number(get('#width').value),
      finish: get('#finish').value, quantity: get('input').valueAsNumber });
    render();
  } catch (error) {
    get('output').textContent = error.message;
  }
};
render();
