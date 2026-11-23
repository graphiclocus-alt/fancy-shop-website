// Replace this sample with the shop's WhatsApp number, including country code.
const WHATSAPP_NUMBER = '+91 8015640741';

const products = [
  {
    name: 'Bottles & Hydration',
    category: 'household',
    label: 'Plastic household',
    image: 'images/bottles.jpg',
    imageAlt: 'Plastic household products including bottles, buckets, baskets and trays',
    tag: 'Everyday useful'
  },
  {
    name: 'Buckets & Utility Items',
    category: 'household',
    label: 'Plastic household',
    image: 'images/black bucket.png',
    imageAlt: 'Colourful plastic water bottles and mugs',
    tag: 'Colourful picks'
  },
  {
    name: 'Mugs & Drinkware',
    category: 'household',
    label: 'Plastic household',
    image: 'images/cup.png',
    imageAlt: 'Plastic household baskets and storage trays',
    tag: 'Keep it tidy'
  },
  {
    name: 'Traditional Earrings Collection',
    category: 'fancy',
    label: 'Fancy accessories',
    image: 'images/jimikki.jpg',
    imageAlt: 'A collection of colourful traditional earrings',
    tag: 'Customer favourite'
  },
  {
    name: 'Fancy Earrings Assortment',
    category: 'fancy',
    label: 'Fancy accessories',
    image: 'images/fancy-earrings-assortment.jpg',
    imageAlt: 'A variety of fancy earrings in different styles',
    tag: 'Lovely little details'
  },
  {
    name: 'Party Wear Earrings',
    category: 'fancy',
    label: 'Fancy accessories',
    image: 'images/traditional-earrings.png',
    imageAlt: 'Decorative silver and colourful earrings',
    tag: 'Giftable'
  }
];

const productGrid = document.querySelector('#product-grid');
const productSearch = document.querySelector('#product-search');
const emptyState = document.querySelector('#empty-state');
let activeCategory = 'all';

function createWhatsAppLink(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

function renderProducts() {
  const query = productSearch.value.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const searchableText = `${product.name} ${product.label}`.toLowerCase();
    return matchesCategory && searchableText.includes(query);
  });

  productGrid.innerHTML = visibleProducts.map((product, index) => `
    <article class="product-card" style="animation-delay: ${Math.min(index * 35, 210)}ms">
      <div class="product-image-wrap">
        <button
          class="image-zoom"
          type="button"
          data-image-src="${product.image}"
          data-image-alt="${product.imageAlt}"
          aria-label="Zoom in on ${product.name}"
        >
          <img
            class="product-image"
            src="${product.image}"
            alt="${product.imageAlt}"
            loading="lazy"
          >
        </button>
        <span class="product-badge">${product.tag}</span>
      </div>
      <div class="product-info">
        <p class="product-category">${product.label}</p>
        <h3 class="product-name">${product.name}</h3>
        <a
          class="details-button"
          href="${createWhatsAppLink(`Hi! I’d like to know more about ${product.name}.`)}"
          target="_blank"
          rel="noopener"
        >View details <span>↗</span></a>
      </div>
    </article>
  `).join('');

  emptyState.hidden = visibleProducts.length > 0;
}

document.querySelectorAll('.filter').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.filter.active').classList.remove('active');
    button.classList.add('active');
    activeCategory = button.dataset.filter;
    renderProducts();
  });
});

productSearch.addEventListener('input', renderProducts);

const imageDialog = document.querySelector('#image-dialog');
const zoomedImage = document.querySelector('#zoomed-image');

productGrid.addEventListener('click', (event) => {
  const zoomButton = event.target.closest('.image-zoom');
  if (!zoomButton) return;

  zoomedImage.src = zoomButton.dataset.imageSrc;
  zoomedImage.alt = zoomButton.dataset.imageAlt;
  imageDialog.showModal();
});

imageDialog.addEventListener('click', (event) => {
  if (event.target === imageDialog) imageDialog.close();
});

const menuButton = document.querySelector('.menu-toggle');
const navigationLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = navigationLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

navigationLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigationLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

const contactForm = document.querySelector('#contact-form');
const formError = document.querySelector('#form-error');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formError.textContent = '';

  const formData = new FormData(contactForm);
  const name = String(formData.get('name') || '').trim();
  const phone = String(formData.get('phone') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const message = String(formData.get('message') || '').trim();
  const phoneDigits = phone.replace(/\D/g, '');

  if (name.length < 2) {
    formError.textContent = 'Please enter your name (at least 2 characters).';
    contactForm.elements.name.focus();
    return;
  }

  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    formError.textContent = 'Please enter a valid phone number.';
    contactForm.elements.phone.focus();
    return;
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formError.textContent = 'Please enter a valid email address or leave it blank.';
    contactForm.elements.email.focus();
    return;
  }

  if (message.length < 5) {
    formError.textContent = 'Please add a little more detail to your message.';
    contactForm.elements.message.focus();
    return;
  }

  const whatsappMessage = [
    'Hello Bhavithra Plastic & Fancy Items!',
    `Name: ${name}`,
    `Phone: ${phone}`,
    email ? `Email: ${email}` : '',
    `Message: ${message}`
  ].filter(Boolean).join('\n');

  window.open(createWhatsAppLink(whatsappMessage), '_blank', 'noopener');
});

const backToTopButton = document.querySelector('#back-top');

window.addEventListener('scroll', () => {
  backToTopButton.classList.toggle('visible', window.scrollY > 450);
}, { passive: true });

backToTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelector('#year').textContent = new Date().getFullYear();
renderProducts();



