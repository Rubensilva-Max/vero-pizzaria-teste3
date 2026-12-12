
// ==========================================
// VERO NAPOLI — SCRIPT PRINCIPAL
// ==========================================

// Configure o WhatsApp real antes de publicar.
const WHATSAPP_NUMBER = '5500000000000';

// ==========================================
// CARDÁPIO
// ==========================================

const products = [
  {
    id: 1,
    name: 'Margherita',
    category: 'CLASSICA',
    tag: 'LA CLASSICA',
    price: 49,
    desc: 'Tomate italiano, fior di latte, manjericão fresco e azeite extravirgem.',
    image: 'assets/pizza-margherita.jpg'
  },
  {
    id: 2,
    name: 'Diavola',
    category: 'PICcante',
    tag: 'IL CARATTERE',
    price: 56,
    desc: 'Salame picante, mozzarella cremosa, mel apimentado e manjericão.',
    image: 'assets/pizza-diavola.jpg'
  },
  {
    id: 3,
    name: 'Quattro Formaggi',
    category: 'CREMOSA',
    tag: 'LA CREMOSA',
    price: 58,
    desc: 'Mozzarella, gorgonzola, parmesão e provolone em harmonia.',
    image: 'assets/pizza-quattro-formaggi.jpg'
  },
  {
    id: 4,
    name: 'Prosciutto',
    category: 'DELLA CASA',
    tag: 'DELLA CASA',
    price: 62,
    desc: 'Presunto tipo Parma, rúcula fresca, parmesão e toque cítrico.',
    image: 'assets/pizza-prosciutto.jpg'
  },
  {
    id: 5,
    name: 'Marinara',
    category: 'TRADIZIONE',
    tag: 'TRADIZIONE',
    price: 44,
    desc: 'Tomate, alho, orégano selvagem e azeite extravirgem.',
    image: 'assets/pizza-margherita.jpg'
  },
  {
    id: 6,
    name: 'Nutella & Fragola',
    category: 'DOLCI',
    tag: 'DOLCI',
    price: 42,
    desc: 'Creme de avelã, morangos frescos e açúcar delicado.',
    image: ''
  }
];

// ==========================================
// CONFIGURAÇÕES
// ==========================================

