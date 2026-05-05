// ══════════════════════════════════════════════════════════
//  APP.JS — Main App Logic (main.html only, post-login)
//  Handles: products, carousel, navigation, cart,
//           orders, product detail, team/profile, toast
// ══════════════════════════════════════════════════════════


// ══════════════════════════════
//  PRODUCT DATA (20 products)
//  Organized in 4 categories by ID:
//  Sunscreen: 1-5 | Serum: 6-10
//  Cleanser: 11-15 | Moisturizer: 16-20
// ══════════════════════════════

const products = [
  // ── SUNSCREEN (IDs 1–5) ──
  {
    id: 1,
    name: 'Belo Sunexpert Whitening Sunscreen SPF50 50ml',
    brand: 'Belo',
    price: 450, orig: 500,           // orig = original/crossed-out price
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
  },
  {
    id: 5,
    name: 'Magwai Sun Gel SPF 50+',
    brand: 'Magwai',
    price: 680, orig: 750,
    rating: 4.6, ratingCount: 2800, sold: 430,
    image: 'magwai.png',
    desc: 'Isntree Hyaluronic Acid Watery Sun Gel provides intense hydration alongside broad spectrum SPF50+ protection. The watery gel texture absorbs quickly without leaving a sticky feeling, making it ideal for everyday use.',
    reviews: [
      { name: 'Kim ★★★★☆', text: 'Great for oily skin. No greasy feeling!' },
      { name: 'Pat ★★★★★', text: 'My HG sunscreen! Love the watery feel.' }
    ]
  },

  // ── SERUM (IDs 6–10) ──
  {
    id: 6,
    name: 'Chariglow Vitamin C Anti wrinkle',
    brand: 'Chariglow',
    price: 370, orig: 630,
    rating: 4.7, ratingCount: 3100, sold: 510,
    image: 'serum1.png',
    desc: 'An anti-wrinkle concentrate containing 10% Pure Vitamin C, Neurusensine, and Salicylic Acid. It acts as a potent antioxidant to reduce fine lines, protect skin from damage, and restore a youthful glow.',
    reviews: [
      { name: 'Rose ★★★★★', text: 'My fine lines look softer and my skin feels firmer! It gives such a healthy glow and smells fresh too.' },
      { name: 'Belle ★★★★★', text: 'Best Vitamin C serum I\'ve tried! It really brightens my skin and makes it look plump and radiant every morning.' }
    ]
  },
  {
    id: 7,
    name: 'Chariglow Niacinamide 10%',
    brand: 'Chariglow',
    price: 350, orig: 650,
    rating: 4.8, ratingCount: 4700, sold: 760,
    image: 'serum2.png',
    desc: 'A high-strength formula designed to minimize pores, control oil production, and reduce blemishes and redness. Perfect for achieving clear, balanced, and smooth skin.',
    reviews: [
      { name: 'Clara ★★★★★', text: 'My pores look smaller and my skin is less oily! It calms redness instantly and keeps my skin clear.' },
      { name: 'Diana ★★★★☆', text: 'Game changer for acne-prone skin! It helped dry out my pimples fast and prevented new ones from coming. So gentle yet effective!' }
    ]
  },
  {
    id: 8,
    name: 'Chariglow 30 ml/1.01 fl.oz',
    brand: 'Chariglow',
    price: 380, orig: 420,
    rating: 4.6, ratingCount: 8900, sold: 1540,
    image: 'serum3.png',
    desc: 'A lightweight, soothing serum that helps hydrate, calm irritation, and improve skin barrier function. Leaves skin feeling soft, supple, and healthy.',
    reviews: [
      { name: 'Sophia ★★★★★', text: 'So calming and hydrating! My sensitive skin loves this. It feels like a big drink of water and leaves my skin so smooth.' },
      { name: 'Nina ★★★★☆', text: 'Love the texture and how it makes my skin feel. It\'s very gentle and helps keep my skin moisturized all day.' }
    ]
  },
  {
    id: 9,
    name: 'Chariglow PDRN Pink Peptide Serum',
    brand: 'Chariglow',
    price: 380, orig: 580,
    rating: 4.9, ratingCount: 6200, sold: 980,
    image: 'serum4.png',
    desc: 'Enriched with 1% PDRN (Sodium DNA) and a 5-Type Peptide Complex, this serum helps repair skin damage, boost collagen, and improve elasticity for a plump, youthful look.',
    reviews: [
      { name: 'Tina ★★★★★', text: 'My skin feels so bouncy and firm! It really helps with skin repair and gives me that healthy pink glow.' },
      { name: 'Gina ★★★★★', text: 'Absolutely love this! It has helped improve my skin texture so much and it looks more radiant and rejuvenated' }
    ]
  },
  {
    id: 10,
    name: 'Chariglow Brightening Serum',
    brand: 'Chariglow',
    price: 320, orig: 600,
    rating: 4.7, ratingCount: 5500, sold: 870,
    image: 'serum5.png',
    desc: 'A powerful brightening serum formulated with 4% Vitamin C, Niacinamide, Salicylic Acid, and Melasyl™. It works to lighten dark spots, improve skin texture, and give you a radiant, glowing complexion.',
    reviews: [
      { name: 'Hana ★★★★★', text: 'My skin looks so much brighter and even-toned! It absorbs quickly and doesn\'t feel sticky at all. Love the results!' },
      { name: 'Mia ★★★★☆', text: 'This serum is amazing! It has really helped fade my acne marks and my face feels so smooth now. Definitely a must-have!' }
    ]
  },

  // ── CLEANSER/TONER (IDs 11–15) ──
  {
    id: 11,
    name: 'Clariskin Licorice pH balancing Cleansing Toner',
    brand: 'Clariskin',
    price: 200, orig: 400,
    rating: 4.8, ratingCount: 7100, sold: 1200,
    image: 'cleanser1.png',
    desc: 'Formulated with Licorice extract and a pH level of 5.5, this toner helps brighten, hydrate, and balance the skin. Ideal for sensitive skin, it effectively cleanses while maintaining the skin\'s natural barrier.',
    reviews: [
      { name: 'Lily ★★★★★', text: 'Perfect for my sensitive skin! It balances my pH level so well and the licorice extract has really brightened my complexion over time. Leaves my skin feeling fresh and clean' },
      { name: 'Emma ★★★★★', text: 'This toner is so soothing and effective. It removes any leftover dirt after cleansing and keeps my skin hydrated. The pH 5.5 formula is exactly what my skin needed!' }
    ]
  },
  {
    id: 12,
    name: 'Clariskin Dive in Toner',
    brand: 'Clariskin',
    price: 240, orig: 490,
    rating: 4.7, ratingCount: 5800, sold: 920,
    image: 'cleanser2.png',
    desc: 'A hydrating toner infused with Low Molecular Hyaluronic Acid, designed to deeply penetrate and moisturize the skin, leaving it plump and refreshed.',
    reviews: [
      { name: 'Amy ★★★★★', text: 'Instant hydration! As soon as I apply this, my skin feels plump and moisturized. The hyaluronic acid really works and it absorbs so quickly without feeling sticky' },
      { name: 'Cara ★★★★☆', text: 'My skin drinks this up! It\'s lightweight but deeply hydrating. My face looks so much healthier and dewy since I started using this toner.' }
    ]
  },
  {
    id: 13,
    name: 'Clariskin Refreshing toner Start afresh',
    brand: 'Clariskin',
    price: 270, orig: 650,
    rating: 4.8, ratingCount: 4300, sold: 710,
    image: 'cleanser3.png',
    desc: 'Enriched with Lotus Flower and Moringa extracts, this toner tones and brightens the complexion. Perfect for normal to combination skin, it is paraben-free and gentle enough for sensitive skin.',
    reviews: [
      { name: 'Sara ★★★★★', text: 'Melts off even waterproof mascara so well!' },
      { name: 'Jules ★★★★★', text: 'Best cleansing balm. Skin feels clean, not stripped.' }
    ]
  },
  {
    id: 14,
    name: 'Clarisking Soothing Botanical Toner',
    brand: 'Clariksin',
    price: 300, orig: 420,
    rating: 4.9, ratingCount: 2200, sold: 340,
    image: 'cleanser4.png',
    desc: 'Made with 96% natural origin ingredients, including Rose Water, this toner soothes dry and sensitive skin. It is free from parabens, silicones, and artificial colorants, and is dermatologically tested.',
    reviews: [
      { name: 'Yuna ★★★★★', text: 'Smells amazing and feels so refreshing! The lotus and moringa extracts leave my skin glowing and balanced. Perfect for my combination skin' },
      { name: 'Mina ★★★★★', text: 'Gentle yet effective! It brightens my skin tone and keeps it feeling fresh all day. I love that it\'s paraben-free and safe for sensitive skin too.' }
    ]
  },
  {
    id: 15,
    name: 'Clariskin Soothing Facial Toner',
    brand: 'Clariskin',
    price: 250, orig: 350,
    rating: 4.7, ratingCount: 3900, sold: 610,
    image: 'cleanser5.png',
    desc: 'A gentle, alcohol-free toner that cleanses pores and moisturizes skin. Enriched with Pro-Vitamin B5 and Witch Hazel, it is suitable for all skin types, vegan, and free from harsh chemicals, colors, and perfumes.',
    reviews: [
      { name: 'Anika ★★★★★', text: 'Smells like real roses and feels so luxurious! It instantly soothes my dry and sensitive skin, leaving it soft and calm. 96% natural ingredients is a huge plus!' },
      { name: 'Petra ★★★★☆', text: 'This is my holy grail toner! The rose water is so nourishing and it doesn\'t irritate my skin at all. No parabens or harsh chemicals, just pure goodness. Highly recommend!' }
    ]
  },

  // ── MOISTURIZER (IDs 16–20) ──
  {
    id: 16,
    name: 'Clariskin Acne Moisturizer',
    brand: 'Clariskin',
    price: 300, orig: 430,
    rating: 4.5, ratingCount: 9800, sold: 2100,
    image: 'moist1.png',
    desc: 'Specifically formulated for acne-prone skin, this moisturizer soothes inflammation and redness while helping to control excess oil. It keeps skin balanced and clear without drying it out',
    reviews: [
      { name: 'Rica ★★★★★', text: 'Perfect for my oily and acne-prone skin! It calms my pimples and redness right away and doesn\'t feel heavy' },
      { name: 'Luz ★★★★☆', text: 'This is a lifesaver! It keeps my skin hydrated but not greasy, and it really helps prevent new breakouts. Highly recommend!' }
    ]
  },
  {
    id: 17,
    name: 'Clariskin Revitalizing Cream',
    brand: 'Clariskin',
    price: 299, orig: 360,
    rating: 4.5, ratingCount: 7600, sold: 1350,
    image: 'moist2.png',
    desc: 'A potent anti-aging cream designed to revitalize and rejuvenate the skin. It helps reduce the appearance of fine lines, improves elasticity, and restores a youthful, healthy glow.',
    reviews: [
      { name: 'Lara ★★★★★', text: 'My skin feels so much firmer and smoother! It\'s very nourishing and makes my face look more radiant and lifted' },
      { name: 'Vera ★★★★☆', text: 'Best moisturizer for mature skin! It absorbs well and really helps with wrinkles. My skin looks younger and healthier every day.' }
    ]
  },
  {
    id: 18,
    name: 'Clariskin Moisturizing cream',
    brand: 'Clariskin',
    price: 375, orig: 500,
    rating: 4.4, ratingCount: 4100, sold: 780,
    image: 'moist3.png',
    desc: 'Developed with dermatologists, this rich cream contains 3 essential ceramides to deeply moisturize and repair the skin barrier. Ideal for normal to dry skin, it provides long-lasting hydration and protection.',
    reviews: [
      { name: 'Faye ★★★★☆', text: 'Great budget-friendly option. Skin looks brighter.' },
      { name: 'Tess ★★★★★', text: 'Extremely hydrating! My dry skin feels so soft and comfortable all day. It really helps repair my skin barrier' }
    ]
  },
  {
    id: 19,
    name: 'Clariskin CeraVe',
    brand: 'Clariskin',
    price: 520, orig: 600,
    rating: 4.6, ratingCount: 2900, sold: 460,
    image: 'moist4.png',
    desc: 'A generous-sized version of the best-selling moisturizing cream, formulated with ceramides to restore and maintain the skin\'s natural barrier. Perfect for normal to dry skin, offering deep hydration and protection.',
    reviews: [
      { name: 'Grace ★★★★★', text: 'Great value for money! It lasts so long and works wonders on my dry skin. Leaves it feeling smooth and healthy' },
      { name: 'Belle ★★★★☆', text: 'Love this product! It\'s very thick and moisturizing but not greasy. My skin feels protected and hydrated all day long' }
    ]
  },
  {
    id: 20,
    name: 'Clariskin Brightening Moisture Gel',
    brand: 'Clariskin',
    price: 450, orig: 680,
    rating: 4.8, ratingCount: 6400, sold: 1050,
    image: 'moist5.png',
    desc: 'A lightweight gel moisturizer infused with Arbutin, Tranexamic Acid, and 5X Ceramide. It deeply hydrates while effectively evening out skin tone and fading dark spots for a brighter, radiant complexion.',
    reviews: [
      { name: 'Nica ★★★★★', text: 'My dark spots are fading and my skin looks so much brighter! It absorbs instantly and leaves my face feeling soft and plump.' },
      { name: 'Pia ★★★★★', text: 'Love the texture! It\'s not sticky at all and keeps my skin moisturized all day. My complexion looks smoother and more even now.' }
    ]
  }
];


