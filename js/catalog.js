const catalog = document.getElementById('catalog');
const status = document.getElementById('status');

let allItems = [];
let visibleCount = 4;

document.addEventListener('DOMContentLoaded', init);

async function init() {
  try {
    status.innerText = 'Завантаження...';
    const res = await fetch('./data/items.json');
    const items = await res.json();
    allItems = items;
    render(items);
    initControls();
    status.innerText = '';
  } catch (e) {
    status.innerText = 'Помилка';
  }
}

function render(items) {
  catalog.innerHTML = '';
  const visible = items.slice(0, visibleCount);

  if (!visible.length) {
    catalog.innerHTML = '<p>Нічого не знайдено</p>';
    return;
  }

  visible.forEach(i => {
    const div = document.createElement('div');
    div.innerHTML = `<h3>${i.title}</h3><p>${i.description}</p><p>${i.price}$</p>`;
    catalog.appendChild(div);
  });
}

function initControls() {
  document.getElementById('search').addEventListener('input', apply);
  document.getElementById('category').addEventListener('change', apply);
  document.getElementById('sort').addEventListener('change', apply);
  document.getElementById('loadMore').addEventListener('click', () => {
    visibleCount += 4;
    apply();
  });
}

function apply() {
  let items = [...allItems];
  const q = document.getElementById('search').value.toLowerCase();
  const cat = document.getElementById('category').value;
  const sort = document.getElementById('sort').value;

  items = items.filter(i => i.title.toLowerCase().includes(q));
  if (cat !== 'all') items = items.filter(i => i.category === cat);

  if (sort === 'title') items.sort((a,b)=>a.title.localeCompare(b.title));
  if (sort === 'price') items.sort((a,b)=>a.price-b.price);

  render(items);
}
