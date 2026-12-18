const catalog = document.querySelector('#products');
const language = document.documentElement.lang;
const template = catalog.querySelector('#product-card');
const contactEmail = document.querySelector('#contact a[href^="mailto:"]').href;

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

async function loadCatalog() {
  const response = await fetch('/products.json', { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error('Catalog request failed: ' + response.status);
  }
  const products = await response.json();
  const cards = products.map(createCard);
  if (cards.length) {
    const list = catalog.querySelector('[data-catalog-list]');
    list.replaceChildren(...cards);
    list.hidden = false;
    catalog.querySelector('[data-catalog-empty]').hidden = true;
  }
}

loadCatalog().catch(() => {
  const status = catalog.querySelector('[data-catalog-status]');
  status.textContent = status.dataset.error;
});