// ══════════════════════════════
//  TEAM DATA (6 members)
//  Displayed on the About Us page
//  and individual profile pages
// ══════════════════════════════

const teamMembers = [
  {
    id: 1,
    name: 'J-rome M. Renon',
    role: 'Head of Product Development',
    bio: 'Guiding the vision and driving success! Passionate about building a trusted brand and leading the team to new heights. Committed to bringing you the best quality products and service. Let\'s achieve greatness together!',
    expertise: ['UI Design', 'Figma'],
    projectRole: 'Team Leader / UI Designer',
    image: 'renon.png'
  },
  {
    id: 2,
    name: 'Niel Aldrin Adamos',
    role: 'Head of Product Development',
    bio: 'Supporting the vision and serving you with care! Helping manage operations and ensure every customer has a wonderful shopping experience. Your trusted partner in beauty and business!',
    expertise: ['Research', 'UX'],
    projectRole: 'Head of Product Development',
    image: 'adamos.png'
  },
  {
    id: 3,
    name: 'Jaisa Mhae Calimquim',
    role: 'Head of Product Development',
    bio: 'Driven by creativity and curiosity. I enjoy playing ukelele and discovering ideas through videos. Always learning, always improving.',
    expertise: ['Design', 'CSS'],
    projectRole: 'Head of Product Development',
    image: 'calimquim.png'
  },
  {
    id: 4,
    name: 'Kyle Abrio',
    role: 'Head of Product Development',
    bio: 'Passionate about exploring the world of technology and digital design. I enjoy learning new skills that help me grow both creatively and technically, especially in areas like UI/UX design.',
    expertise: ['HTML', 'JavaScript'],
    projectRole: 'Head of Product Development',
    image: 'abrio.png'
  },
  {
    id: 5,
    name: 'Michael Anthony Moldes',
    role: 'Head of Product Development',
    bio: 'A UI designer who focuses on creating clean, user-friendly digital experiences. Enjoy turning ideas into intuitive interfaces that look great and feel easy to use',
    expertise: ['Node.js', 'SQL'],
    projectRole: 'Head of Product Development',
    image: 'moldes.png'
  },
  {
    id: 6,
    name: 'Mizzy Lea Mejia',
    role: 'Head of Product Development',
    bio: 'I am a passionate UI/UX designer focused on creating intuitive, user-friendly, and visually engaging digital experiences. I combine creativity with problem-solving to design interfaces that are both functional and meaningful for users',
    expertise: ['Management', 'Scrum'],
    projectRole: 'Head of Product Development',
    image: 'mejia.png'
  }
];