const money = n => n.toLocaleString('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

const featuredProducts = products.slice(0, 4);

let cart = [];
let slide = 0;

const $ = s => document.querySelector(s);

// ==========================================
// NOTIFICAÇÕES
// ==========================================

function toast(msg = 'Adicionado à sacola ✓') {
  const t = $('#toast');

  t.textContent = msg;
  t.classList.add('show');

  setTimeout(() => {
    t.classList.remove('show');
  }, 1800);
}

// ==========================================
// CARROSSEL DE SABORES
// ==========================================

function setSlide(i) {
  slide = (i + featuredProducts.length) % featuredProducts.length;

  const p = featuredProducts[slide];

  $('#featured-img').src = p.image;
  $('#featured-img').alt = 'Pizza ' + p.name;

  $('#featured-kicker').textContent = p.tag + ' · 35 CM';
  $('#featured-name').textContent = p.name;
  $('#featured-desc').textContent = p.desc;
  $('#featured-price').textContent = money(p.price);

  $('#slide-index').textContent =
    String(slide + 1).padStart(2, '0') +
    ' / 0' + featuredProducts.length;

  document.querySelectorAll('.flavor').forEach((b, n) => {
    b.classList.toggle('active', n === slide);
  });

  $('#featured-img').animate(
    [
      { opacity: 0.25, transform: 'scale(.94)' },
      { opacity: 1, transform: 'scale(1)' }
    ],
    { duration: 350 }
  );
}

// ==========================================
// SACOLA
// ==========================================

function addItem(p) {
  const found = cart.find(x => x.id === p.id);

  if (found) {
    found.qty++;
  } else {
    cart.push({ ...p, qty: 1 });
  }

  renderCart();
  toast();
}

function renderMenu() {
  const grid = $('#menu-grid');

  grid.innerHTML = products.map(p => `
    <article class="menu-card">

      ${p.image ? `
        <div class="menu-card-image">
          <img
            src="${p.image}"
            alt="Pizza ${p.name}"
            loading="lazy"
          >
        </div>
      ` : ''}

      <div class="menu-card-info">

        <span class="menu-card-tag">${p.tag}</span>

        <h3>${p.name}</h3>

        <p>${p.desc}</p>

        <div class="menu-card-bottom">

          <b>${money(p.price)}</b>

          <button class="add-card" data-add="${p.id}">
            + ADICIONAR
          </button>

        </div>
      </div>
    </article>
  `).join('');
}

function renderCart() {
  const total = cart.reduce(
    (s, p) => s + p.price * p.qty, 0
  );

  const count = cart.reduce(
    (s, p) => s + p.qty, 0
  );

  $('#cart-count').textContent = count;
  $('#dock-count').textContent = count;
  $('#cart-total').textContent = money(total);

  $('#cart-lines').innerHTML = cart.length
    ? cart.map(p => `
      <div class="cart-line">

        <div>
          <strong>${p.name}</strong>
          <small>${money(p.price)} cada</small>
        </div>

        <div class="qty">

          <button data-minus="${p.id}">−</button>

          <b>${p.qty}</b>

          <button data-plus="${p.id}">+</button>

        </div>
      </div>
    `).join('')
    : `
      <div class="cart-empty">
        Sua sacola está vazia.
        <small>Escolha um sabor para começar.</small>
        <button id="back-menu">VER MAIS SABORES</button>
      </div>
    `;
}

function openCart() {
  $('#cart-overlay').classList.add('open');
  $('#cart-modal').classList.add('open');

  $('#cart-modal').setAttribute('aria-hidden', 'false');

  document.body.style.overflow = 'hidden';
}

function closeCart() {
  $('#cart-overlay').classList.remove('open');
  $('#cart-modal').classList.remove('open');

  $('#cart-modal').setAttribute('aria-hidden', 'true');

  document.body.style.overflow = '';
}

// ==========================================
// EVENTOS DO CARROSSEL
// ==========================================

$('#prev-slide').addEventListener('click', () => {
  setSlide(slide - 1);
});

$('#next-slide').addEventListener('click', () => {
  setSlide(slide + 1);
});

document.querySelectorAll('.flavor').forEach(b => {
  b.addEventListener('click', () => {
    setSlide(Number(b.dataset.slide));
  });
});

$('#featured-add').addEventListener('click', () => {
  addItem(products[slide]);
});

// ==========================================
// EVENTOS DO CARDÁPIO
// ==========================================

$('#menu-grid').addEventListener('click', e => {
  const b = e.target.closest('[data-add]');

  if (b) {
    addItem(
      products.find(p => p.id === Number(b.dataset.add))
    );
  }
});

// ==========================================
// ABRIR E FECHAR SACOLA
// ==========================================

$('#open-cart').addEventListener('click', openCart);
$('#dock-cart').addEventListener('click', openCart);
$('#close-cart').addEventListener('click', closeCart);
$('#cart-overlay').addEventListener('click', closeCart);

$('#cart-lines').addEventListener('click', e => {

  if (e.target.id === 'back-menu') {
    closeCart();

    $('#cardapio').scrollIntoView({
      behavior: 'smooth'
    });

    return;
  }

  const plus = e.target.closest('[data-plus]');
  const minus = e.target.closest('[data-minus]');

  if (plus) {
    cart.find(p => p.id === +plus.dataset.plus).qty++;
  }

  if (minus) {
    const p = cart.find(p => p.id === +minus.dataset.minus);

    p.qty--;

    if (p.qty < 1) {
      cart = cart.filter(x => x.id !== p.id);
    }
  }

  renderCart();
});

// ==========================================
// FINALIZAR PEDIDO PELO WHATSAPP
// ==========================================

$('#checkout').addEventListener('click', () => {

  if (!cart.length) {
    toast('Sua sacola está vazia');
    return;
  }

  if (WHATSAPP_NUMBER === '5500000000000') {
    toast('Configure o WhatsApp no script.js');
    return;
  }

  const total = cart.reduce(
    (s, p) => s + p.price * p.qty, 0
  );

  const msg =
    'Olá! Quero fazer um pedido na Vero Napoli:\n\n' +
    cart.map(p =>
      `${p.qty}x ${p.name} — ${money(p.price * p.qty)}`
    ).join('\n') +
    '\n\nTotal: ' + money(total);

  window.open(
    'https://wa.me/' +
    WHATSAPP_NUMBER +
    '?text=' +
    encodeURIComponent(msg),
    '_blank'
  );
});

// ==========================================
// CONSTRUTOR DE PIZZA
// ==========================================

const ingredients = [
  { name: 'Calabresa artesanal', price: 6 },
  { name: 'Burrata cremosa', price: 10 },
  { name: 'Tomate confit', price: 4 },
  { name: 'Cogumelos', price: 7 },
  { name: 'Rúcula fresca', price: 3 },
  { name: 'Azeitona preta', price: 3 }
];

let selected = [];

function renderBuilder() {
  const base = 45;

  const total = base + selected.reduce(
    (s, i) => s + i.price, 0
  );

  $('#ingredient-grid').innerHTML = ingredients.map((i, n) => `
    <button class="ingredient-option ${
      selected.includes(i) ? 'selected' : ''
    }" data-ing="${n}">

      <b>${i.name}</b>

      <small>+ ${money(i.price)}</small>

      <i>${selected.includes(i) ? '✓' : '+'}</i>

    </button>
  `).join('');

  $('#recipe-list').textContent =
    'Mussarela + molho da casa' +
    (selected.length
      ? ' + ' + selected.map(i => i.name).join(', ')
      : '');

  $('#builder-total').textContent = money(total);
}

function openBuilder() {
  $('#builder-overlay').classList.add('open');

  document.body.style.overflow = 'hidden';

  renderBuilder();
}

function closeBuilder() {
  $('#builder-overlay').classList.remove('open');

  document.body.style.overflow = '';
}

$('#open-builder').addEventListener('click', openBuilder);
$('#menu-builder').addEventListener('click', openBuilder);
$('#close-builder').addEventListener('click', closeBuilder);

$('#ingredient-grid').addEventListener('click', e => {
  const b = e.target.closest('[data-ing]');

  if (!b) return;

  const ing = ingredients[+b.dataset.ing];

  selected = selected.includes(ing)
    ? selected.filter(x => x !== ing)
    : [...selected, ing];

  renderBuilder();
});

$('#add-custom').addEventListener('click', () => {

  const price = 45 + selected.reduce(
    (s, i) => s + i.price, 0
  );

  addItem({
    id: 1000 + Date.now(),
    name: 'Sua pizza personalizada',
    price,
    desc: selected.map(i => i.name).join(', ') ||
      'Mussarela e molho da casa'
  });

  selected = [];

  closeBuilder();
  openCart();
});

// ==========================================
// NOSSO RITUAL
// ==========================================

const steps = [
  {
    label: '01 — A BASE DE TUDO',
    title: 'A massa',
    text: 'Farinha selecionada, água, sal e fermentação lenta. O tempo faz sua parte para criar uma massa leve, macia e cheia de sabor.',
    image: 'assets/pizza-margherita.jpg'
  },
  {
    label: '02 — O SABOR COMEÇA AQUI',
    title: 'O molho',
    text: 'Tomates maduros, manjericão e um fio de azeite. Um molho simples, preparado para deixar os ingredientes brilharem.',
    image: 'assets/pizza-diavola.jpg'
  },
  {
    label: '03 — O TOQUE FINAL',
    title: 'O forno',
    text: 'Calor intenso e poucos minutos. É quando a borda cresce, o queijo derrete e a pizza ganha sua personalidade.',
    image: 'assets/pizza-quattro-formaggi.jpg'
  }
];

document.querySelectorAll('.ritual-tab').forEach(b => {

  b.addEventListener('click', () => {

    document.querySelectorAll('.ritual-tab').forEach(x => {
      x.classList.remove('active');
    });

    b.classList.add('active');

    const s = steps[+b.dataset.step];

    $('#ritual-label').textContent = s.label;
    $('#ritual-title').textContent = s.title;
    $('#ritual-text').textContent = s.text;
    $('#ritual-img').src = s.image;

  });

});

// ==========================================
// MENU MOBILE
// ==========================================

$('#hamb').addEventListener('click', () => {
  $('.main-nav').classList.toggle('open');
});

document.querySelectorAll('.main-nav a').forEach(a => {

  a.addEventListener('click', () => {
    $('.main-nav').classList.remove('open');
  });

});

// ==========================================
// INICIALIZAÇÃO
// ==========================================

renderMenu();
renderCart();
setSlide(0);
  
