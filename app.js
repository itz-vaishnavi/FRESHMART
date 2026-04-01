// ── DATA ──────────────────────────────────────────────────────────────────────
const products = [
  { id: 1,  name: "Organic Apples",    category: "Fruits",     price: 329,  unit: "per kg",     image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400" },
  { id: 2,  name: "Bananas",           category: "Fruits",     price: 49,   unit: "per dozen",  image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400" },
  { id: 3,  name: "Strawberries",      category: "Fruits",     price: 199,  unit: "per punnet", image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400" },
  { id: 4,  name: "Mango",             category: "Fruits",     price: 149,  unit: "per kg",     image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400" },
  { id: 5,  name: "Watermelon",        category: "Fruits",     price: 89,   unit: "per piece",  image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400" },
  { id: 6,  name: "Grapes",            category: "Fruits",     price: 179,  unit: "per kg",     image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400" },
  { id: 7,  name: "Broccoli",          category: "Vegetables", price: 89,   unit: "per head",   image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400" },
  { id: 8,  name: "Carrots",           category: "Vegetables", price: 59,   unit: "per bag",    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400" },
  { id: 9,  name: "Spinach",           category: "Vegetables", price: 49,   unit: "per bag",    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400" },
  { id: 10, name: "Tomatoes",          category: "Vegetables", price: 69,   unit: "per kg",     image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400" },
  { id: 11, name: "Onions",            category: "Vegetables", price: 45,   unit: "per kg",     image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=400" },
  { id: 12, name: "Bell Peppers",      category: "Vegetables", price: 99,   unit: "per pack",   image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400" },
  { id: 13, name: "Whole Milk",        category: "Dairy",      price: 68,   unit: "per litre",  image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400" },
  { id: 14, name: "Cheddar Cheese",    category: "Dairy",      price: 349,  unit: "per block",  image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400" },
  { id: 15, name: "Greek Yogurt",      category: "Dairy",      price: 120,  unit: "per cup",    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400" },
  { id: 16, name: "Butter",            category: "Dairy",      price: 55,   unit: "per pack",   image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400" },
  { id: 17, name: "Sourdough Bread",   category: "Bakery",     price: 180,  unit: "per loaf",   image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400" },
  { id: 18, name: "Bagels",            category: "Bakery",     price: 149,  unit: "pack of 6",  image: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=400" },
  { id: 19, name: "Croissant",         category: "Bakery",     price: 89,   unit: "per piece",  image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400" },
  { id: 20, name: "Chicken Breast",    category: "Meat",       price: 299,  unit: "per kg",     image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400" },
  { id: 21, name: "Mutton",            category: "Meat",       price: 699,  unit: "per kg",     image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400" },
  { id: 22, name: "Salmon Fillet",     category: "Seafood",    price: 799,  unit: "per kg",     image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400" },
  { id: 23, name: "Prawns",            category: "Seafood",    price: 499,  unit: "per kg",     image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400" },
  { id: 24, name: "Pasta",             category: "Pantry",     price: 79,   unit: "per pack",   image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400" },
  { id: 25, name: "Olive Oil",         category: "Pantry",     price: 599,  unit: "per bottle", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400" },
  { id: 26, name: "Basmati Rice",      category: "Pantry",     price: 189,  unit: "per kg",     image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400" },
  { id: 27, name: "Orange Juice",      category: "Beverages",  price: 129,  unit: "per carton", image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400" },
  { id: 28, name: "Coconut Water",     category: "Beverages",  price: 59,   unit: "per can",    image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=400" },
  { id: 29, name: "Green Tea",         category: "Beverages",  price: 249,  unit: "per box",    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400" },
];

const categoryEmojis = { Fruits:"🍎", Vegetables:"🥦", Dairy:"🥛", Bakery:"🍞", Meat:"🥩", Seafood:"🐟", Pantry:"🫙", Beverages:"🧃" };
const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400",
  "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1400",
  "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1400",
  "https://images.unsplash.com/photo-1506617420156-8e4536971650?w=1400",
];
const FREE_DELIVERY_THRESHOLD = 999;
const DELIVERY_CHARGE = 49;

// ── STATE ─────────────────────────────────────────────────────────────────────
let cart = [];
let activeCategory = "All";
let wishlist = [];
let currentUser = null;       // { firstName, lastName, email, phone, address, orders:[] }
let users = [];               // in-memory user store
let lastOrder = null;

// ── UTILS ─────────────────────────────────────────────────────────────────────
function rupee(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

function getTotal() {
  return cart.reduce((s, i) => s + i.price * i.quantity, 0);
}

function getDelivery() {
  return getTotal() >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
}

function updateCartBadge() {
  const count = cart.reduce((s, i) => s + i.quantity, 0);
  document.getElementById('cartBadge').textContent = count;
}

function updateNavUser() {
  const el = document.getElementById('navUser');
  if (currentUser) {
    el.innerHTML = `<div class="user-chip" onclick="showPage('profile')">👤 ${currentUser.firstName}</div>`;
  } else {
    el.innerHTML = `<a href="#" onclick="showPage('login')">Sign In</a>`;
  }
}

// ── NAVIGATION ────────────────────────────────────────────────────────────────
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.getElementById('page-' + name).classList.remove('hidden');

  // Hide navbar & footer on login page
  if (name === 'login') {
    document.body.classList.add('auth-page');
  } else {
    document.body.classList.remove('auth-page');
  }

  if (name === 'shop')         renderShop();
  if (name === 'cart')         renderCart();
  if (name === 'checkout')     renderCheckoutSummary();
  if (name === 'confirmation') renderConfirmation();
  if (name === 'profile')      renderProfile();
  window.scrollTo(0, 0);
}

// ── AUTH TAB SWITCHER ─────────────────────────────────────────────────────────
function switchAuthTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('authLoginForm').classList.toggle('hidden', !isLogin);
  document.getElementById('authRegisterForm').classList.toggle('hidden', isLogin);
  document.getElementById('tabLoginBtn').classList.toggle('active', isLogin);
  document.getElementById('tabRegisterBtn').classList.toggle('active', !isLogin);
}

// ── PASSWORD TOGGLE ───────────────────────────────────────────────────────────
function togglePw(inputId, btn) {
  const input = document.getElementById(inputId);
  const isText = input.type === 'text';
  input.type = isText ? 'password' : 'text';
  btn.textContent = isText ? '👁' : '🙈';
}

// ── PASSWORD STRENGTH ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const pwInput = document.getElementById('regPassword');
  const bar = document.getElementById('pwStrength');
  if (pwInput && bar) {
    pwInput.addEventListener('input', () => {
      const v = pwInput.value;
      bar.className = 'pw-strength';
      if (!v) return;
      const strong = v.length >= 8 && /[A-Z]/.test(v) && /\d/.test(v);
      const medium = v.length >= 6;
      if (strong) bar.classList.add('strong');
      else if (medium) bar.classList.add('medium');
      else bar.classList.add('weak');
    });
  }
});

// ── HERO SLIDESHOW ────────────────────────────────────────────────────────────
function initHeroSlides() {
  const container = document.getElementById('heroSlides');
  container.innerHTML = HERO_IMAGES.map((src, i) =>
    `<div class="hero-slide ${i === 0 ? 'active' : ''}" style="background-image:url('${src}')"></div>`
  ).join('');
  let idx = 0;
  setInterval(() => {
    const slides = container.querySelectorAll('.hero-slide');
    slides[idx].classList.remove('active');
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add('active');
  }, 4000);
}

// ── AUTH ──────────────────────────────────────────────────────────────────────
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPassword').value;
  const user  = users.find(u => u.email === email && u.password === pass);
  const errEl = document.getElementById('loginError');
  if (!user) {
    errEl.classList.remove('hidden');
    document.getElementById('loginPassword').value = '';
    return;
  }
  errEl.classList.add('hidden');
  currentUser = user;
  updateNavUser();
  showPage('home');
}

function handleRegister(e) {
  e.preventDefault();
  const email = document.getElementById('regEmail').value.trim();
  const errEl = document.getElementById('regError');
  if (users.find(u => u.email === email)) {
    errEl.textContent = 'Email already registered.';
    errEl.classList.remove('hidden');
    return;
  }
  const newUser = {
    firstName: document.getElementById('regFirst').value.trim(),
    lastName:  document.getElementById('regLast').value.trim(),
    email,
    phone:     document.getElementById('regPhone').value.trim(),
    password:  document.getElementById('regPassword').value,
    address:   '',
    orders:    [],
  };
  users.push(newUser);
  currentUser = newUser;
  errEl.classList.add('hidden');
  updateNavUser();
  showPage('home');
}

function handleLogout() {
  currentUser = null;
  updateNavUser();
  showPage('login');
}

// ── CART ──────────────────────────────────────────────────────────────────────
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) existing.quantity++;
  else cart.push({ ...product, quantity: 1 });
  updateCartBadge();
  // Only re-render the page that's currently visible
  const shopVisible = !document.getElementById('page-shop').classList.contains('hidden');
  const homeVisible = !document.getElementById('page-home').classList.contains('hidden');
  if (shopVisible) renderShop();
  if (homeVisible) renderFeatured();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartBadge();
  renderCart();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity < 1) return removeFromCart(id);
  updateCartBadge();
  renderCart();
}

// ── WISHLIST ──────────────────────────────────────────────────────────────────
function toggleWishlist(id) {
  if (!currentUser) { showPage('login'); return; }
  const idx = wishlist.indexOf(id);
  if (idx === -1) wishlist.push(id);
  else wishlist.splice(idx, 1);
  const shopVisible = !document.getElementById('page-shop').classList.contains('hidden');
  const homeVisible = !document.getElementById('page-home').classList.contains('hidden');
  if (shopVisible) renderShop();
  if (homeVisible) renderFeatured();
}

// ── PRODUCT CARD HTML ─────────────────────────────────────────────────────────
function productCardHTML(p) {
  const inCart = cart.find(i => i.id === p.id);
  const inWish = wishlist.includes(p.id);
  return `
    <div class="product-card">
      <img src="${p.image}" alt="${p.name}" loading="lazy" />
      <button class="wishlist-btn" onclick="toggleWishlist(${p.id})" title="Wishlist">
        ${inWish ? '❤️' : '🤍'}
      </button>
      <div class="product-body">
        <span class="product-category">${p.category}</span>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-footer">
          <div>
            <span class="product-price">${rupee(p.price)}</span>
            <span class="product-unit"> ${p.unit}</span>
          </div>
          <button class="add-btn ${inCart ? 'in-cart' : ''}" onclick="addToCart(${p.id})">
            ${inCart ? `✓ (${inCart.quantity})` : 'Add'}
          </button>
        </div>
      </div>
    </div>`;
}

// ── HOME ──────────────────────────────────────────────────────────────────────
function renderHome() {
  // Category grid
  const cats = [...new Set(products.map(p => p.category))];
  document.getElementById('homeCategoryGrid').innerHTML = cats.map(cat => `
    <button class="cat-card" onclick="filterCategory('${cat}')">
      <span>${categoryEmojis[cat] || '🛒'}</span>
      <p>${cat}</p>
    </button>
  `).join('');
  renderFeatured();
}

function renderFeatured() {
  const featured = products.slice(0, 8);
  document.getElementById('featuredGrid').innerHTML = featured.map(productCardHTML).join('');
}

// ── SHOP ──────────────────────────────────────────────────────────────────────
function filterCategory(cat) {
  activeCategory = cat;
  showPage('shop');
}

function handleSearch() {
  activeCategory = 'All';
  // Show/hide clear button
  const val = document.getElementById('searchInput').value;
  document.getElementById('searchClear').style.display = val ? 'flex' : 'none';
  // Make sure shop page is visible, then render with current search term
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.getElementById('page-shop').classList.remove('hidden');
  renderShop();
  window.scrollTo(0, 0);
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  document.getElementById('searchClear').style.display = 'none';
  activeCategory = 'All';
  renderShop();
}

function renderShop() {
  const search   = document.getElementById('searchInput').value.trim().toLowerCase();
  const maxPrice = parseInt(document.getElementById('priceRange')?.value || 9999);
  document.getElementById('priceLabel').textContent = rupee(maxPrice);

  const cats = ['All', ...new Set(products.map(p => p.category))];
  document.getElementById('categoryList').innerHTML = cats.map(cat => `
    <button class="cat-btn ${activeCategory === cat ? 'active' : ''}"
      onclick="activeCategory='${cat}'; renderShop()">
      ${cat}
    </button>
  `).join('');

  let filtered = products;
  if (activeCategory !== 'All') filtered = filtered.filter(p => p.category === activeCategory);
  if (search) filtered = filtered.filter(p =>
    p.name.toLowerCase().includes(search) || p.category.toLowerCase().includes(search)
  );
  filtered = filtered.filter(p => p.price <= maxPrice);

  if (search) {
    document.getElementById('shopTitle').textContent = `Results for "${search}"`;
  } else if (activeCategory !== 'All') {
    document.getElementById('shopTitle').textContent = activeCategory;
  } else {
    document.getElementById('shopTitle').textContent = 'All Products';
  }
  document.getElementById('shopCount').textContent = `${filtered.length} item${filtered.length !== 1 ? 's' : ''}`;

  if (filtered.length === 0) {
    document.getElementById('productGrid').innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:3rem">
        <p style="font-size:3rem">🔍</p>
        <p style="color:#888;margin-top:.5rem">No products found for "<strong>${search}</strong>"</p>
        <button onclick="clearSearch()" style="margin-top:1rem;padding:.5rem 1.5rem;background:var(--green);color:#fff;border-radius:20px;border:none;cursor:pointer;font-weight:600">Clear Search</button>
      </div>`;
  } else {
    document.getElementById('productGrid').innerHTML = filtered.map(productCardHTML).join('');
  }
}

// ── CART ──────────────────────────────────────────────────────────────────────
function renderCart() {
  const container = document.getElementById('page-cart').querySelector('.cart-container');

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <span>🛒</span>
        <h2>Your cart is empty</h2>
        <button class="hero-btn" onclick="showPage('shop')">Start Shopping</button>
      </div>`;
    return;
  }

  // Restore layout if it was replaced
  if (!document.getElementById('cartItems')) {
    container.innerHTML = `
      <h2>Your Cart</h2>
      <div class="cart-layout">
        <div id="cartItems" class="cart-items"></div>
        <div class="cart-summary" id="cartSummary"></div>
      </div>`;
  }

  const total    = getTotal();
  const delivery = getDelivery();

  document.getElementById('cartItems').innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${rupee(item.price)} ${item.unit}</p>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
        <span class="qty-num">${item.quantity}</span>
        <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
      </div>
      <span class="cart-subtotal">${rupee(item.price * item.quantity)}</span>
      <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join('');

  document.getElementById('cartSummary').innerHTML = `
    <h3>Order Summary</h3>
    <div class="summary-row"><span>Subtotal</span><span>${rupee(total)}</span></div>
    <div class="summary-row"><span>Delivery</span>
      <span style="color:${delivery === 0 ? '#52b788' : 'inherit'}">${delivery === 0 ? 'Free' : rupee(delivery)}</span>
    </div>
    <div class="summary-row total"><span>Total</span><span>${rupee(total + delivery)}</span></div>
    ${total < FREE_DELIVERY_THRESHOLD ? `<p class="free-delivery-note">Add ${rupee(FREE_DELIVERY_THRESHOLD - total)} more for free delivery</p>` : ''}
    <button class="checkout-btn" onclick="showPage('checkout')">Proceed to Checkout</button>
  `;
}

// ── CHECKOUT ──────────────────────────────────────────────────────────────────
function renderCheckoutSummary() {
  const total    = getTotal();
  const delivery = getDelivery();

  // Pre-fill if logged in
  if (currentUser) {
    document.getElementById('fname').value    = `${currentUser.firstName} ${currentUser.lastName}`;
    document.getElementById('femail').value   = currentUser.email;
    document.getElementById('faddress').value = currentUser.address || '';
  }

  document.getElementById('checkoutSummary').innerHTML = `
    <h3>Order Summary</h3>
    ${cart.map(i => `
      <div class="summary-row">
        <span>${i.name} × ${i.quantity}</span>
        <span>${rupee(i.price * i.quantity)}</span>
      </div>`).join('')}
    <div class="divider"></div>
    <div class="summary-row"><span>Subtotal</span><span>${rupee(total)}</span></div>
    <div class="summary-row"><span>Delivery</span><span>${delivery === 0 ? 'Free' : rupee(delivery)}</span></div>
    <div class="summary-row total"><span>Total</span><span>${rupee(total + delivery)}</span></div>
  `;
  document.getElementById('placeOrderBtn').textContent = `Place Order · ${rupee(total + delivery)}`;
}

function placeOrder(e) {
  e.preventDefault();
  const btn = document.getElementById('placeOrderBtn');
  btn.disabled = true;
  btn.textContent = 'Placing Order...';

  setTimeout(() => {
    lastOrder = {
      id:    Date.now(),
      name:  document.getElementById('fname').value,
      email: document.getElementById('femail').value,
      total: getTotal() + getDelivery(),
      items: [...cart],
      date:  new Date().toLocaleDateString('en-IN'),
      status: 'Confirmed',
    };
    if (currentUser) currentUser.orders.unshift(lastOrder);
    cart = [];
    updateCartBadge();
    document.getElementById('checkoutForm').reset();
    btn.disabled = false;
    showPage('confirmation');
  }, 900);
}

// ── CONFIRMATION ──────────────────────────────────────────────────────────────
function renderConfirmation() {
  if (!lastOrder) return;
  document.getElementById('confirmMsg').innerHTML =
    `Thank you, <strong>${lastOrder.name}</strong>. Your order has been placed.`;
  document.getElementById('confirmDetails').innerHTML = `
    <div class="confirm-detail"><span>Order ID</span><span>#${lastOrder.id}</span></div>
    <div class="confirm-detail"><span>Items</span><span>${lastOrder.items.length}</span></div>
    <div class="confirm-detail"><span>Total</span><span style="color:var(--green);font-weight:700">${rupee(lastOrder.total)}</span></div>
    <div class="confirm-detail"><span>Status</span><span style="color:#52b788;font-weight:600">${lastOrder.status}</span></div>
  `;
}

// ── PROFILE ───────────────────────────────────────────────────────────────────
function renderProfile() {
  if (!currentUser) { showPage('login'); return; }
  const initials = currentUser.firstName[0] + currentUser.lastName[0];
  document.getElementById('profileAvatar').textContent = initials.toUpperCase();
  document.getElementById('profileName').textContent   = `${currentUser.firstName} ${currentUser.lastName}`;
  document.getElementById('profileEmail').textContent  = currentUser.email;
  document.getElementById('settingName').value    = `${currentUser.firstName} ${currentUser.lastName}`;
  document.getElementById('settingPhone').value   = currentUser.phone || '';
  document.getElementById('settingAddress').value = currentUser.address || '';
  renderOrderHistory();
  renderWishlistGrid();
}

function renderOrderHistory() {
  const el = document.getElementById('orderHistory');
  if (!currentUser.orders.length) {
    el.innerHTML = '<p style="color:#888">No orders yet. Start shopping!</p>';
    return;
  }
  el.innerHTML = currentUser.orders.map(o => `
    <div class="order-card">
      <div>
        <p class="order-id">Order #${o.id}</p>
        <p style="font-size:.85rem;color:#888">${o.date} · ${o.items.length} items</p>
      </div>
      <div style="text-align:right">
        <p style="font-weight:700;color:var(--green)">${rupee(o.total)}</p>
        <span class="order-status">${o.status}</span>
      </div>
    </div>
  `).join('');
}

function renderWishlistGrid() {
  const el = document.getElementById('wishlistGrid');
  const items = products.filter(p => wishlist.includes(p.id));
  el.innerHTML = items.length
    ? items.map(productCardHTML).join('')
    : '<p style="color:#888">Your wishlist is empty.</p>';
}

function switchProfileTab(tab, btn) {
  document.querySelectorAll('.profile-tab').forEach(t => t.classList.add('hidden'));
  document.querySelectorAll('.profile-nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.remove('hidden');
  btn.classList.add('active');
  if (tab === 'wishlist') renderWishlistGrid();
}

function saveSettings(e) {
  e.preventDefault();
  const parts = document.getElementById('settingName').value.trim().split(' ');
  currentUser.firstName = parts[0] || currentUser.firstName;
  currentUser.lastName  = parts.slice(1).join(' ') || currentUser.lastName;
  currentUser.phone     = document.getElementById('settingPhone').value;
  currentUser.address   = document.getElementById('settingAddress').value;
  updateNavUser();
  alert('Settings saved!');
}

// ── INIT ──────────────────────────────────────────────────────────────────────
initHeroSlides();
renderHome();
updateNavUser();
showPage('login'); // always start at login
