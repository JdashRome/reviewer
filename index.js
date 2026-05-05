/* ══════════════════════════════════════════════════════
   INDEX.JS — Public Homepage Logic (index.html only)
   Handles: login guard, dialog, carousel, home products
   ══════════════════════════════════════════════════════ */


/* ══════════════════════════
   DIALOG (POPUP) FUNCTIONS
   ══════════════════════════ */

/* Shows a custom popup message (similar to JOptionPane.showMessageDialog in Java) */
/* The dialog is defined in index.html with id="dialog" */
function showDialog(message) {
  document.getElementById("dialog-message").textContent = message;
  /* Adding the "show" class makes it visible via CSS (opacity + visibility) */
  document.getElementById("dialog").classList.add("show");
}

/* Hides the dialog when the user clicks OK */
function closeDialog() {
  document.getElementById("dialog").classList.remove("show");
}


/* ══════════════════════
   LOGIN CHECK
   ══════════════════════ */

/* Checks localStorage to see if the user has logged in */
/* localStorage persists data in the browser even after closing the tab */
/* ⚠️ NOTE: login.html must call localStorage.setItem("loggedIn", "true") for this to work */
function isLoggedIn() {
  return localStorage.getItem("loggedIn") === "true";
}


/* ══════════════════════
   NAVIGATION GUARD
   ══════════════════════ */

/* Called by nav links (Products, Orders, Cart, About) in index.html */
/* If not logged in → shows dialog instead of navigating */
/* If logged in → proceeds to the requested page */
function navGuard(page) {
  if (!isLoggedIn()) {
    showDialog("You need to login first");
    return; // Stop here — don't navigate
  }
  showPage(page); // Safe to navigate
}


/* ══════════════════════════════
   PRODUCT GUARDS (CARD BUTTONS)
   ══════════════════════════════ */

/* Called when a user clicks on a product card to view its detail */
function guardViewProduct(id) {
  if (!isLoggedIn()) {
    showDialog("You need to login first");
    return;
  }
  /* viewProduct() is defined in app.js (only available in main.html) */
  /* On index.html, this won't be called since guards block non-logged-in users */
  if (typeof viewProduct === "function") {
    viewProduct(id);
  }
}

/* Called when a user clicks the "Cart" button on a product card */
function guardAddCart(id) {
  if (!isLoggedIn()) {
    showDialog("You need to login first");
    return;
  }
  if (typeof addToCart === "function") {
    addToCart(id);
  }
}

/* Called when a user clicks the "Buy" button on a product card */
function guardBuy(id) {
  if (!isLoggedIn()) {
    showDialog("You need to login first");
    return;
  }
  if (typeof buyProduct === "function") {
    buyProduct(id);
  }
}


/* ══════════════════════
   PAGE SWITCHER (SPA)
   ══════════════════════ */

/* Simulates navigation between pages without reloading the browser */
/* All "pages" are <div class="page"> elements — only one is visible at a time */
function showPage(page) {
  /* Remove "active" from ALL pages (hides them via CSS: display:none) */
  document.querySelectorAll('.page')
    .forEach(p => p.classList.remove('active'));

  /* Add "active" only to the target page (makes it display:block) */
  const target = document.getElementById('page-' + page);
  if (target) {
    target.classList.add('active');
  }
}


/* ══════════════════════
   PRODUCT DATA
   ══════════════════════ */