// ══════════════════════════════
//  APP STATE (in-memory variables)
//  These reset on page refresh
//  (no localStorage persistence)
// ══════════════════════════════

let cart = [];             // Array of { id, qty, selected } objects
let orders = [];           // Array of { id, qty, date } objects
let currentProduct = null; // The product object currently shown in detail view
let previousPage = 'products'; // Tracks which page user came from before detail view
let currentSlide = 0;     // Index of the currently visible carousel slide


// ══════════════════════════════
//  CAROUSEL
// ══════════════════════════════

/* Moves carousel left (-1) or right (+1) */
/* Modulo (%) makes it wrap around: last → first, first → last */
function moveSlide(dir) {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + dir + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

/* Jumps directly to a slide by index (used by dot indicators) */
function goToSlide(i) {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = i;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

/* Auto-advance carousel every 4 seconds (4000ms) */
setInterval(() => moveSlide(1), 4000);


// ══════════════════════════════
//  PAGE NAVIGATION (SPA)
// ══════════════════════════════

/* Switches between "pages" by toggling the .active CSS class */
/* Also highlights the active nav link and re-renders the page content */
function showPage(name) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Remove active highlight from all nav links
  document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));

  // Show the target page
  document.getElementById('page-' + name).classList.add('active');

  // Highlight the corresponding nav link (if it exists)
  const navEl = document.getElementById('nav-' + name);
  if (navEl) navEl.classList.add('active');

  // Scroll to top on every page switch
  window.scrollTo(0, 0);

  // Re-render content for the page that's now visible
  if (name === 'home')     renderHomeProducts();
  if (name === 'products') renderAllProducts();
  if (name === 'cart')     renderCart();
  if (name === 'orders')   renderOrders();
  if (name === 'about')    renderTeam();
}


