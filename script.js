// ---------- Datos de productos (demo) ----------
// Reemplaza esto con tus productos reales, o cárgalo desde tu backend/CMS.
const PRODUCTS = [
  { id: 'p1', name: 'Audífonos ZyBeat Pro', cat: 'audio', price: 89.99, oldPrice: 119.99, emoji: '🎧', desc: 'Cancelación de ruido activa, 30h de batería y drivers de 40mm.' },
  { id: 'p2', name: 'Bocina ZyWave Mini', cat: 'audio', price: 39.99, emoji: '🔊', desc: 'Bocina portátil resistente al agua IPX6 con graves reforzados.' },
  { id: 'p3', name: 'Laptop ZyCore 14"', cat: 'computo', price: 749.00, emoji: '💻', desc: 'Procesador de 8 núcleos, 16GB RAM, pantalla 2K de 120Hz.' },
  { id: 'p4', name: 'Mini PC ZyCube', cat: 'computo', price: 299.00, oldPrice: 349.00, emoji: '🖥️', desc: 'Mini PC silenciosa para oficina y multimedia, tamaño de bolsillo.' },
  { id: 'p5', name: 'Foco inteligente ZyGlow', cat: 'hogar', price: 14.99, emoji: '💡', desc: '16 millones de colores, control por voz y app.' },
  { id: 'p6', name: 'Enchufe ZySwitch', cat: 'hogar', price: 12.50, emoji: '🔌', desc: 'Enchufe WiFi con monitoreo de consumo eléctrico en tiempo real.' },
  { id: 'p7', name: 'Reloj ZyPulse', cat: 'wearables', price: 129.00, emoji: '⌚', desc: 'Ritmo cardiaco, SpO2 y GPS integrado, 10 días de batería.' },
  { id: 'p8', name: 'Banda ZyFit Lite', cat: 'wearables', price: 34.99, oldPrice: 44.99, emoji: '📟', desc: 'Seguimiento de sueño y actividad, resistente al sudor y la lluvia.' },
];

// ---------- Estado del carrito (en memoria) ----------
let cart = []; // [{id, qty}]

// ---------- Utilidades ----------
const fmt = (n) => `$${n.toFixed(2)}`;
const findProduct = (id) => PRODUCTS.find(p => p.id === id);

