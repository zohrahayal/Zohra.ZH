/* ==========================================================================
   LUXÉ BAGS — Interactive E-Commerce Engine (Vanilla JavaScript)
   Features: Catalog Filtering, Sorting, Live Search, Cart & Wishlist with
             LocalStorage, Quick View Modal, Client Auth, & Newsletter Validation
   ========================================================================== */

// 1. Curated Luxury Handbag Catalog
const PRODUCTS = [
  {
    id: 1,
    name: "Étoile Quilted Flap Bag",
    category: "Shoulder Bags",
    price: 1890,
    originalPrice: 2250,
    rating: 4.9,
    reviews: 142,
    badge: "BEST SELLER",
    badgeType: "best",
    isNew: true,
    bestSeller: true,
    colors: ["#0F0E0E", "#FAF8F5", "#D8A7A3"],
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    description: "Hand-quilted diamond lambskin leather finished with an 18k champagne-gold turnlock clasp and interwoven leather-and-chain shoulder strap."
  },
  {
    id: 2,
    name: "Saint-Honoré Structured Tote",
    category: "Tote Bags",
    price: 1650,
    originalPrice: null,
    rating: 4.8,
    reviews: 98,
    badge: "NEW",
    badgeType: "new",
    isNew: true,
    bestSeller: true,
    colors: ["#EFECE6", "#0F0E0E", "#8B5A2B"],
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=80",
    description: "Architectural winged silhouette crafted from scratch-resistant pebbled Italian calfskin with suede-lined compartments for effortless daily elegance."
  },
  {
    id: 3,
    name: "Riviera Saddle Crossbody",
    category: "Crossbody Bags",
    price: 1120,
    originalPrice: 1400,
    rating: 4.9,
    reviews: 116,
    badge: "SALE",
    badgeType: "sale",
    isNew: true,
    bestSeller: false,
    colors: ["#C5A059", "#0F0E0E", "#F6E7E6"],
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    description: "Curved equestrian-inspired crossbody featuring hand-painted edges, adjustable calfskin strap, and signature engraved medallion closure."
  },
  {
    id: 4,
    name: "Petite Versailles Micro Top-Handle",
    category: "Mini Bags",
    price: 980,
    originalPrice: null,
    rating: 4.7,
    reviews: 84,
    badge: "NEW",
    badgeType: "new",
    isNew: true,
    bestSeller: true,
    colors: ["#F6E7E6", "#FAF8F5", "#0F0E0E"],
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80",
    description: "Delicate jewel-box proportions in blush-rose box calfskin with a detachable jewelry chain strap for day-to-cocktail versatility."
  },
  {
    id: 5,
    name: "Lumière Pearl Evening Clutch",
    category: "Evening Bags",
    price: 1340,
    originalPrice: 1580,
    rating: 5.0,
    reviews: 73,
    badge: "BEST SELLER",
    badgeType: "best",
    isNew: true,
    bestSeller: true,
    colors: ["#FAF8F5", "#C5A059", "#0F0E0E"],
    image: "https://images.unsplash.com/photo-1564422167509-4f8763ff046e?auto=format&fit=crop&w=800&q=80",
    description: "Luminous silk-satin and mother-of-pearl minaudière crowned with a sculpted champagne-gold clasp and concealed snake chain."
  },
  {
    id: 6,
    name: "Maison Montaigne Heritage Satchel",
    category: "Luxury Handbags",
    price: 2490,
    originalPrice: null,
    rating: 4.9,
    reviews: 164,
    badge: "BEST SELLER",
    badgeType: "best",
    isNew: true,
    bestSeller: true,
    colors: ["#0F0E0E", "#5C3A21", "#EFECE6"],
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    description: "Our flagship haute maroquinerie creation. Hand-stitched over 18 hours by master artisans with palladium-and-gold lock hardware."
  },
  {
    id: 7,
    name: "Bellechasse Chain Shoulder Bag",
    category: "Shoulder Bags",
    price: 1480,
    originalPrice: 1750,
    rating: 4.8,
    reviews: 61,
    badge: "SALE",
    badgeType: "sale",
    isNew: true,
    bestSeller: false,
    colors: ["#D8A7A3", "#0F0E0E", "#FAF8F5"],
    image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=800&q=80",
    description: "Supple chevron-stitched calfskin shoulder bag featuring an expandable accordion gusset and brushed gold curb chain."
  },
  {
    id: 8,
    name: "Opéra Noir Sculpted Minaudière",
    category: "Evening Bags",
    price: 1290,
    originalPrice: null,
    rating: 4.9,
    reviews: 52,
    badge: "NEW",
    badgeType: "new",
    isNew: true,
    bestSeller: false,
    colors: ["#0F0E0E", "#C5A059"],
    image: "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=800&q=80",
    description: "Velvet-finish noir evening box framed in champagne brass, lined in rose-ivory duchesse satin."
  }
];