// ══════════════════════════════
//  RENDER HELPERS
// ══════════════════════════════

/* Converts a numeric rating to a star string */
/* Math.round(4.7) = 5 → ★★★★★ */
/* Math.round(3.2) = 3 → ★★★☆☆ */
function renderStars(n) {
  return '★'.repeat(Math.round(n)) + '☆'.repeat(5 - Math.round(n));
}

/* Generates the HTML string for a product card */
/* template literals (backticks) allow embedding JS expressions with ${} */
/* event.stopPropagation() on buttons prevents the card's onclick from firing too */
function productCardHTML(p) {
  return `
    <div class="product-card" onclick="viewProduct(${p.id})">
      <div class="product-img">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-brand">${p.brand}</div>
        <div class="stars">${renderStars(p.rating)} <span style="color:#aaa;font-size:12px;">(${p.ratingCount.toLocaleString()})</span></div>
        <div class="product-price">₱${p.price.toFixed(2)}</div>
        <div class="product-actions">
          <button class="btn btn-outline" onclick="event.stopPropagation();addProductToCart(${p.id})">Cart</button>
          <button class="btn btn-pink" onclick="event.stopPropagation();buyProduct(${p.id})">Buy</button>
        </div>
      </div>
    </div>`;
}


// ══════════════════════════════
//  HOME PAGE
// ══════════════════════════════

