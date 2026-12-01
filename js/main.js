/* ==================== GAME STORE - MAIN JAVASCRIPT ==================== */

/* ==================== API CONFIGURATION ==================== */
const API_URL = 'http://localhost:5000/api';
// If PRODUCTS isn't defined from products.js, initialize it
if (typeof PRODUCTS === 'undefined') {
  var PRODUCTS = [];
}

async function loadProductsFromAPI() {
  try {
    const response = await fetch(`${API_URL}/products`, { timeout: 3000 });
    const data = await response.json();
    if (data.success && data.data) {
      PRODUCTS = data.data;
      console.log(`Loaded ${PRODUCTS.length} products from backend`);
      return true;
    } else {
      console.log('Using products.js data - API not available');
      return false;
    }
  } catch (error) {
    console.log('Using products.js data - Backend not running');
    return false;
  }
}

/* ==================== CART MANAGEMENT ==================== */
class ShoppingCart {
  constructor() {
    this.items = this.loadFromStorage();
  }

  loadFromStorage() {
    const stored = localStorage.getItem('gamestore-cart');
    return stored ? JSON.parse(stored) : [];
  }

  saveToStorage() {
    localStorage.setItem('gamestore-cart', JSON.stringify(this.items));
    this.updateCartCount();
  }

  addItem(product, quantity = 1) {
    const existing = this.items.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity
      });
    }
    this.saveToStorage();
    showNotification('Added to cart!', 'success');
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.saveToStorage();
  }

  updateQuantity(productId, quantity) {
    const item = this.items.find(item => item.id === productId);
    if (item) {
      item.quantity = quantity;
      if (item.quantity <= 0) {
        this.removeItem(productId);
      } else {
        this.saveToStorage();
      }
    }
  }

  getTotal() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }

  clear() {
    this.items = [];
    this.saveToStorage();
  }

  updateCartCount() {
    const count = this.getItemCount();
    const badge = document.querySelector('.cart-count');
    if (badge) {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  }
}

/* ==================== WISHLIST MANAGEMENT ==================== */
class Wishlist {
  constructor() {
    this.items = this.loadFromStorage();
  }

  loadFromStorage() {
    const stored = localStorage.getItem('gamestore-wishlist');
    return stored ? JSON.parse(stored) : [];
  }

  saveToStorage() {
    localStorage.setItem('gamestore-wishlist', JSON.stringify(this.items));
  }

  addItem(productId) {
    if (!this.items.includes(productId)) {
      this.items.push(productId);
      this.saveToStorage();
    }
  }

  removeItem(productId) {
    this.items = this.items.filter(id => id !== productId);
    this.saveToStorage();
  }

  has(productId) {
    return this.items.includes(productId);
  }
}

/* ==================== GLOBAL INSTANCES ==================== */
const cart = new ShoppingCart();
const wishlist = new Wishlist();

/* ==================== RENDER PRODUCT CARD ==================== */
function renderProductCard(product) {
  const isWishlisted = wishlist.has(product.id);
  const badgeClass = product.badge ? product.badge.toLowerCase().replace(' ', '-') : '';
  const platformEmoji = getPlatformEmoji(product.platform);
  const stars = renderStars(product.rating);

  return `
    <div class="card">
      <div class="card-image">
        <img src="images/products/${product.image}"
             alt="${product.name}"
             onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22250%22 height=%22250%22%3E%3Crect fill=%22%23f8f9fa%22 width=%22250%22 height=%22250%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2214%22 fill=%22%23999%22 text-anchor=%22middle%22 dy=%22.3em%22%3EImage not found%3C/text%3E%3C/svg%3E'">
        ${product.badge ? `<span class="card-badge ${badgeClass}">${product.badge}</span>` : ''}
        ${platformEmoji ? `<div class="card-platform">${platformEmoji}</div>` : ''}
      </div>
      <div class="card-body">
        <h3 class="card-title">${product.name}</h3>
        <div class="card-rating">
          ${stars}
          <small>(${product.rating}/5)</small>
        </div>
        <div class="card-price">
          ${product.oldPrice ? `<span class="card-price-old">${formatPrice(product.oldPrice)}</span>` : ''}
          <span class="card-price-current">${formatPrice(product.price)}</span>
        </div>
        <div class="card-actions">
          <button class="btn-add-cart" onclick="addToCart('${product.id}')">Add to Cart</button>
          <button class="btn-wishlist ${isWishlisted ? 'active' : ''}"
                  onclick="toggleWishlist('${product.id}')"
                  title="Add to wishlist">❤️</button>
        </div>
      </div>
    </div>
  `;
}