// 2. Application State with LocalStorage Persistence
let cart = JSON.parse(localStorage.getItem("luxe_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("luxe_wishlist")) || [];
let currentUser = JSON.parse(localStorage.getItem("luxe_user")) || null;
let activeCategory = "All";
let currentSort = "featured";

// 3. DOM References
const newArrivalsGrid = document.getElementById("newArrivalsGrid");
const bestSellersGrid = document.getElementById("bestSellersGrid");
const cartCountEl = document.getElementById("cartCount");
const wishlistCountEl = document.getElementById("wishlistCount");
const drawerCartCountEl = document.getElementById("drawerCartCount");
const drawerWishlistCountEl = document.getElementById("drawerWishlistCount");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const wishlistItemsContainer = document.getElementById("wishlistItemsContainer");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const shippingProgressText = document.getElementById("shippingProgressText");
const shippingProgressFill = document.getElementById("shippingProgressFill");
const toastEl = document.getElementById("toastNotification");

// 4. Utility Helpers
function formatCurrency(amount) {
  return "$" + amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 3000);
}

function saveState() {
  localStorage.setItem("luxe_cart", JSON.stringify(cart));
  localStorage.setItem("luxe_wishlist", JSON.stringify(wishlist));
}

// 5. Render Product Cards
function createProductCardHTML(product) {
  const isWishlisted = wishlist.includes(product.id);
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-frame">
        ${product.badge ? `<span class="product-badge badge-${product.badgeType}">${product.badge}</span>` : ""}
        <button class="wishlist-card-btn ${isWishlisted ? "active" : ""}" onclick="toggleWishlist(${product.id})" aria-label="Save to Wishlist">
          <i class="${isWishlisted ? "fa-solid" : "fa-regular"} fa-heart"></i>
        </button>
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <button class="quick-view-trigger" onclick="openQuickView(${product.id})">Quick View</button>
      </div>
      <div class="product-info">
        <span class="product-category-tag">${product.category}</span>
        <h3 class="product-title">${product.name}</h3>
        <div class="product-rating">
          <i class="fa-solid fa-star"></i>
          <strong>${product.rating.toFixed(1)}</strong>
          <span>(${product.reviews} reviews)</span>
        </div>
        <div class="product-price-row">
          <span class="current-price">${formatCurrency(product.price)}</span>
          ${product.originalPrice ? `<span class="original-price">${formatCurrency(product.originalPrice)}</span>` : ""}
          ${discountPercent > 0 ? `<span class="discount-pill">-${discountPercent}%</span>` : ""}
        </div>
        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
          Add to Bag
        </button>
      </div>
    </article>
  `;
}

function renderCatalog() {
  let filtered = activeCategory === "All"
    ? [...PRODUCTS]
    : PRODUCTS.filter((item) => item.category === activeCategory);

  if (currentSort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  newArrivalsGrid.innerHTML = filtered.map(createProductCardHTML).join("");
}

function renderBestSellers() {
  const bestSellers = PRODUCTS.filter((item) => item.bestSeller).slice(0, 4);
  bestSellersGrid.innerHTML = bestSellers.map(createProductCardHTML).join("");
}

// 6. Shopping Cart Logic
function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }

  saveState();
  updateCartUI();
  showToast(`Added "${product.name}" to your shopping bag.`);
}

function updateCartQty(productId, delta) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((entry) => entry.id !== productId);
  }

  saveState();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter((entry) => entry.id !== productId);
  saveState();
  updateCartUI();
  showToast("Item removed from your bag.");
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalItems;
  drawerCartCountEl.textContent = totalItems;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-bag-shopping"></i>
        <h4>Your shopping bag is empty</h4>
        <p>Explore our curated leather silhouettes to begin your collection.</p>
      </div>
    `;
    cartSubtotalEl.textContent = "$0.00";
    shippingProgressText.textContent = "Add $500.00 more for complimentary express delivery";
    shippingProgressFill.style.width = "0%";
    return;
  }

  let subtotal = 0;
  cartItemsContainer.innerHTML = cart
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return "";
      const lineTotal = product.price * entry.qty;
      subtotal += lineTotal;

      return `
        <div class="drawer-item">
          <img src="${product.image}" alt="${product.name}" />
          <div class="drawer-item-info">
            <h4>${product.name}</h4>
            <div class="drawer-item-price">${formatCurrency(product.price)}</div>
            <div>
              <div class="qty-controls">
                <button onclick="updateCartQty(${product.id}, -1)" aria-label="Decrease quantity">&minus;</button>
                <span>${entry.qty}</span>
                <button onclick="updateCartQty(${product.id}, 1)" aria-label="Increase quantity">&plus;</button>
              </div>
              <button class="remove-item-btn" onclick="removeFromCart(${product.id})">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  cartSubtotalEl.textContent = formatCurrency(subtotal);

  // Free shipping threshold ($500)
  const threshold = 500;
  if (subtotal >= threshold) {
    shippingProgressText.innerHTML = "<strong>Complimentary Express Delivery</strong> unlocked!";
    shippingProgressFill.style.width = "100%";
  } else {
    const remaining = threshold - subtotal;
    shippingProgressText.textContent = `Add ${formatCurrency(remaining)} more for complimentary express delivery`;
    shippingProgressFill.style.width = `${Math.min(100, (subtotal / threshold) * 100)}%`;
  }
}

// 7. Wishlist Logic
function toggleWishlist(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter((id) => id !== productId);
    showToast(`Removed "${product.name}" from wishlist.`);
  } else {
    wishlist.push(productId);
    showToast(`Saved "${product.name}" to your wishlist.`);
  }

  saveState();
  updateWishlistUI();
  renderCatalog();
  renderBestSellers();
}

function updateWishlistUI() {
  wishlistCountEl.textContent = wishlist.length;
  drawerWishlistCountEl.textContent = wishlist.length;

  if (wishlist.length === 0) {
    wishlistItemsContainer.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-heart"></i>
        <h4>Your wishlist is empty</h4>
        <p>Tap the heart icon on any handbag to curate your personal edit.</p>
      </div>
    `;
    return;
  }

  wishlistItemsContainer.innerHTML = wishlist
    .map((id) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return "";
      return `
        <div class="drawer-item">
          <img src="${product.image}" alt="${product.name}" />
          <div class="drawer-item-info">
            <h4>${product.name}</h4>
            <div class="drawer-item-price">${formatCurrency(product.price)}</div>
            <div style="display:flex; gap:10px; align-items:center;">
              <button class="btn btn-dark" style="padding:8px 16px; font-size:0.68rem;" onclick="addToCart(${product.id})">Move to Bag</button>
              <button class="remove-item-btn" onclick="toggleWishlist(${product.id})">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

// 8. Quick View Modal
function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const modal = document.getElementById("quickViewModal");
  const container = document.getElementById("quickViewContent");

  const swatchesHTML = product.colors
    .map((hex, idx) => `<span class="swatch ${idx === 0 ? "active" : ""}" style="background-color:${hex};" onclick="selectSwatch(this)"></span>`)
    .join("");

  container.innerHTML = `
    <img class="quick-view-img" src="${product.image}" alt="${product.name}" />
    <div class="quick-view-details">
      <span class="eyebrow">${product.category}</span>
      <h2>${product.name}</h2>
      <div class="product-rating">
        <i class="fa-solid fa-star"></i>
        <strong>${product.rating.toFixed(1)}</strong>
        <span>(${product.reviews} verified reviews)</span>
      </div>
      <div class="product-price-row" style="margin-top:12px;">
        <span class="current-price" style="font-size:1.35rem;">${formatCurrency(product.price)}</span>
        ${product.originalPrice ? `<span class="original-price">${formatCurrency(product.originalPrice)}</span>` : ""}
      </div>
      <p class="quick-view-desc">${product.description}</p>
      <div>
        <span style="font-size:0.75rem; font-weight:600; letter-spacing:0.12em; text-transform:uppercase;">Leather Finish:</span>
        <div class="swatch-group">${swatchesHTML}</div>
      </div>
      <div style="display:flex; gap:12px; flex-wrap:wrap;">
        <button class="btn btn-gold" onclick="addToCart(${product.id}); closeAllModals();">Add to Shopping Bag</button>
        <button class="btn btn-dark" onclick="toggleWishlist(${product.id}); openQuickView(${product.id});">
          ${wishlist.includes(product.id) ? "Saved in Wishlist" : "Save to Wishlist"}
        </button>
      </div>
    </div>
  `;

  modal.classList.add("open");
}

function selectSwatch(el) {
  el.parentElement.querySelectorAll(".swatch").forEach((s) => s.classList.remove("active"));
  el.classList.add("active");
}

// 9. Live Product Search
const searchOverlay = document.getElementById("searchOverlay");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

document.getElementById("searchToggleBtn").addEventListener("click", () => {
  searchOverlay.classList.add("open");
  setTimeout(() => searchInput.focus(), 100);
  renderSearchResults("");
});

document.getElementById("closeSearchBtn").addEventListener("click", () => {
  searchOverlay.classList.remove("open");
});

searchInput.addEventListener("input", (e) => {
  renderSearchResults(e.target.value.trim().toLowerCase());
});

function renderSearchResults(query) {
  const matches = query
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      )
    : PRODUCTS.slice(0, 4);

  if (matches.length === 0) {
    searchResults.innerHTML = `<p style="color:var(--color-muted);">No handbags matched "${query}". Try searching "Flap", "Tote", or "Clutch".</p>`;
    return;
  }

  searchResults.innerHTML = matches.map(createProductCardHTML).join("");
}

// 10. Drawers, Modals & Mobile Menu Controls
const drawerBackdrop = document.getElementById("drawerBackdrop");
const cartDrawer = document.getElementById("cartDrawer");
const wishlistDrawer = document.getElementById("wishlistDrawer");

function openDrawer(drawer) {
  drawerBackdrop.classList.add("open");
  drawer.classList.add("open");
}

function closeAllDrawers() {
  drawerBackdrop.classList.remove("open");
  cartDrawer.classList.remove("open");
  wishlistDrawer.classList.remove("open");
}

function closeAllModals() {
  document.getElementById("quickViewModal").classList.remove("open");
  document.getElementById("accountModal").classList.remove("open");
}

document.getElementById("cartToggleBtn").addEventListener("click", () => openDrawer(cartDrawer));
document.getElementById("closeCartBtn").addEventListener("click", closeAllDrawers);
document.getElementById("wishlistToggleBtn").addEventListener("click", () => openDrawer(wishlistDrawer));
document.getElementById("closeWishlistBtn").addEventListener("click", closeAllDrawers);
drawerBackdrop.addEventListener("click", closeAllDrawers);

document.getElementById("closeQuickViewBtn").addEventListener("click", closeAllModals);
document.getElementById("closeAccountBtn").addEventListener("click", closeAllModals);

// Checkout Action
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your bag is currently empty.");
    return;
  }
  showToast("Proceeding to LUXÉ BAGS Private Concierge Checkout...");
  setTimeout(() => {
    cart = [];
    saveState();
    updateCartUI();
    closeAllDrawers();
    showToast("Thank you! Your luxury order confirmation has been sent.");
  }, 1500);
});

// Mobile Menu
const navLinks = document.getElementById("navLinks");
document.getElementById("mobileMenuBtn").addEventListener("click", () => navLinks.classList.add("open"));
document.getElementById("closeMobileMenu").addEventListener("click", () => navLinks.classList.remove("open"));
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// 11. Category Filter Pills, Category Cards & Sorting
document.querySelectorAll(".filter-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    activeCategory = pill.dataset.filter;
    renderCatalog();
  });
});

document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => {
    const selected = card.dataset.category;
    activeCategory = selected;
    document.querySelectorAll(".filter-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.filter === selected);
    });
    renderCatalog();
    document.getElementById("new-arrivals").scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("sortSelect").addEventListener("change", (e) => {
  currentSort = e.target.value;
  renderCatalog();
});

// 12. Client Login & Registration System
const accountModal = document.getElementById("accountModal");
const accountModalBody = document.getElementById("accountModalBody");

document.getElementById("accountBtn").addEventListener("click", () => {
  renderAccountModal();
  accountModal.classList.add("open");
});

function renderAccountModal() {
  if (currentUser) {
    accountModalBody.innerHTML = `
      <div style="text-align:center; padding: 20px 0;">
        <span class="eyebrow">LUXÉ Privé Member</span>
        <h3 style="font-family:var(--font-serif); font-size:2rem; margin-bottom:10px;">Welcome, ${currentUser.name}</h3>
        <p style="color:var(--color-muted); font-size:0.9rem; margin-bottom:24px;">${currentUser.email}</p>
        <div style="background:var(--color-pink); padding:16px; border-radius:14px; margin-bottom:24px; font-size:0.84rem;">
          Tier Status: <strong>Gold Atelier Member</strong> &bull; Complimentary Worldwide Express Shipping
        </div>
        <button class="btn btn-dark btn-block" onclick="logoutUser()">Sign Out</button>
      </div>
    `;
  }
}

document.querySelectorAll(".account-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".account-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const target = tab.dataset.tab;
    document.getElementById("loginForm").classList.toggle("hidden", target !== "login");
    document.getElementById("registerForm").classList.toggle("hidden", target !== "register");
  });
});

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const name = email.split("@")[0].replace(/[^a-zA-Z]/g, " ") || "Valued Client";
  currentUser = { name: name.charAt(0).toUpperCase() + name.slice(1), email };
  localStorage.setItem("luxe_user", JSON.stringify(currentUser));
  closeAllModals();
  showToast(`Welcome back to LUXÉ BAGS, ${currentUser.name}.`);
});

document.getElementById("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  currentUser = { name, email };
  localStorage.setItem("luxe_user", JSON.stringify(currentUser));
  closeAllModals();
  showToast(`Welcome to the Maison, ${currentUser.name}!`);
});

function logoutUser() {
  currentUser = null;
  localStorage.removeItem("luxe_user");
  closeAllModals();
  showToast("You have signed out of your LUXÉ account.");
}

// 13. Newsletter Subscription Validation
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const emailInput = document.getElementById("newsletterEmail");
  const feedback = document.getElementById("newsletterFeedback");
  const email = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    feedback.style.color = "#b83232";
    feedback.textContent = "Please enter a valid email address to join our private salon.";
    return;
  }

  feedback.style.color = "#1f6e43";
  feedback.textContent = "Thank you for subscribing. Your welcome code LUXE10 has been reserved.";
  emailInput.value = "";
  showToast("Welcome to the LUXÉ BAGS Private Salon!");
});

// 14. Sticky Navbar Shadow on Scroll
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 30);
});

// 15. Initialize Website on Load
document.addEventListener("DOMContentLoaded", () => {
  renderCatalog();
  renderBestSellers();
  updateCartUI();
  updateWishlistUI();
});