/* Shows only the first 4 products in the Featured Products section */
/* Array.slice(0, 4) extracts items at index 0, 1, 2, 3 */
function renderHomeProducts() {
  document.getElementById('home-products').innerHTML =
    products.slice(0, 4).map(p => productCardHTML(p)).join('');
}


// ══════════════════════════════
//  PRODUCTS PAGE
// ══════════════════════════════

/* Renders ALL 20 products in the products grid */
function renderAllProducts() {
  document.getElementById('all-products').innerHTML =
    products.map(p => productCardHTML(p)).join('');
}

/* Filters products by category using ID ranges */
/* IDs were assigned deliberately: 1-5 = sunscreen, etc. */
function filterProducts(category) {
  let filtered = [];

  if (category === 'all') {
    filtered = products; // Show everything
  } else if (category === 'sunscreen') {
    filtered = products.filter(p => p.id >= 1 && p.id <= 5);
  } else if (category === 'serum') {
    filtered = products.filter(p => p.id >= 6 && p.id <= 10);
  } else if (category === 'cleanser') {
    filtered = products.filter(p => p.id >= 11 && p.id <= 15);
  } else if (category === 'moisturizer') {
    filtered = products.filter(p => p.id >= 16 && p.id <= 20);
  }

  // Re-render the grid with only the filtered products
  document.getElementById('all-products').innerHTML =
    filtered.map(p => productCardHTML(p)).join('');
}


// ══════════════════════════════
//  PRODUCT DETAIL PAGE
// ══════════════════════════════