/* ==================== RENDER STARS ==================== */
function renderStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    stars += i <= rating ? '<span class="star">★</span>' : '<span class="star empty">☆</span>';
  }
  return stars;
}

/* ==================== GET PLATFORM EMOJI ==================== */
function getPlatformEmoji(platform) {
  const emojis = {
    'PlayStation': 'PS',
    'Xbox': 'XB',
    'Nintendo': 'NS',
    'PC': 'PC'
  };
  return emojis[platform] || '';
}

/* ==================== RENDER PRODUCTS GRID ==================== */
function renderProductsGrid(container, products) {
  if (!container) return;

  if (products.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">[CONSOLE]</div>
        <h2>No products found</h2>
        <p>Try adjusting your filters or search.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = products.map(p => renderProductCard(p)).join('');
  updateWishlistButtons();
}

/* ==================== ADD TO CART ==================== */
function addToCart(productId) {
  const product = getProductById(productId);
  if (product) {
    cart.addItem(product, 1);
  }
}

/* ==================== TOGGLE WISHLIST ==================== */
function toggleWishlist(productId) {
  if (wishlist.has(productId)) {
    wishlist.removeItem(productId);
    showNotification('Removed from wishlist', 'info');
  } else {
    wishlist.addItem(productId);
    showNotification('Added to wishlist!', 'success');
  }
  updateWishlistButtons();
}

/* ==================== UPDATE WISHLIST BUTTONS ==================== */
function updateWishlistButtons() {
  document.querySelectorAll('.btn-wishlist').forEach(btn => {
    const card = btn.closest('.card');
    if (!card) return;

    const productName = card.querySelector('.card-title').textContent;
    const product = PRODUCTS.find(p => p.name === productName);

    if (product && wishlist.has(product.id)) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

/* ==================== RENDER HEADER ==================== */
function renderHeader() {
  const header = document.querySelector('header');
  if (!header) return;

  header.innerHTML = `
    <div class="announcement-bar">
      [SHIP] Free shipping on orders over $100 | Use code GAME10 for 10% off!
    </div>
    <div class="container">
      <div class="header-top">
        <div class="logo">Game Store</div>
        <div class="search-bar">
          <input type="text" id="search-input" placeholder="Search games, consoles, accessories..." onkeyup="handleSearch()">
        </div>
        <div class="header-actions">
          <a href="account.html" title="Account">
            👤 Account
          </a>
          <a href="javascript:void(0)" onclick="showWishlistModal()" title="Wishlist">
            💕 Wishlist
          </a>
          <a href="cart.html" title="Shopping Cart">
            🛒 Cart
            <span class="cart-count" style="display: none;">0</span>
          </a>
        </div>
      </div>
      <nav>
        <a href="index.html">Home</a>
        <a href="playstation.html">PlayStation</a>
        <a href="xbox.html">Xbox</a>
        <a href="nintendo.html">Nintendo</a>
        <a href="pc-gaming.html">PC Gaming</a>
        <a href="accessories.html">Accessories</a>
        <a href="deals.html">Deals</a>
        <a href="pre-owned.html">Pre-Owned</a>
      </nav>
      <div class="hamburger" onclick="toggleMobileMenu()">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  `;

  cart.updateCartCount();
}

/* ==================== RENDER FOOTER ==================== */
function renderFooter() {
  const footer = document.querySelector('footer');
  if (!footer) return;

  footer.innerHTML = `
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <h4>Shop</h4>
          <a href="playstation.html">PlayStation</a>
          <a href="xbox.html">Xbox</a>
          <a href="nintendo.html">Nintendo</a>
          <a href="accessories.html">Accessories</a>
          <a href="deals.html">Deals</a>
          <a href="pre-owned.html">Pre-Owned</a>
        </div>
        <div class="footer-section">
          <h4>Company</h4>
          <a href="about.html">About Us</a>
          <a href="contact.html">Contact</a>
          <a href="store-locator.html">Store Locator</a>
          <a href="rewards.html">Rewards Program</a>
        </div>
        <div class="footer-section">
          <h4>Support</h4>
          <a href="faq.html">FAQ</a>
          <a href="shipping-returns.html">Shipping & Returns</a>
          <a href="trade-in.html">Trade-In Program</a>
        </div>
        <div class="footer-section">
          <h4>Legal</h4>
          <a href="privacy.html">Privacy Policy</a>
          <a href="terms.html">Terms of Service</a>
        </div>
        <div class="footer-section">
          <h4>Contact & Follow</h4>
          <p>Phone: 1-800-GAMESTORE</p>
          <p>Email: support@gamestore.com</p>
          <p>WhatsApp: <a href="https://wa.me/19282742786" target="_blank">+1(928) 274-2786</a></p>
          <div class="social-icons">
            <a href="https://facebook.com/gamestore" class="social-icon" target="_blank" title="Visit Game Store on Facebook">f</a>
            <a href="https://tiktok.com/@gamestore" class="social-icon" target="_blank" title="Follow Game Store on TikTok">TT</a>
            <a href="https://instagram.com/gamestore" class="social-icon" target="_blank" title="Follow Game Store on Instagram">IG</a>
          </div>
          <div class="payment-icons">
            <div class="payment-icon">Visa</div>
            <div class="payment-icon">Mastercard</div>
            <div class="payment-icon">PayPal</div>
            <div class="payment-icon">Apple Pay</div>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2026 Game Store. All rights reserved. | Build with ❤️ for gamers</p>
    </div>
  `;
}

/* ==================== TOGGLE MOBILE MENU ==================== */
function toggleMobileMenu() {
  const nav = document.querySelector('nav');
  const hamburger = document.querySelector('.hamburger');
  if (nav && hamburger) {
    nav.classList.toggle('active');
    hamburger.classList.toggle('active');
  }
}

/* ==================== HANDLE SEARCH ==================== */
function handleSearch() {
  const query = document.getElementById('search-input')?.value || '';
  const results = filterProducts({ search: query });
  const sorted = sortProducts(results, 'newest');

  const container = document.getElementById('products-container');
  if (container) {
    renderProductsGrid(container, sorted);
  }
}

/* ==================== SHOW NOTIFICATION ==================== */
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `alert ${type}`;
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.opacity = '0';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

/* ==================== SHOW WISHLIST MODAL ==================== */
function showWishlistModal() {
  const wishlistProducts = wishlist.items
    .map(id => getProductById(id))
    .filter(p => p);

  if (wishlistProducts.length === 0) {
    showNotification('Your wishlist is empty', 'info');
    return;
  }

  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0,0,0,0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
  `;

  modal.innerHTML = `
    <div style="background: white; border-radius: 8px; padding: 30px; max-width: 500px; width: 90%; max-height: 80vh; overflow-y: auto;">
      <h2 style="margin-bottom: 20px;">My Wishlist (${wishlistProducts.length})</h2>
      <div style="margin-bottom: 20px;">
        ${wishlistProducts.map(p => `
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; border-bottom: 1px solid #ddd;">
            <div>
              <strong>${p.name}</strong><br>
              <span style="color: #ff6b35; font-weight: 600;">${formatPrice(p.price)}</span>
            </div>
            <button onclick="cart.addItem(getProductById('${p.id}')); this.closest('[style*=position]').remove();"
                    style="background: #ff6b35; color: white; padding: 5px 15px; border: none; border-radius: 4px; cursor: pointer;">
              Add to Cart
            </button>
          </div>
        `).join('')}
      </div>
      <button onclick="this.closest('[style*=position]').remove();"
              style="width: 100%; padding: 10px; background: #1a1a2e; color: white; border: none; border-radius: 4px; cursor: pointer;">
        Close
      </button>
    </div>
  `;

  document.body.appendChild(modal);
  modal.onclick = (e) => {
    if (e.target === modal) modal.remove();
  };
}

/* ==================== BACK TO TOP BUTTON ==================== */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ==================== FLOATING WHATSAPP BUTTON ==================== */
function initWhatsAppButton() {
  const btn = document.querySelector('.whatsapp-float');
  if (!btn) return;

  btn.href = 'https://wa.me/19282742786?text=Hi%20Game%20Store,%20I%20need%20help%20with%20my%20order';
  btn.target = '_blank';
}

/* ==================== COUNTDOWN TIMER ==================== */
function initCountdownTimer(endTime = null) {
  const timer = document.querySelector('.countdown');
  if (!timer) return;

  if (!endTime) {
    endTime = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now
  }

  const updateTimer = () => {
    const now = new Date().getTime();
    const distance = endTime - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const items = document.querySelectorAll('.countdown-item');
    if (items.length >= 4) {
      items[0].querySelector('.countdown-number').textContent = String(days).padStart(2, '0');
      items[1].querySelector('.countdown-number').textContent = String(hours).padStart(2, '0');
      items[2].querySelector('.countdown-number').textContent = String(minutes).padStart(2, '0');
      items[3].querySelector('.countdown-number').textContent = String(seconds).padStart(2, '0');
    }

    if (distance < 0) {
      timer.innerHTML = '<p style="text-align: center; color: #ff6b35; font-weight: 600;">Deal ended</p>';
      clearInterval(intervalId);
    }
  };

  updateTimer();
  const intervalId = setInterval(updateTimer, 1000);
}

/* ==================== HERO SLIDER ==================== */
class HeroSlider {
  constructor() {
    this.currentSlide = 0;
    this.slides = document.querySelectorAll('.hero-slide');
    this.dots = document.querySelectorAll('.slider-dot');
    this.autoPlayInterval = null;

    if (this.slides.length === 0) return;

    this.setupControls();
    this.showSlide(0);
    this.startAutoPlay();
  }

  setupControls() {
    document.querySelectorAll('.slider-arrow.prev').forEach(btn => {
      btn.addEventListener('click', () => this.prevSlide());
    });
    document.querySelectorAll('.slider-arrow.next').forEach(btn => {
      btn.addEventListener('click', () => this.nextSlide());
    });

    this.dots.forEach((dot, index) => {
      dot.addEventListener('click', () => this.showSlide(index));
    });
  }

  showSlide(n) {
    this.slides.forEach(slide => slide.classList.remove('active'));
    this.dots.forEach(dot => dot.classList.remove('active'));

    this.currentSlide = (n + this.slides.length) % this.slides.length;
    this.slides[this.currentSlide].classList.add('active');
    this.dots[this.currentSlide].classList.add('active');
  }

  nextSlide() {
    this.showSlide(this.currentSlide + 1);
    this.resetAutoPlay();
  }

  prevSlide() {
    this.showSlide(this.currentSlide - 1);
    this.resetAutoPlay();
  }

  startAutoPlay() {
    this.autoPlayInterval = setInterval(() => {
      this.showSlide(this.currentSlide + 1);
    }, 5000);
  }

  resetAutoPlay() {
    clearInterval(this.autoPlayInterval);
    this.startAutoPlay();
  }
}

/* ==================== CAROUSEL ==================== */
class Carousel {
  constructor(selector) {
    this.container = document.querySelector(selector);
    if (!this.container) return;

    this.setupControls();
  }

  setupControls() {
    const nextBtn = this.container.querySelector('.carousel-arrow.next');
    const prevBtn = this.container.querySelector('.carousel-arrow.prev');
    const carousel = this.container.querySelector('.carousel-container');

    if (!carousel) return;

    const cardWidth = carousel.querySelector('.carousel-card')?.offsetWidth || 250;
    const gap = 20;
    const scrollDistance = cardWidth + gap;

    nextBtn?.addEventListener('click', () => {
      carousel.scrollBy({ left: scrollDistance, behavior: 'smooth' });
    });

    prevBtn?.addEventListener('click', () => {
      carousel.scrollBy({ left: -scrollDistance, behavior: 'smooth' });
    });
  }
}

/* ==================== PLATFORM TILES CLICK ==================== */
function setupPlatformTiles() {
  document.querySelectorAll('.platform-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      const title = tile.querySelector('.platform-tile-title')?.textContent;
      const platformMap = {
        'PlayStation': 'playstation.html',
        'Xbox': 'xbox.html',
        'Nintendo': 'nintendo.html',
        'PC Gaming': 'pc-gaming.html'
      };
      if (platformMap[title]) {
        window.location.href = platformMap[title];
      }
    });
  });
}

/* ==================== FILTER FUNCTIONALITY ==================== */
function setupFilters() {
  const filterSelects = document.querySelectorAll('.filter-group select');
  const sortSelect = document.querySelector('.sort-select');

  const applyFilters = () => {
    const filters = {};
    filterSelects.forEach(select => {
      const value = select.value;
      if (value) {
        const filterType = select.name || select.id;
        filters[filterType] = value;
      }
    });

    let results = filterProducts(filters);
    const sortBy = sortSelect?.value || 'newest';
    results = sortProducts(results, sortBy);

    renderProductsGrid(document.getElementById('products-container'), results);
  };

  filterSelects.forEach(select => {
    select.addEventListener('change', applyFilters);
  });

  if (sortSelect) {
    sortSelect.addEventListener('change', applyFilters);
  }
}

/* ==================== RENDER CART PAGE ==================== */
function renderCartPage() {
  const cartItemsContainer = document.getElementById('cart-items-container');
  if (!cartItemsContainer) return;

  if (cart.items.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">[CART]</div>
        <h2>Your cart is empty</h2>
        <p>Start adding games and accessories!</p>
        <a href="index.html" class="btn-primary" style="display: inline-block; margin-top: 20px;">Continue Shopping</a>
      </div>
    `;
    document.getElementById('cart-summary-container').innerHTML = '';
    return;
  }

  cartItemsContainer.innerHTML = cart.items.map(item => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="images/products/${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-details">
        <h3>${item.name}</h3>
        <p class="cart-item-price">${formatPrice(item.price)}</p>
        <div class="cart-item-quantity">
          <button onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})">-</button>
          <input type="number" value="${item.quantity}" readonly>
          <button onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})">+</button>
        </div>
        <button class="cart-item-remove" onclick="cart.removeItem('${item.id}'); renderCartPage();">Remove</button>
      </div>
      <div style="text-align: right; min-width: 100px;">
        <div style="font-weight: 600; color: #ff6b35; font-size: 18px;">
          ${formatPrice(item.price * item.quantity)}
        </div>
      </div>
    </div>
  `).join('');

  const summary = document.getElementById('cart-summary-container');
  if (summary) {
    summary.innerHTML = `
      <div class="cart-summary">
        <h2>Order Summary</h2>
        <div class="summary-row">
          <span>Subtotal (${cart.getItemCount()} items)</span>
          <span>${formatPrice(cart.getTotal())}</span>
        </div>
        <div class="summary-row">
          <span>Shipping</span>
          <span>FREE</span>
        </div>
        <div class="summary-row">
          <span>Tax</span>
          <span>Calculated at checkout</span>
        </div>
        <div class="summary-row total">
          <span>Total</span>
          <span>${formatPrice(cart.getTotal())}</span>
        </div>
        <a href="checkout.html" class="btn-checkout">Proceed to Checkout</a>
      </div>
    `;
  }
}

/* ==================== UPDATE CART QUANTITY ==================== */
function updateCartQuantity(productId, quantity) {
  if (quantity <= 0) {
    cart.removeItem(productId);
  } else {
    cart.updateQuantity(productId, quantity);
  }
  renderCartPage();
}

/* ==================== RENDER CHECKOUT PAGE ==================== */
function renderCheckoutPage() {
  const orderSummary = document.getElementById('order-summary-container');
  if (!orderSummary) return;

  if (cart.items.length === 0) {
    orderSummary.innerHTML = '<p>No items in cart</p>';
    return;
  }

  orderSummary.innerHTML = `
    <div class="checkout-order-summary">
      <h3>Order Summary</h3>
      ${cart.items.map(item => `
        <div class="checkout-item">
          <span class="checkout-item-name">${item.name}</span>
          <span class="checkout-item-qty">x${item.quantity}</span>
          <span class="checkout-item-price">${formatPrice(item.price * item.quantity)}</span>
        </div>
      `).join('')}
      <div class="checkout-totals">
        <div class="checkout-total-row">
          <span>Subtotal</span>
          <span>${formatPrice(cart.getTotal())}</span>
        </div>
        <div class="checkout-total-row">
          <span>Shipping</span>
          <span>FREE</span>
        </div>
        <div class="checkout-total-row final">
          <span>Total (USD)</span>
          <span>${formatPrice(cart.getTotal())}</span>
        </div>
      </div>
    </div>
  `;
}

/* ==================== HANDLE CHECKOUT FORM ==================== */
function handleCheckoutForm(e) {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);

  const orderDetails = cart.items.map(item =>
    `${item.name} x${item.quantity} = ${formatPrice(item.price * item.quantity)}`
  ).join('\n');

  const message = `
*GAME STORE ORDER*

*Customer Info:*
Name: ${formData.get('name')}
Phone: ${formData.get('phone')}
Email: ${formData.get('email')}
Address: ${formData.get('address')}, ${formData.get('city')}, ${formData.get('country')}
Postal Code: ${formData.get('postal')}

*Payment Method:* ${formData.get('payment-method')}

*Items:*
${orderDetails}

*Total: ${formatPrice(cart.getTotal())} USD*

*Special Requests:*
${formData.get('notes')}

---
Please confirm this order. Thank you!
  `.trim();

  const whatsappUrl = `https://wa.me/19282742786?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');

  cart.clear();
  showNotification('Order sent to WhatsApp! You will receive a confirmation shortly.', 'success');
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 2000);
}