function cartTotal() {
  return cart.reduce((sum, item) => {
    const p = findProduct(item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function cartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

// ---------- Render: catálogo ----------
function renderProducts(filter = 'todos') {
  const grid = document.getElementById('productGrid');
  const list = filter === 'todos' ? PRODUCTS : PRODUCTS.filter(p => p.cat === filter);

  grid.innerHTML = list.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-thumb" data-open="${p.id}">${p.emoji}</div>
      <span class="product-cat">${p.cat}</span>
      <h3 class="product-name" data-open="${p.id}">${p.name}</h3>
      <div class="product-price-row">
        <span>
          ${p.oldPrice ? `<span class="product-price-old mono">${fmt(p.oldPrice)}</span>` : ''}
          <span class="product-price mono">${fmt(p.price)}</span>
        </span>
        <button class="add-btn" data-add="${p.id}" aria-label="Agregar ${p.name}">+</button>
      </div>
    </article>
  `).join('');
}

// ---------- Render: carrito ----------
function renderCart() {
  const wrap = document.getElementById('cartItems');
  document.getElementById('cartCount').textContent = cartCount();
  document.getElementById('cartTotal').textContent = fmt(cartTotal());

  if (cart.length === 0) {
    wrap.innerHTML = `<p class="cart-empty">Tu carrito está vacío.</p>`;
    return;
  }

  wrap.innerHTML = cart.map(item => {
    const p = findProduct(item.id);
    if (!p) return '';
    return `
      <div class="cart-item" data-id="${p.id}">
        <div class="cart-item-thumb">${p.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price mono">${fmt(p.price * item.qty)}</div>
          <div class="cart-qty">
            <button class="qty-btn" data-qty="dec" data-id="${p.id}">−</button>
            <span class="mono">${item.qty}</span>
            <button class="qty-btn" data-qty="inc" data-id="${p.id}">+</button>
          </div>
          <button class="remove-btn" data-remove="${p.id}">Eliminar</button>
        </div>
      </div>
    `;
  }).join('');
}

// ---------- Acciones del carrito ----------
function addToCart(id) {
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, qty: 1 });
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  renderCart();
}

// ---------- Drawer del carrito ----------
const cartDrawer = document.getElementById('cartDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');

function openCart() {
  cartDrawer.classList.add('open');
  drawerBackdrop.classList.add('open');
}
function closeCart() {
  cartDrawer.classList.remove('open');
  drawerBackdrop.classList.remove('open');
}

// ---------- Modal de producto ----------
const productModal = document.getElementById('productModal');
const productModalContent = document.getElementById('productModalContent');

function openProductModal(id) {
  const p = findProduct(id);
  if (!p) return;
  productModalContent.innerHTML = `
    <button class="icon-btn modal-close" id="productModalClose" aria-label="Cerrar">✕</button>
    <div class="product-thumb">${p.emoji}</div>
    <span class="product-cat">${p.cat}</span>
    <h3>${p.name}</h3>
    <p class="product-price mono">${fmt(p.price)}</p>
    <p class="product-modal-desc">${p.desc}</p>
    <button class="btn btn-primary btn-block" data-add="${p.id}">Agregar al carrito</button>
  `;
  productModal.classList.add('open');
  document.getElementById('productModalClose').addEventListener('click', closeProductModal);
}

function closeProductModal() {
  productModal.classList.remove('open');
}

// ---------- Checkout ----------
const checkoutModal = document.getElementById('checkoutModal');

function openCheckout() {
  if (cart.length === 0) return;
  document.getElementById('checkoutSummary').textContent =
    `${cartCount()} producto(s) · Total ${fmt(cartTotal())}`;
  checkoutModal.classList.add('open');
}

function closeCheckout() {
  checkoutModal.classList.remove('open');
}

// Estas dos funciones son el punto de conexión con pagos reales.
// Sustituye el contenido por la llamada a tu backend (crear Checkout Session
// de Stripe, o generar la orden de PayPal) — ver README para la guía.
function payWithStripe() {
  alert('Aquí se redirige a Stripe Checkout. Necesitas un backend que cree la sesión de pago (ver README.md).');
}
function payWithPaypal() {
  alert('Aquí se abre el botón/flujo de PayPal. Necesitas configurar tu cuenta de negocio de PayPal (ver README.md).');
}

// ---------- Animación del medidor de carga (hero) ----------
function animateCharge() {
  const fill = document.getElementById('chargeFill');
  const value = document.getElementById('chargeValue');
  let pct = 0;
  const target = 92;
  const step = () => {
    pct += 2;
    if (pct > target) pct = target;
    fill.style.width = pct + '%';
    value.textContent = pct + '%';
    if (pct < target) requestAnimationFrame(() => setTimeout(step, 20));
  };
  step();
}

// ---------- Event listeners ----------
document.addEventListener('click', (e) => {
  const addId = e.target.closest('[data-add]')?.dataset.add;
  const openId = e.target.closest('[data-open]')?.dataset.open;
  const qtyBtn = e.target.closest('[data-qty]');
  const removeId = e.target.closest('[data-remove]')?.dataset.remove;

  if (addId) addToCart(addId);
  if (openId) openProductModal(openId);
  if (qtyBtn) changeQty(qtyBtn.dataset.id, qtyBtn.dataset.qty === 'inc' ? 1 : -1);
  if (removeId) removeFromCart(removeId);
});

document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('drawerBackdrop').addEventListener('click', closeCart);
document.getElementById('checkoutBtn').addEventListener('click', () => { closeCart(); openCheckout(); });
document.getElementById('checkoutClose').addEventListener('click', closeCheckout);
document.getElementById('payStripe').addEventListener('click', payWithStripe);
document.getElementById('payPaypal').addEventListener('click', payWithPaypal);
productModal.addEventListener('click', (e) => { if (e.target === productModal) closeProductModal(); });
checkoutModal.addEventListener('click', (e) => { if (e.target === checkoutModal) closeCheckout(); });

document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('mainNav').classList.toggle('open');
});

document.getElementById('filters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(btn.dataset.cat);
});

// ---------- Inicialización ----------
renderProducts();
renderCart();
animateCharge();