/* Opens the product detail view for a given product ID */
/* Saves which page the user came from so the back button works correctly */
function viewProduct(id) {
  // Find the product object by its ID
  currentProduct = products.find(p => p.id === id);

  // Remember what page we're coming from (home, products, or cart)
  previousPage = document.querySelector('.page.active').id.replace('page-', '');

  // Populate all detail page elements with the product's data
  document.getElementById('detail-img').innerHTML =
    `<img src="${currentProduct.image}" alt="${currentProduct.name}">`;
  document.getElementById('detail-name').textContent = currentProduct.name;
  document.getElementById('detail-stars').innerHTML =
    `<span style="color:#f59e0b">${renderStars(currentProduct.rating)}</span>`;
  document.getElementById('detail-ratings-sold').textContent =
    `${currentProduct.ratingCount.toLocaleString()} ratings | ${currentProduct.sold.toLocaleString()} sold`;
  document.getElementById('detail-price').textContent = `₱${currentProduct.price.toFixed(2)}`;
  document.getElementById('detail-orig').textContent = `₱${currentProduct.orig.toFixed(2)}`;
  document.getElementById('detail-desc').textContent = currentProduct.desc;
  document.getElementById('detail-rating-num').textContent = currentProduct.rating.toFixed(1);
  document.getElementById('detail-rating-stars').innerHTML =
    `<span style="color:#f59e0b">${renderStars(currentProduct.rating)}</span>`;

  // Reset quantity input to 1 each time detail page opens
  document.getElementById('qty-input').value = 1;

  // Render customer reviews
  document.getElementById('reviews-container').innerHTML =
    currentProduct.reviews.map(r => `
      <div class="review-card">
        <div class="reviewer">${r.name}</div>
        <p class="review-text">${r.text}</p>
      </div>`).join('');

  // "You May Also Like" — show 4 other products (excluding the current one)
  const others = products.filter(p => p.id !== id).slice(0, 4);
  document.getElementById('also-like-products').innerHTML =
    others.map(p => productCardHTML(p)).join('');

  // Navigate to the detail page
  showPage('detail');
}

/* Back button on the detail page */
/* Goes back to wherever the user came from (home, products, cart) */
/* Fallback to 'products' if previousPage was somehow 'detail' */
function goBackFromDetail() {
  showPage(previousPage === 'detail' ? 'products' : previousPage);
}

/* Adjusts the quantity input on the detail page (+ or - buttons) */
/* Math.max(1, ...) ensures quantity never goes below 1 */
function changeQty(d) {
  const inp = document.getElementById('qty-input');
  inp.value = Math.max(1, parseInt(inp.value) + d);
}


// ══════════════════════════════
//  CART ACTIONS
// ══════════════════════════════

/* Called by "ADD TO CART" on the detail page */
/* Reads the current quantity from the input field */
function addToCart() {
  const qty = parseInt(document.getElementById('qty-input').value);
  addProductToCartById(currentProduct.id, qty);
}

/* Called by "Cart" button on product cards (qty defaults to 1) */
function addProductToCart(id) {
  addProductToCartById(id, 1);
}

/* Core cart add logic — shared by both addToCart() and addProductToCart() */
/* If the product is already in the cart, increases its quantity */
/* If it's new, pushes a new cart item with selected:false (not checked by default) */
function addProductToCartById(id, qty) {
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty += qty; // Increment existing item
  } else {
    cart.push({ id, qty, selected: false }); // Add new item
  }
  showToast('Added to cart! 🛍️');
}

/* "BUY NOW" on product detail page — bypasses cart, goes straight to orders */
function buyNow() {
  const qty = parseInt(document.getElementById('qty-input').value);
  orders.push({
    id: currentProduct.id,
    qty: qty,
    date: new Date().toLocaleDateString() // Current date as a string
  });
  showToast('Order placed successfully! 🎉');
  showPage('orders');
}

/* "Buy" on product cards — direct purchase with qty 1 */
function buyProduct(id) {
  orders.push({
    id: id,
    qty: 1,
    date: new Date().toLocaleDateString()
  });
  showToast('Order placed successfully! 🎉');
  showPage('orders');
}


// ══════════════════════════════
//  RENDER CART
// ══════════════════════════════