/* ==================== HANDLE TRADE-IN FORM ==================== */
function handleTradeInForm(e) {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);

  const message = `
*GAME STORE TRADE-IN REQUEST*

*Customer Info:*
Name: ${formData.get('name')}
Phone: ${formData.get('phone')}
Email: ${formData.get('email')}

*Trade-In Details:*
Item: ${formData.get('item-type')}
Condition: ${formData.get('condition')}
Serial/Model: ${formData.get('serial')}
Description: ${formData.get('description')}

*Preferred Compensation:*
${formData.get('compensation')}

---
Please contact me with a trade-in quote. Thank you!
  `.trim();

  const whatsappUrl = `https://wa.me/19282742786?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');

  showNotification('Trade-in request sent! We will contact you shortly with an offer.', 'success');
  form.reset();
}

/* ==================== NEWSLETTER SIGNUP ==================== */
function handleNewsletterSignup(e) {
  e.preventDefault();
  const email = e.target.querySelector('input[type="email"]').value;

  if (email) {
    localStorage.setItem('gamestore-newsletter', email);
    showNotification(`${email} added to newsletter!`, 'success');
    e.target.reset();
  }
}

/* ==================== HELPER FUNCTIONS ==================== */
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function filterProducts(filters = {}) {
  return PRODUCTS.filter(product => {
    if (filters.platform && product.platform !== filters.platform) return false;
    if (filters.category && product.category !== filters.category) return false;
    if (filters.brand && product.brand !== filters.brand) return false;
    if (filters.condition && product.condition !== filters.condition) return false;
    if (filters.minPrice && product.price < filters.minPrice) return false;
    if (filters.maxPrice && product.price > filters.maxPrice) return false;
    if (filters.search) {
      const search = filters.search.toLowerCase();
      return product.name.toLowerCase().includes(search) ||
             product.description.toLowerCase().includes(search);
    }
    return true;
  });
}

function sortProducts(products, sortBy = 'newest') {
  const sorted = [...products];
  switch (sortBy) {
    case 'price-low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sorted.sort((a, b) => b.price - a.price);
    case 'popular':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest':
    default:
      return sorted;
  }
}

function formatPrice(price) {
  return '$' + parseFloat(price).toFixed(2);
}

/* ==================== LOAD FEATURED PRODUCTS ==================== */
function loadFeaturedProducts() {
  const container = document.getElementById('featured-products-container');
  if (!container) return;

  const featured = PRODUCTS.filter(p => ['ps5-spiderman2', 'xbox-seriesx', 'switch2-zelda', 'ps5-eldenring'].includes(p.id));
  renderProductsGrid(container, featured);
}

/* ==================== LOAD BEST SELLERS ==================== */
function loadBestSellers() {
  const container = document.getElementById('best-sellers-container');
  if (!container) return;

  const bestSellers = PRODUCTS.slice(0, 4);
  renderProductsGrid(container, bestSellers);
}

/* ==================== LOAD NEW RELEASES ==================== */
function loadNewReleases() {
  const container = document.getElementById('new-releases-container');
  if (!container) return;

  const newReleases = PRODUCTS.filter(p => p.badge === 'New').slice(0, 4);
  renderProductsGrid(container, newReleases);
}

/* ==================== LOAD PRE-OWNED ==================== */
function loadPreOwned() {
  const container = document.getElementById('preowned-container');
  if (!container) return;

  const preowned = PRODUCTS.filter(p => p.condition === 'preowned');
  renderProductsGrid(container, preowned);
}

/* ==================== LOAD PLATFORM PRODUCTS ==================== */
function loadPlatformProducts(platform) {
  const container = document.getElementById('products-container');
  if (!container) return;

  const products = filterProducts({ platform });
  renderProductsGrid(container, products);
}

/* ==================== LOAD CATEGORY PRODUCTS ==================== */
function loadCategoryProducts(category) {
  const container = document.getElementById('products-container');
  if (!container) return;

  const products = filterProducts({ category });
  renderProductsGrid(container, products);
}

/* ==================== LOAD DEALS ==================== */
function loadDeals() {
  const container = document.getElementById('products-container');
  if (!container) return;

  const deals = PRODUCTS.filter(p => p.badge === 'Sale');
  renderProductsGrid(container, deals);
}

/* ==================== RENDER PRODUCT DETAIL PAGE ==================== */
function renderProductDetailPage() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');

  if (!productId) {
    window.location.href = 'index.html';
    return;
  }

  const product = getProductById(productId);
  if (!product) {
    window.location.href = 'index.html';
    return;
  }

  const gallery = document.getElementById('product-gallery');
  const info = document.getElementById('product-info');

  if (gallery) {
    gallery.innerHTML = `
      <div class="product-main-image">
        <img src="images/products/${product.image}" alt="${product.name}" id="main-image">
      </div>
      <div class="product-thumbnails">
        <div class="product-thumb active" onclick="document.getElementById('main-image').src='images/products/${product.image}'">
          <img src="images/products/${product.image}" alt="${product.name}">
        </div>
      </div>
    `;
  }

  if (info) {
    const stars = renderStars(product.rating);
    const stockStatus = product.inStock ? 'In Stock' : 'Out of Stock';
    const stockClass = product.inStock ? 'in-stock' : 'out-stock';

    info.innerHTML = `
      <h1>${product.name}</h1>
      <div class="product-rating">
        <div class="stars">
          ${stars}
        </div>
        <span class="reviews-count">(${product.rating * 20} reviews)</span>
      </div>

      <div class="product-status">
        <div class="product-status-item ${stockClass}">
          ${stockStatus}
        </div>
        <div class="product-status-item">
          Brand: ${product.brand}
        </div>
      </div>

      <div class="product-price-section">
        <div class="product-price">${formatPrice(product.price)}</div>
        ${product.oldPrice ? `<span class="product-price-old">${formatPrice(product.oldPrice)}</span>` : ''}
        ${product.oldPrice ? `<span class="product-discount-badge">-${Math.round((1 - product.price/product.oldPrice) * 100)}%</span>` : ''}
      </div>

      <p class="product-description">${product.description}</p>

      <div class="product-specs">
        <h3>Details</h3>
        <ul>
          <li><strong>Condition:</strong> ${product.condition.charAt(0).toUpperCase() + product.condition.slice(1)}</li>
          <li><strong>Category:</strong> ${product.category}</li>
          <li><strong>Platform:</strong> ${product.platform || 'Multi-Platform'}</li>
          <li><strong>Rating:</strong> ${product.rating} / 5 stars</li>
        </ul>
      </div>

      <div class="product-actions">
        <div class="quantity-selector">
          <button onclick="this.nextElementSibling.value = Math.max(1, parseInt(this.nextElementSibling.value) - 1)">−</button>
          <input type="number" id="quantity-input" value="1" min="1" max="10">
          <button onclick="this.previousElementSibling.value = Math.min(10, parseInt(this.previousElementSibling.value) + 1)">+</button>
        </div>
        <button class="btn-add-to-cart-large" ${!product.inStock ? 'disabled' : ''}
                onclick="addToCartFromDetail('${product.id}')">
          Add to Cart
        </button>
        <button class="btn-whatsapp" onclick="orderViaWhatsApp('${product.id}')">
          📱 Order on WhatsApp
        </button>
        <button class="btn-wishlist-large ${wishlist.has(product.id) ? 'active' : ''}"
                onclick="toggleWishlist('${product.id}'); this.classList.toggle('active')">
          ❤️
        </button>
      </div>

      ${product.badge ? `<p style="margin-top: 20px; color: #ff6b35; font-weight: 600;">${product.badge}</p>` : ''}
    `;
  }

  // Load related products
  const relatedContainer = document.getElementById('related-products-container');
  if (relatedContainer) {
    const related = PRODUCTS
      .filter(p => p.id !== product.id && (p.platform === product.platform || p.category === product.category))
      .slice(0, 4);
    renderProductsGrid(relatedContainer, related);
  }
}

/* ==================== ADD TO CART FROM DETAIL PAGE ==================== */
function addToCartFromDetail(productId) {
  const quantity = parseInt(document.getElementById('quantity-input')?.value || 1);
  const product = getProductById(productId);
  if (product && product.inStock) {
    cart.addItem(product, quantity);
  }
}

/* ==================== ORDER VIA WHATSAPP FROM PRODUCT PAGE ==================== */
function orderViaWhatsApp(productId) {
  const quantity = parseInt(document.getElementById('quantity-input')?.value || 1);
  const product = getProductById(productId);

  if (!product) return;

  const message = `
Hi Game Store! 👋

I'm interested in ordering:
*${product.name}*
Quantity: ${quantity}
Unit Price: ${formatPrice(product.price)}
Total: ${formatPrice(product.price * quantity)} USD

Please let me know availability and next steps.

Thank you!
  `.trim();

  const whatsappUrl = `https://wa.me/19282742786?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
}

/* ==================== INIT PAGE ==================== */
document.addEventListener('DOMContentLoaded', async () => {
  // Try to load products from backend API first
  const productsLoaded = await loadProductsFromAPI();

  // If products still not loaded after API attempt, show error
  if (PRODUCTS.length === 0) {
    console.error('No products available!');
    showNotification('Error: Could not load products', 'error');
  } else if (!productsLoaded) {
    console.log('Using client-side products.js data');
  }

  renderHeader();
  renderFooter();
  initBackToTop();
  initWhatsAppButton();

  new HeroSlider();
  new Carousel('.carousel');

  setupPlatformTiles();
  setupFilters();

  loadFeaturedProducts();
  loadBestSellers();
  loadNewReleases();
  loadPreOwned();
});
