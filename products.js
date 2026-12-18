const catalog = document.querySelector('#products');
const language = document.documentElement.lang;
const template = catalog.querySelector('#product-card');
const contactEmail = document.querySelector('#contact a[href^="mailto:"]').href;
const filters = catalog.querySelector('.catalog-filters');
const brandFilter = filters.querySelector('#product-brand-filter');
const modelFilter = filters.querySelector('#product-model-filter');

function createCard(product) {
  const copy = product[language];
  const card = template.content.cloneNode(true);
  const photo = card.querySelector('.product-photo');
  if (product.image) {
    photo.addEventListener('error', () => photo.remove(), { once: true });
    photo.src = product.image;
  } else {
    photo.remove();
  }
  card.querySelector('.product-brand').textContent = product.brand;
  card.querySelector('h3').textContent = copy.name;
  card.querySelector('.product-fitment').textContent = copy.fitment;
  const number = card.querySelector('.product-number');
  if (product.oe) {
    number.textContent = product.oe;
  } else {
    number.parentElement.remove();
  }
  const description = card.querySelector('.product-description');
  if (copy.description) {
    description.textContent = copy.description;
  } else {
    description.remove();
  }
  const subject = [copy.name, product.oe].filter(Boolean).join(' / ');
  card.querySelector('.product-inquiry').href = contactEmail + '?subject=' + encodeURIComponent(subject);
  return card;
}

function populateFilter(select, values) {
  const options = [...new Set(values)].sort((a, b) => a.localeCompare(b, language, { numeric: true }));
  select.length = 1;
  options.forEach(value => select.add(new Option(value, value)));
  select.value = '';
  select.disabled = options.length === 0;
}

async function loadCatalog() {
  const response = await fetch('/products.json', { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error('Catalog request failed: ' + response.status);
  }
  const products = await response.json();
  const list = catalog.querySelector('[data-catalog-list]');
  const empty = catalog.querySelector('[data-catalog-empty]');

  function productsForBrand() {
    return products.filter(product => !brandFilter.value || product.brand === brandFilter.value);
  }

  function renderProducts() {
    const model = modelFilter.value;
    const matches = productsForBrand().filter(product => !model || product.models?.includes(model));
    list.replaceChildren(...matches.map(createCard));
    list.hidden = matches.length === 0;
    empty.hidden = matches.length > 0;
  }

  function updateModelFilter() {
    populateFilter(modelFilter, productsForBrand().flatMap(product => product.models ?? []));
    renderProducts();
  }

  populateFilter(brandFilter, products.map(product => product.brand));
  updateModelFilter();
  filters.hidden = false;
  brandFilter.addEventListener('change', updateModelFilter);
  modelFilter.addEventListener('change', renderProducts);
}

loadCatalog().catch(() => {
  const status = catalog.querySelector('[data-catalog-status]');
  status.textContent = status.dataset.error;
});