/* This is a DUPLICATE of the first 4 products from app.js */
/* Needed here because index.html doesn't load app.js */
/* Only used to render the Featured Products section on the home page */
const products = [
  {
    id: 1,
    name: 'Belo Sunexpert Whitening Sunscreen SPF50 50ml',
    brand: 'Belo',
    price: 450, orig: 500,
    rating: 5.0, ratingCount: 6000, sold: 998,
    image: 'belo.png',
    desc: "Experience Superior Sun Protection! Belo Sunexpert Tinted Sunscreen SPF 50 PA++++ is your go-to solution for reliable sun defense. Enjoy the benefits of Tone Adapt Technology, which helps even out skin tone and conceals imperfections, while the Cell Protect formula supports your skin's natural defense against premature aging.",
    reviews: [
      { name: 'Anna ★★★★★', text: 'Wow, love the finish! Delivery was fast too.' },
      { name: 'Maria ★★★★★', text: 'Best sunscreen I have tried. Highly recommend!' }
    ]
  },
  {
    id: 2,
    name: 'Cetaphil Sun SPF 50+ Gel 50ml',
    brand: 'Cetaphil',
    price: 248, orig: 310,
    rating: 4.7, ratingCount: 3400, sold: 520,
    image: 'cetaphil.png',
    desc: 'Cetaphil Sun SPF50+ gel provides lightweight, non-greasy sun protection perfect for sensitive skin. Its ultra-light gel formula is quickly absorbed and leaves no white residue. Suitable for daily use on face and body.',
    reviews: [
      { name: 'Bea ★★★★☆', text: 'Magaan na feel, hindi greasy. Love it!' },
      { name: 'Joy ★★★★★', text: 'Perfect para sa sensitive skin ko.' }
    ]
  },
  {
    id: 3,
    name: 'Dermplus SPF 50+',
    brand: 'Derm plus',
    price: 299, orig: 350,
    rating: 4.8, ratingCount: 5200, sold: 820,
    image: 'dermplus.png',
    desc: 'Skin Aqua UV Super Moisture Gel gives powerful SPF 50+ protection while hydrating your skin throughout the day. Enriched with hyaluronic acid and other moisture-retaining ingredients, this gel keeps your skin plump and protected.',
    reviews: [
      { name: 'Lea ★★★★★', text: 'Sobrang gaan! Favorite ko na sunscreen.' },
      { name: 'Gem ★★★★☆', text: 'Hydrating and effective. Will repurchase!' }
    ]
  },
  {
    id: 4,
    name: 'Kojiesan Sun Cream SPF 50+',
    brand: 'KOjiesan',
    price: 520, orig: 620,
    rating: 4.9, ratingCount: 4100, sold: 640,
    image: 'kojie san.png',
    desc: 'COSRX Aloe Soothing Sun Cream provides SPF50+ sun protection infused with aloe vera to calm and hydrate irritated skin. Gentle enough for sensitive and reactive skin types, this cream formula melts into the skin without white cast.',
    reviews: [
      { name: 'Sam ★★★★★', text: 'No white cast! Perfect for my NC40 skin.' },
      { name: 'Lia ★★★★★', text: 'Best sunscreen ever. No breakouts!' }
    ]
  }
];

/* Tracks which carousel slide is currently visible (0-indexed) */
let currentSlide = 0;


/* ══════════════════════
   CAROUSEL FUNCTIONS
   ══════════════════════ */

/* Moves carousel forward (+1) or backward (-1) */
/* Uses modulo (%) to loop from last slide back to first */
function moveSlide(dir) {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + dir + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

/* Jumps directly to a specific slide index (used by dot indicators) */
function goToSlide(i) {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = i;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

/* Auto-advances the carousel every 4 seconds (4000ms) */
setInterval(() => moveSlide(1), 4000);


/* ══════════════════════
   RENDER HELPERS
   ══════════════════════ */

/* Converts a decimal rating number to a star string */
/* e.g. 4.7 → "★★★★★" (5 filled), 3.2 → "★★★☆☆" */
function renderStars(n) {
  return '★'.repeat(Math.round(n)) + '☆'.repeat(5 - Math.round(n));
}

/* Generates the HTML string for a single product card */
/* Uses template literals (backtick strings) for easy HTML embedding */
/* Guard functions are used instead of direct viewProduct/addToCart/buyProduct */
function productCardHTML(p) {
  return `
    <div class="product-card" onclick="guardViewProduct(${p.id})">
      <div class="product-img">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-brand">${p.brand}</div>
        <div class="stars">${renderStars(p.rating)} <span style="color:#aaa;font-size:12px;">(${p.ratingCount.toLocaleString()})</span></div>
        <div class="product-price">₱${p.price.toFixed(2)}</div>
        <div class="product-actions">
          <!-- event.stopPropagation() prevents the card's onclick from also firing -->
          <button class="btn btn-outline" onclick="event.stopPropagation();guardAddCart(${p.id})">Cart</button>
          <button class="btn btn-pink" onclick="event.stopPropagation();guardBuy(${p.id})">Buy</button>
        </div>
      </div>
    </div>`;
}

/* Renders only the first 4 products into the Featured Products grid on the home page */
function renderHomeProducts() {
  document.getElementById('home-products').innerHTML =
    products.slice(0, 4).map(p => productCardHTML(p)).join('');
}

/* ══════════════════════
   INITIALIZATION
   ══════════════════════ */

/* Wait for the full HTML to load before running renderHomeProducts */
/* Without this, getElementById('home-products') would return null */
document.addEventListener('DOMContentLoaded', () => {
  renderHomeProducts();
});