/* Builds and displays the entire cart UI */
/* Shows empty state if cart is empty, otherwise shows all cart items */
function renderCart() {
  const container = document.getElementById('cart-items-container');
  const footer = document.getElementById('cart-footer');

  if (cart.length === 0) {
    // Empty cart state
    container.innerHTML = `
      <div class="empty-cart">
        <div class="empty-icon">🛒</div>
        <p>Your cart is empty.</p>
        <button class="btn btn-pink" onclick="showPage('products')" style="margin-top:20px;">Shop Now</button>
      </div>`;
    footer.style.display = 'none'; // Hide total/checkout bar
  } else {
    footer.style.display = 'flex';
    container.innerHTML = cart.map(item => {
      // Find the full product data for this cart item
      const p = products.find(x => x.id === item.id);
      return `
        <div class="cart-item">
          <!-- Checkbox for selecting items before checkout -->
          <input type="checkbox" ${item.selected ? 'checked' : ''} onchange="toggleSelect(${item.id}, this)">
          <div class="cart-item-img">
            <img src="${p.image}" alt="${p.name}">
          </div>
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price">₱${p.price.toFixed(2)}</div>
          </div>
          <div class="cart-item-actions">
            <div class="qty-ctrl">
              <button onclick="cartChangeQty(${item.id}, -1)">−</button>
              <input type="number" value="${item.qty}" min="1"
                style="width:40px;text-align:center;border:none;outline:none;"
                onchange="setCartQty(${item.id}, this.value)">
              <button onclick="cartChangeQty(${item.id}, 1)">+</button>
            </div>
            <!-- Shows subtotal for this item (price × qty) -->
            <div style="font-weight:600;color:var(--mauve);min-width:70px;text-align:right;">
              ₱${(p.price * item.qty).toFixed(2)}
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑</button>
          </div>
        </div>`;
    }).join('');
    updateCartTotals(); // Recalculate and display totals
  }

  // Populate "You May Also Like" section with first 3 products
  document.getElementById('cart-also-like').innerHTML =
    products.slice(0, 3).map(p => productCardHTML(p)).join('');
  document.getElementById('cart-count').textContent = cart.length;
}

/* Toggles the selected state of a cart item (via checkbox) */
function toggleSelect(id, cb) {
  cart.find(i => i.id === id).selected = cb.checked;
  updateCartTotals(); // Recalculate totals without re-rendering the whole cart
}

/* Selects or deselects ALL cart items at once */
function selectAll(cb) {
  cart.forEach(i => i.selected = cb.checked);
  renderCart(); // Full re-render needed to update all checkboxes
}

/* Changes the quantity of a cart item by +1 or -1 */
/* Math.max(1, ...) prevents going below 1 */
function cartChangeQty(id, d) {
  const item = cart.find(i => i.id === id);
  item.qty = Math.max(1, item.qty + d);
  renderCart(); // Re-render to update displayed qty and subtotal
}

/* Sets cart item qty directly from the number input field */
/* parseInt with fallback to 1 handles empty/invalid input */
function setCartQty(id, v) {
  cart.find(i => i.id === id).qty = Math.max(1, parseInt(v) || 1);
  updateCartTotals();
}

/* Removes a product from the cart entirely */
/* Array.filter() returns a new array without the removed item */
function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  renderCart();
}

/* Recalculates and displays the total price of SELECTED items */
/* Uses Array.reduce() to sum up price × qty for all selected items */
function updateCartTotals() {
  const selected = cart.filter(i => i.selected);
  document.getElementById('selected-count').textContent = selected.length;
  const total = selected.reduce(
    (sum, item) => sum + products.find(p => p.id === item.id).price * item.qty, 0
  );
  document.getElementById('cart-total-price').textContent = '₱' + total.toFixed(2);
}

/* CHECKOUT: Moves all selected cart items to the orders array */
/* Then removes those items from the cart */
function checkout() {
  const selected = cart.filter(i => i.selected);
  if (!selected.length) {
    showToast('Please select items first.');
    return;
  }
  // Add each selected item to orders with today's date
  selected.forEach(item => orders.push({ ...item, date: new Date().toLocaleDateString() }));
  // Remove checked-out items from cart
  cart = cart.filter(i => !i.selected);
  showToast('Order placed! 🎉');
  showPage('orders');
}


// ══════════════════════════════
//  RENDER ORDERS
// ══════════════════════════════

/* Builds the My Orders page — shows each placed order as a card */
function renderOrders() {
  const container = document.getElementById('orders-container');
  if (!orders.length) {
    // Empty state
    container.innerHTML = `
      <div class="empty-cart">
        <div class="empty-icon">📦</div>
        <p>No orders yet.</p>
        <button class="btn btn-pink" onclick="showPage('products')" style="margin-top:20px;">Shop Now</button>
      </div>`;
  } else {
    container.innerHTML = orders.map(item => {
      const p = products.find(x => x.id === item.id);
      return `
        <div class="order-card">
          <div class="order-header">
            <div class="shop-name">📋 <strong>GLOWESSENCE</strong></div>
            <span class="to-pay">To pay</span>
          </div>
          <div class="order-body">
            <div class="order-img">
              <img src="${p.image}" alt="${p.name}">
            </div>
            <div class="order-info">
              <div class="order-name">${p.name}</div>
              <div class="order-qty">x${item.qty}</div>
            </div>
            <div class="order-price-row">
              <div class="order-item-price">₱${p.price.toFixed(2)}</div>
            </div>
          </div>
          <div class="order-footer">
            <!-- Ternary operator: if qty > 1, show "items", else show "item" -->
            <span class="order-total-label">Total ${item.qty} item${item.qty > 1 ? 's' : ''}:</span>
            <span class="order-total-amount">₱${(p.price * item.qty).toFixed(2)}</span>
            <button class="contact-seller-btn">CONTACT SELLER</button>
          </div>
        </div>`;
    }).join('');
  }
  // "You May Also Like" section on orders page
  document.getElementById('orders-also-like').innerHTML =
    products.slice(3, 7).map(p => productCardHTML(p)).join('');
}


// ══════════════════════════════
//  ABOUT / TEAM PAGE
// ══════════════════════════════

/* Renders the team grid (About Us page) */
/* Each card is clickable and opens that member's profile */
function renderTeam() {
  document.getElementById('team-grid').innerHTML = teamMembers.map(m => `
    <div class="team-card" onclick="viewProfile(${m.id})">
      <img src="${m.image}" alt="${m.name}">
      <div class="team-name">${m.name}</div>
      <div class="team-role">${m.role}</div>
    </div>`).join('');
}

/* Opens the individual profile page for a team member */
/* Populates all profile fields and shows other team members at the bottom */
function viewProfile(id) {
  const member = teamMembers.find(m => m.id === id);

  // Fill in all profile page elements
  document.getElementById('profile-avatar').innerHTML =
    `<img src="${member.image}" alt="${member.name}">`;
  document.getElementById('profile-name').textContent = member.name;
  document.getElementById('profile-role').textContent = member.role;
  document.getElementById('profile-bio').textContent = member.bio;

  // Render expertise tags as individual <span> elements
  document.getElementById('profile-tags').innerHTML =
    member.expertise.map(e => `<span class="tag">${e}</span>`).join('');

  document.getElementById('profile-project-role').textContent = member.projectRole;

  // Show all OTHER team members at the bottom (excluding the current profile)
  const others = teamMembers.filter(m => m.id !== id);
  document.getElementById('other-members').innerHTML = others.map(m => `
    <div class="member-mini" onclick="viewProfile(${m.id})">
      <div class="member-mini-avatar">
        <img src="${m.image}" alt="${m.name}">
      </div>
      <div>
        <div class="member-mini-name">${m.name}</div>
        <div class="member-mini-role">${m.role}</div>
      </div>
    </div>`).join('');

  // Manually switch to the profile page
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-profile').classList.add('active');
  window.scrollTo(0, 0);
}


// ══════════════════════════════
//  TOAST NOTIFICATION
// ══════════════════════════════

/* Shows a brief notification message that auto-disappears after 2.5 seconds */
/* Uses CSS class toggling — .show makes it visible, removing it hides it */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500); // Auto-hide after 2500ms
}


// ══════════════════════════════
//  INITIALIZATION
// ══════════════════════════════

/* Runs once when the DOM is fully loaded */
/* Renders the home page products on initial app load */
document.addEventListener('DOMContentLoaded', () => {
  renderHomeProducts();
});
