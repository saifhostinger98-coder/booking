// ========== CONFIGURATION ==========

  const CONFIG = {
    DISCOUNT: {
        active: true,
        percentage: 0.25, // 25% discount
        endDate: new Date('January 31, 2026 23:59:59'), // CHANGE THIS LINE ONLY       "
    },
    
  SPA_PACKAGE: {
    name: '3-Session Spa Package',
    applicableServices: ['moroccan', 'hairSpa', 'massage'],
    discount: 0.15, // 15% discount
    minSessions: 3,
  },
  CURRENCY: 'AED',
};

// ========== COUNTDOWN TIMER ==========
function initCountdownTimer() {
  const endDate = CONFIG.DISCOUNT.endDate.getTime();

  function updateTimer() {
    const now = Date.now();
    const timeLeft = endDate - now;

    if (timeLeft < 0) {
      document.getElementById('countdownTimer').innerHTML =
        '<span class="timer-expired">Offer Expired</span>';
      return;
    }

    const days = Math.floor(timeLeft / 86400000);
    const hours = Math.floor((timeLeft % 86400000) / 3600000);
    const minutes = Math.floor((timeLeft % 3600000) / 60000);
    const seconds = Math.floor((timeLeft % 60000) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(
      2,
      '0'
    );
    document.getElementById('minutes').textContent = String(minutes).padStart(
      2,
      '0'
    );
    document.getElementById('seconds').textContent = String(seconds).padStart(
      2,
      '0'
    );
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// ========== DISCOUNT FUNCTIONS ==========
function getDiscountedPrice(originalPrice) {
  return CONFIG.DISCOUNT.active
    ? Math.round(originalPrice * (1 - CONFIG.DISCOUNT.percentage))
    : originalPrice;
}

function isDiscountActive() {
  return (
    CONFIG.DISCOUNT.active && Date.now() < CONFIG.DISCOUNT.endDate.getTime()
  );
}

// ========== SERVICE DATABASE WITH ORIGINAL PRICES (25% discounted from original) ==========
const services = [
  // PACKAGES - ORIGINAL PRICES
  {
    id: 'pkg1',
    name: 'Royal Glow Package',
    price: 124,
    originalPrice: 165,
    category: 'package',
    desc: 'Moroccan Bath (Fawn) + Full Face Threading + Clean Up Facial',
  },
  {
    id: 'pkg2',
    name: 'Luxury Day Package',
    price: 199,
    originalPrice: 265,
    category: 'package',
    desc: 'Japanese Scalp Cleansing + Kadi Meni-Pedi + Clean Up Facial',
  },
  {
    id: 'pkg3',
    name: 'Complete Beauty Package',
    price: 356,
    originalPrice: 475,
    category: 'package',
    desc: 'Seven Step Moroccan Bath + Pearl Facial + Full Body Wax (without Bikini) ',
  },
  {
    id: 'pkg4',
    name: 'Spa & Massage Package',
    price: 221,
    originalPrice: 295,
    category: 'package',
    desc: 'Moroocan Bath 4 Steps + 60 Min Massage + Hair Spa Classic',
  },
  {
    id: 'pkg5',
    name: 'Bridal Preparation Package',
    price: 435,
    originalPrice: 580,
    category: 'package',
    desc: 'Seven Step Stag Bath + Dr. Renaud Facial + Cat Eye Lashes + Kadi Russian Manicure',
  },
  {
    id: 'pkg6',
    name: 'Quick Beauty Package',
    price: 101,
    originalPrice: 135,
    category: 'package',
    desc: 'Clean Up Facial + Eyebrows Threading + Upper Lip Threading + Manicure & Pedicure',
  },

  // EYELASH SERVICES
  {
    id: 'e1',
    name: 'Cat Eye Lashes',
    price: 94,
    originalPrice: 125,
    category: 'eyelash',
    desc: 'Elegant cat eye effect',
  },
  {
    id: 'e2',
    name: 'Classic Lashes',
    price: 56,
    originalPrice: 75,
    category: 'eyelash',
    desc: 'Natural looking classic eyelash extensions',
  },
  {
    id: 'e3',
    name: 'Wipsy Lashes',
    price: 94,
    originalPrice: 125,
    category: 'eyelash',
    desc: 'Wispy, feathery look',
  },
  {
    id: 'e4',
    name: '3 by 3 Lashes',
    price: 56,
    originalPrice: 75,
    category: 'eyelash',
    desc: 'Volume lash extensions',
  },
  {
    id: 'e5',
    name: 'Cluster Lashes',
    price: 75,
    originalPrice: 100,
    category: 'eyelash',
    desc: 'Cluster eyelash application',
  },

  // NAIL SERVICES
  {
    id: 'n1',
    name: 'Kadi Meni-Pedi',
    price: 75,
    originalPrice: 100,
    category: 'nails',
    desc: 'Professional Manicure + Luxury Pedicure + 10 Min Massage',
  },
  {
    id: 'n2',
    name: 'Kadi Combo',
    price: 120,
    originalPrice: 160,
    category: 'nails',
    desc: 'Manicure & Pedicure + Gelish Colour + 10 Min Massage',
  },
  {
    id: 'n3',
    name: 'Kadi Russian',
    price: 263,
    originalPrice: 350,
    category: 'nails',
    desc: 'Russian Manicure + Pedicure with Foot Spa + Gelish Colour & Paint + Full Massage',
  },
  {
    id: 'n4',
    name: 'Acrylic Nails',
    price: 225,
    originalPrice: 300,
    category: 'nails',
    desc: 'Full set acrylic nails',
  },
  {
    id: 'n5',
    name: 'Builder Gel',
    price: 113,
    originalPrice: 150,
    category: 'nails',
    desc: 'Builder gel application',
  },
  {
    id: 'n6',
    name: 'Fake Nails',
    price: 75,
    originalPrice: 100,
    category: 'nails',
    desc: 'Artificial nails application',
  },

  // MOROCCAN BATH
  {
    id: 'm1',
    name: 'Fawn Bath',
    price: 75,
    originalPrice: 100,
    category: 'moroccan',
    desc: 'Moroccan Soap + 15 Min Steam + Lufa Scrubbing + Shampoo & Conditioner',
  },
  {
    id: 'm2',
    name: 'Yearling Bath',
    price: 113,
    originalPrice: 150,
    category: 'moroccan',
    desc: 'Moroccan Soap & Steam + Lufa Scrubbing + Oudh Scrub + Hair Mask + Shampoo & Conditioner',
  },
  {
    id: 'm3',
    name: 'Seven Step Stag Bath',
    price: 150,
    originalPrice: 200,
    category: 'moroccan',
    desc: 'Full Moroccan Ritual with 7 steps',
  },

  // FACIAL TREATMENTS
  {
    id: 'f1',
    name: 'Clean Up',
    price: 38,
    originalPrice: 50,
    category: 'facial',
    desc: 'Basic facial cleaning',
  },
  {
    id: 'f2',
    name: 'Fruit Facial',
    price: 56,
    originalPrice: 75,
    category: 'facial',
    desc: 'Refreshing fruit facial',
  },
  {
    id: 'f3',
    name: 'VLCC Facial',
    price: 101,
    originalPrice: 135,
    category: 'facial',
    desc: 'VLCC professional facial',
  },
  {
    id: 'f4',
    name: 'Pearl Facial',
    price: 131,
    originalPrice: 175,
    category: 'facial',
    desc: 'Luxury pearl facial treatment',
  },
  {
    id: 'f5',
    name: 'Dr. Renaud Facial',
    price: 169,
    originalPrice: 225,
    category: 'facial',
    desc: 'Premium Dr. Renaud facial',
  },

  // HAIR SPA
  {
    id: 'h1',
    name: 'Classic Hair Spa',
    price: 56,
    originalPrice: 75,
    category: 'hairSpa',
    desc: 'Classic hair spa treatment for nourishment and relaxation',
  },
  {
    id: 'h2',
    name: 'Japanese Head Spa (Sakura Therapy)',
    price: 150,
    originalPrice: 200,
    category: 'hairSpa',
    desc: 'Scalp Cleansing + 15 Min Scalp Massage + Hot Japanese Hydra Massage + Hair Treatment + Coconut Face Mask + Hair Steam + Hand & Feet Massage + Quick Dry Wash - 60 Minutes',
  },
  {
    id: 'h3',
    name: 'Japanese Head Spa (Hana Therapy)',
    price: 113,
    originalPrice: 150,
    category: 'hairSpa',
    desc: 'Scalp Cleansing + 5 Min Scalp Massage + Hot Japanese Hydra Massage + Hair Treatment + Coconut Face Mask + Hair Steam + Quick Dry Wash - 45 Minutes',
  },
  {
    id: 'h4',
    name: 'Chinese Herbal Head Spa',
    price: 188,
    originalPrice: 250,
    category: 'hairSpa',
    desc: 'Scalp Cleansing + 15 Min Scalp Massage + Hot Hydra Massage + Natural Chinese Herbs Treatment + Hair Steam + Quick Dry Wash + Relaxation Massage - 60 Minutes',
  },

  // HAIR CARE
  {
    id: 'h5',
    name: 'Keratin Treatment',
    price: 225,
    originalPrice: 299,
    category: 'hairCare',
    desc: 'Price depends on hair length (199-399 AED)',
  },
  {
    id: 'h6',
    name: 'Hair Protein Treatment',
    price: 225,
    originalPrice: 299,
    category: 'hairCare',
    desc: 'Price depends on hair length (199-399 AED)',
  },
  {
    id: 'h7',
    name: 'Hair Color',
    price: 225,
    originalPrice: 300,
    category: 'hairCare',
    desc: 'Price depends on hair length (150-350 AED)',
  },
  {
    id: 'h8',
    name: 'Root Touch Up',
    price: 113,
    originalPrice: 150,
    category: 'hairCare',
    desc: 'Root touch up coloring service',
  },
  {
    id: 'h9',
    name: 'Highlights',
    price: 225,
    originalPrice: 300,
    category: 'hairCare',
    desc: 'Price depends on hair length (150-350 AED)',
  },

  // MASSAGE THERAPY
  {
    id: 'ma1',
    name: '30 Minute Full Body Massage',
    price: 64,
    originalPrice: 85,
    category: 'massage',
    desc: '30 minutes full body relaxation',
  },
  {
    id: 'ma2',
    name: '60 Minute Full Body Massage',
    price: 113,
    originalPrice: 150,
    category: 'massage',
    desc: '60 minutes full body relaxation',
  },
  {
    id: 'ma3',
    name: '90 Minute Full Body Massage',
    price: 150,
    originalPrice: 200,
    category: 'massage',
    desc: '90 minutes full body relaxation',
  },

  // THREADING
  {
    id: 't1',
    name: 'Upper Lip Threading',
    price: 8,
    originalPrice: 10,
    category: 'threading',
    desc: 'Precision upper lip threading',
  },
  {
    id: 't2',
    name: 'Chin Threading',
    price: 8,
    originalPrice: 10,
    category: 'threading',
    desc: 'Chin area threading',
  },
  {
    id: 't3',
    name: 'Forehead Threading',
    price: 8,
    originalPrice: 10,
    category: 'threading',
    desc: 'Forehead threading',
  },
  {
    id: 't4',
    name: 'Eyebrows Threading',
    price: 19,
    originalPrice: 25,
    category: 'threading',
    desc: 'Eyebrow shaping with threading',
  },
  {
    id: 't5',
    name: 'Full Face Threading',
    price: 49,
    originalPrice: 65,
    category: 'threading',
    desc: 'Complete face threading',
  },

  // WAXING
  {
    id: 'w1',
    name: 'Underarms Waxing',
    price: 19,
    originalPrice: 25,
    category: 'waxing',
    desc: 'Underarm waxing',
  },
  {
    id: 'w2',
    name: 'Half Arms Waxing',
    price: 26,
    originalPrice: 35,
    category: 'waxing',
    desc: 'Half arms waxing',
  },
  {
    id: 'w3',
    name: 'Full Arms Waxing',
    price: 34,
    originalPrice: 45,
    category: 'waxing',
    desc: 'Full arms waxing',
  },
  {
    id: 'w4',
    name: 'Half Legs Waxing',
    price: 30,
    originalPrice: 40,
    category: 'waxing',
    desc: 'Half legs waxing',
  },
  {
    id: 'w5',
    name: 'Full Legs Waxing',
    price: 41,
    originalPrice: 55,
    category: 'waxing',
    desc: 'Full legs waxing',
  },
  {
    id: 'w6',
    name: 'Bikini Line Waxing',
    price: 45,
    originalPrice: 60,
    category: 'waxing',
    desc: 'Bikini line waxing',
  },
  {
    id: 'w7',
    name: 'Full Bikini Waxing',
    price: 68,
    originalPrice: 90,
    category: 'waxing',
    desc: 'Full bikini waxing',
  },
  {
    id: 'w8',
    name: 'Full Body Wax (without Bikini)',
    price: 150,
    originalPrice: 200,
    category: 'waxing',
    desc: 'Complete body waxing excluding bikini area',
  },
  {
    id: 'w9',
    name: 'Full Body Wax (with Bikini)',
    price: 173,
    originalPrice: 230,
    category: 'waxing',
    desc: 'Complete body waxing including bikini area',
  },

  // BLEACH
  {
    id: 'b1',
    name: 'Full Face Bleach',
    price: 41,
    originalPrice: 55,
    category: 'bleach',
    desc: 'Complete face bleaching',
  },
  {
    id: 'b2',
    name: 'Full Body Bleach (Special)',
    price: 135,
    originalPrice: 180,
    category: 'bleach',
    desc: 'Complete body bleaching treatment',
  },

  // HAIR STYLING SERVICES (with 25% discount)
  {
    id: 'hs1',
    name: 'Kids Cut (below 9 Years)',
    price: 38,
    originalPrice: 50,
    category: 'hairStyling',
    desc: 'Haircut for children under 9 years',
  },
  {
    id: 'hs2',
    name: 'Hair Trim (Straight/U Cut/V Cut)',
    price: 38,
    originalPrice: 50,
    category: 'hairStyling',
    desc: 'Basic hair trimming service',
  },
  {
    id: 'hs3',
    name: 'Fringes',
    price: 19,
    originalPrice: 25,
    category: 'hairStyling',
    desc: 'Fringe cutting and styling',
  },
  {
    id: 'hs4',
    name: 'Hair Wash & Conditioning',
    price: 38,
    originalPrice: 50,
    category: 'hairStyling',
    desc: 'Basic hair wash and conditioning',
  },

  {
    id: 'hs6',
    name: 'Hair Wash & Conditioning (Keratin Treated)',
    price: 56,
    originalPrice: 75,
    category: 'hairStyling',
    desc: 'Special care for keratin treated hair',
  },
  {
    id: 'hs7',
    name: 'Hair Wash & Blow Dry Straight (Short)',
    price: 45,
    originalPrice: 60,
    category: 'hairStyling',
    desc: 'Wash and blow dry for short hair',
  },
  {
    id: 'hs8',
    name: 'Hair Wash & Blow Dry Straight (Medium)',
    price: 56,
    originalPrice: 75,
    category: 'hairStyling',
    desc: 'Wash and blow dry for medium length hair',
  },
  {
    id: 'hs9',
    name: 'Hair Wash & Blow Dry Straight (Long)',
    price: 75,
    originalPrice: 100,
    category: 'hairStyling',
    desc: 'Wash and blow dry for long hair',
  },
  {
    id: 'hs10',
    name: 'Hair Wash & Blow Dry Curl (Short)',
    price: 56,
    originalPrice: 75,
    category: 'hairStyling',
    desc: 'Wash and curly blow dry for short hair',
  },
  {
    id: 'hs11',
    name: 'Hair Wash & Blow Dry Curl (Medium)',
    price: 75,
    originalPrice: 100,
    category: 'hairStyling',
    desc: 'Wash and curly blow dry for medium hair',
  },
  {
    id: 'hs12',
    name: 'Hair Wash & Blow Dry Curl (Long)',
    price: 90,
    originalPrice: 120,
    category: 'hairStyling',
    desc: 'Wash and curly blow dry for long hair',
  },
  {
    id: 'hs13',
    name: 'Flat Iron',
    price: 90,
    originalPrice: 120,
    category: 'hairStyling',
    desc: 'Flat iron styling (starting price)',
  },
  {
    id: 'hs14',
    name: 'Curls',
    price: 90,
    originalPrice: 120,
    category: 'hairStyling',
    desc: 'Curl styling (starting price)',
  },
  {
    id: 'hs15',
    name: 'Simple Hairstyle',
    price: 75,
    originalPrice: 100,
    category: 'hairStyling',
    desc: 'Basic hairstyling service',
  },

  // SHAMA
  {
    id: 's1',
    name: 'Eyebrows Shama',
    price: 23,
    originalPrice: 30,
    category: 'shama',
    desc: 'Eyebrow shaping with shama',
  },
  {
    id: 's2',
    name: 'Upper Lips Shama',
    price: 8,
    originalPrice: 10,
    category: 'shama',
    desc: 'Upper lip shama',
  },
  {
    id: 's3',
    name: 'Chin Shama',
    price: 11,
    originalPrice: 15,
    category: 'shama',
    desc: 'Chin area shama',
  },
  {
    id: 's4',
    name: 'Forehead Shama',
    price: 15,
    originalPrice: 20,
    category: 'shama',
    desc: 'Forehead shama',
  },
  {
    id: 's5',
    name: 'Full Face Shama',
    price: 45,
    originalPrice: 60,
    category: 'shama',
    desc: 'Complete face shama treatment',
  },
];

// ========== APP STATE ==========
let cart = JSON.parse(localStorage.getItem('alkadi_cart') || '[]');
let currentCategory = 'all';
let searchTerm = '';

const categories = [
  'all',
  'package',
  'eyelash',
  'nails',
  'facial',
  'massage',
  'waxing',
  'threading',
  'hairSpa',
  'hairCare',
  'moroccan',
  'bleach',
  'shama',
  'hairStyling',
];

const categoryNames = {
  all: 'All Services',
  package: 'Packages',
  eyelash: 'Eyelash',
  nails: 'Nails',
  facial: 'Facial',
  massage: 'Massage',
  waxing: 'Waxing',
  threading: 'Threading',
  hairSpa: 'Hair Spa',
  hairCare: 'Hair Care',
  hairStyling: 'Hair Styling',
  moroccan: 'Moroccan Bath',
  bleach: 'Bleach',
  shama: 'Shama',
};

// ========== UTILITY FUNCTIONS ==========
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-AE', {
    style: 'currency',
    currency: 'AED',
    minimumFractionDigits: 0,
  }).format(amount);
}

function checkSpaPackageEligibility() {
  let spaCount = 0;
  let totalSpaValue = 0;
  let spaServices = [];

  cart.forEach((item) => {
    const service = services.find((s) => s.id === item.id);
    if (
      service &&
      CONFIG.SPA_PACKAGE.applicableServices.includes(service.category)
    ) {
      spaServices.push({ ...item, category: service.category });
      spaCount += item.quantity;
      totalSpaValue += item.price * item.quantity;
    }
  });

  const qualified = spaCount >= CONFIG.SPA_PACKAGE.minSessions;
  return {
    qualified,
    discountAmount: qualified ? totalSpaValue * CONFIG.SPA_PACKAGE.discount : 0,
    currentCount: spaCount,
    missingCount: Math.max(0, CONFIG.SPA_PACKAGE.minSessions - spaCount),
    totalSpaValue: totalSpaValue,
    spaServices: spaServices,
  };
}

// ========== RENDER FUNCTIONS ==========
function renderServices() {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;

  let filtered = services;
  if (currentCategory !== 'all')
    filtered = filtered.filter((s) => s.category === currentCategory);
  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    filtered = filtered.filter(
      (s) =>
        s.name.toLowerCase().includes(term) ||
        s.desc.toLowerCase().includes(term)
    );
  }

  grid.innerHTML = filtered
    .map((service) => {
      const cartItem = cart.find((item) => item.id === service.id);
      const quantity = cartItem ? cartItem.quantity : 0;
      const displayPrice = isDiscountActive()
        ? service.price
        : service.originalPrice;

      return `
            <div class="service-card">
                <div class="service-name">${service.name}</div>
                <div class="service-desc">${service.desc}</div>
                ${
                  isDiscountActive()
                    ? `
                    <div class="price-container">
                        <span class="original-price">${formatCurrency(
                          service.originalPrice
                        )}</span>
                        <span class="discounted-price">${formatCurrency(
                          service.price
                        )}</span>
                        <span class="discount-badge">25% OFF</span>
                    </div>
                `
                    : `<div class="service-price">${formatCurrency(
                        service.originalPrice
                      )}</div>`
                }
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="updateQuantity('${
                      service.id
                    }', -1, event)">-</button>
                    <span class="qty-display">${quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity('${
                      service.id
                    }', 1, event)">+</button>
                </div>
                <button class="add-to-cart ${
                  quantity > 0 ? 'in-cart' : ''
                }" onclick="addToCart('${service.id}')">
                    ${quantity > 0 ? '✓' : '+'}
                </button>
            </div>
        `;
    })
    .join('');
}

function initCategories() {
  const container = document.getElementById('categoriesContainer');
  if (!container) return;

  container.innerHTML = categories
    .map(
      (category) => `
        <button class="category-btn ${category === 'all' ? 'active' : ''}" 
                data-category="${category}" 
                onclick="filterCategory('${category}')">
            ${categoryNames[category] || category}
        </button>
    `
    )
    .join('');
}

// ========== CART FUNCTIONS ==========
function addToCart(serviceId) {
  const service = services.find((s) => s.id === serviceId);
  if (!service) return;

  const cartPrice = isDiscountActive() ? service.price : service.originalPrice;
  const existingItem = cart.find((item) => item.id === serviceId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: service.id,
      name: service.name,
      price: cartPrice,
      originalPrice: service.originalPrice,
      quantity: 1,
    });
  }

  saveCart();
  updateCartDisplay();
  renderServices();
}

function updateQuantity(serviceId, change, event) {
  if (event) event.stopPropagation();

  const index = cart.findIndex((item) => item.id === serviceId);

  if (index === -1 && change > 0) {
    addToCart(serviceId);
    return;
  }

  if (index !== -1) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
    saveCart();
    updateCartDisplay();
    renderServices();
  }
}

function removeFromCart(serviceId, event) {
  if (event) event.stopPropagation();
  cart = cart.filter((item) => item.id !== serviceId);
  saveCart();
  updateCartDisplay();
  renderServices();
}

function saveCart() {
  localStorage.setItem('alkadi_cart', JSON.stringify(cart));
}

function calculateTotals() {
  const spaPackage = checkSpaPackageEligibility();
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const originalSubtotal = cart.reduce(
    (total, item) => total + item.originalPrice * item.quantity,
    0
  );
  const decDiscount = originalSubtotal - subtotal;
  const spaDiscount = spaPackage.qualified ? spaPackage.discountAmount : 0;
  const total = subtotal - spaDiscount;

  return {
    originalSubtotal,
    subtotal,
    decDiscount,
    spaDiscount,
    total,
    spaPackage,
  };
}

// ========== SPA PACKAGE SUGGESTION ==========
function displaySpaPackageSuggestion() {
  const cartItems = document.getElementById('cartItems');
  if (!cartItems) return;

  const spaPackage = checkSpaPackageEligibility();

  // Don't show if no spa services at all
  if (spaPackage.currentCount === 0) return;

  // Find recommended services to complete the package
  const recommendedServices = services
    .filter(
      (service) =>
        CONFIG.SPA_PACKAGE.applicableServices.includes(service.category) &&
        !cart.find((item) => item.id === service.id)
    )
    .slice(0, 3);

  let spaPackageHTML = '';

  if (spaPackage.currentCount >= 3) {
    // Success state - package unlocked
    spaPackageHTML = `
            <div class="spa-package-suggestion">
                <div class="package-header">
                    <div class="package-icon">🎉</div>
                    <div class="package-text">
                        <div class="package-title">
                            Spa Package Unlocked <span class="package-badge">15% OFF</span>
                        </div>
                        <div class="package-desc">
                            You get ${formatCurrency(
                              spaPackage.discountAmount
                            )} off your spa services
                        </div>
                    </div>
                </div>
                
                <div class="package-success">
                    <div class="success-icon">✓</div>
                    <div class="success-message">
                        <strong>Package Applied!</strong> <span class="success-discount">${formatCurrency(
                          spaPackage.discountAmount
                        )} discount added</span>
                    </div>
                </div>
                
                <div class="package-benefits">
                    <div class="benefit">
                        <span class="benefit-icon">✓</span>
                        <span class="benefit-text">3+ spa services</span>
                    </div>
                    <div class="benefit">
                        <span class="benefit-icon">✓</span>
                        <span class="benefit-text">15% discount</span>
                    </div>
                    <div class="benefit">
                        <span class="benefit-icon">✓</span>
                        <span class="benefit-text">Valid forever</span>
                    </div>
                </div>
            </div>
        `;
  } else {
    // Progress state - need more services
    spaPackageHTML = `
            <div class="spa-package-suggestion">
                <div class="package-header">
                    <div class="package-icon">🛁</div>
                    <div class="package-text">
                        <div class="package-title">
                            3-Session Spa Package <span class="package-badge">15% OFF</span>
                        </div>
                        <div class="package-desc">
                            Book 3 spa services (Moroccan, Hair Spa, Massage) & save 15%
                        </div>
                    </div>
                </div>
                
                <div class="package-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${
                          (spaPackage.currentCount / 3) * 100
                        }%"></div>
                    </div>
                    <div class="progress-text">${
                      spaPackage.currentCount
                    }/3</div>
                </div>
                
                <div class="package-cta">
                    <div class="cta-text">
                        Add ${spaPackage.missingCount} more for 15% off
                    </div>
                    ${
                      recommendedServices.length > 0
                        ? `
                        <button class="cta-button" onclick="addToCart('${recommendedServices[0].id}')">
                            + Add Service
                        </button>
                    `
                        : ''
                    }
                </div>
                
                ${
                  recommendedServices.length > 0
                    ? `
                    <div class="quick-add-services">
                        ${recommendedServices
                          .map(
                            (service) => `
                            <button class="quick-service" onclick="addToCart('${service.id}')" title="${service.name}">
                                <span class="quick-service-name">${service.name}</span>
                                <span class="quick-service-price">${service.price} AED</span>
                            </button>
                        `
                          )
                          .join('')}
                    </div>
                `
                    : ''
                }
                
                <div class="package-benefits">
                    <div class="benefit">
                        <span class="benefit-icon">🔄</span>
                        <span class="benefit-text">Mix & match</span>
                    </div>
                    <div class="benefit">
                        <span class="benefit-icon">⏱️</span>
                        <span class="benefit-text">Valid forever</span>
                    </div>
                    <div class="benefit">
                        <span class="benefit-icon">💎</span>
                        <span class="benefit-text">Save 15%</span>
                    </div>
                </div>
            </div>
        `;
  }

  // Insert at the beginning of cart items
  const existingContent = cartItems.innerHTML;
  cartItems.innerHTML = spaPackageHTML + existingContent;
}

function updateCartDisplay() {
  // Update cart badge
  const badge = document.getElementById('cartBadge');
  if (badge) {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }

  const totals = calculateTotals();
  const subtotalEl = document.getElementById('subtotal');
  const discountEl = document.getElementById('discount');
  const totalEl = document.getElementById('total');

  if (subtotalEl)
    subtotalEl.textContent = formatCurrency(totals.originalSubtotal);
  if (discountEl)
    discountEl.textContent = `-${formatCurrency(totals.decDiscount)}`;
  if (totalEl) totalEl.textContent = formatCurrency(totals.total);

  const cartItems = document.getElementById('cartItems');
  if (!cartItems) return;

  // Clear cart items first
  cartItems.innerHTML = '';

  // Display spa package suggestion FIRST
  displaySpaPackageSuggestion();

  if (cart.length === 0) {
    cartItems.innerHTML +=
      '<p style="text-align:center;padding:40px;color:var(--text-medium)">Your cart is empty</p>';
  } else {
    cart.forEach((item) => {
      const cartItemDiv = document.createElement('div');
      cartItemDiv.className = 'cart-item';
      cartItemDiv.innerHTML = `
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">
                        ${
                          item.price !== item.originalPrice
                            ? `<span class="original-price">${formatCurrency(
                                item.originalPrice
                              )}</span>`
                            : ''
                        }
                        ${formatCurrency(item.price)} each
                    </div>
                </div>
                <div class="cart-item-controls">
                    <div class="cart-quantity-controls">
                        <button class="cart-qty-btn" onclick="updateQuantity('${
                          item.id
                        }', -1, event)">-</button>
                        <span class="cart-qty-display">${item.quantity}</span>
                        <button class="cart-qty-btn" onclick="updateQuantity('${
                          item.id
                        }', 1, event)">+</button>
                    </div>
                    <div class="cart-item-total">
                        <div class="cart-item-total-amount">${formatCurrency(
                          item.price * item.quantity
                        )}</div>
                        <button class="cart-remove-btn" onclick="removeFromCart('${
                          item.id
                        }', event)" title="Remove">×</button>
                    </div>
                </div>
            `;
      cartItems.appendChild(cartItemDiv);
    });
  }

  // Add spa package discount row if applicable
  const existingSpaRow = document.querySelector('.spa-discount-row');
  if (existingSpaRow) existingSpaRow.remove();

  if (totals.spaPackage.qualified) {
    const cartTotals = document.querySelector('.cart-totals');
    if (cartTotals) {
      const row = document.createElement('div');
      row.className = 'total-row spa-discount-row';
      row.innerHTML = `<span>Spa Package Discount (15%):</span><span>-${formatCurrency(
        totals.spaDiscount
      )}</span>`;
      cartTotals.insertBefore(row, cartTotals.children[1]);
    }
  }

  // Update button texts - FIXED: Show "Book" when items in cart, "Inquire" when empty
  const callBtnText = document.querySelector('.call-booking-btn .btn-text');
  const whatsappBtnText = document.querySelector('#checkoutBtn .btn-text');
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (callBtnText && whatsappBtnText) {
    if (itemCount > 0) {
      callBtnText.textContent = `Call to Book (${itemCount} items)`;
      whatsappBtnText.textContent = `Book on WhatsApp (${itemCount} items)`;
    } else {
      callBtnText.textContent = 'Call to Inquire';
      whatsappBtnText.textContent = 'Inquire on WhatsApp';
    }
  }
}

// ========== UI FUNCTIONS ==========
function filterCategory(category) {
  currentCategory = category;
  searchTerm = '';
  const searchBox = document.getElementById('searchBox');
  if (searchBox) searchBox.value = '';

  document.querySelectorAll('.category-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.category === category);
  });

  renderServices();
}

function searchServices() {
  const searchBox = document.getElementById('searchBox');
  if (searchBox) {
    searchTerm = searchBox.value.trim().toLowerCase();
    renderServices();
  }
}

function openCart() {
  const sidebar = document.getElementById('cartSidebar');
  if (sidebar) sidebar.classList.add('active');
}

function closeCart() {
  const sidebar = document.getElementById('cartSidebar');
  if (sidebar) sidebar.classList.remove('active');
}

function callToBook() {
  window.location.href = 'tel:+971559231713';
}

function checkout() {
  const totals = calculateTotals();
  let message =
    cart.length === 0
      ? 'Hello from Al Kadi Beauty Centre website!\n\nI have some questions about your services. Could you please help me?'
      : `🌟 *AL KADI BEAUTY CENTRE - BOOKING REQUEST* 🌟\n\n*ORDER DETAILS:*\n\n${cart
          .map(
            (item, i) =>
              `${i + 1}. *${item.name}*\n   Quantity: ${
                item.quantity
              }\n   Price: ${item.price} AED each\n   Total: ${
                item.price * item.quantity
              } AED\n\n`
          )
          .join('')}---\n*ORDER SUMMARY:*\nTotal Items: ${cart.reduce(
          (sum, item) => sum + item.quantity,
          0
        )}\n` +
        `Subtotal: ${totals.originalSubtotal.toFixed(0)} AED\n` +
        (totals.spaPackage.qualified
          ? `Spa Package Discount (15%): -${totals.spaDiscount.toFixed(
              0
            )} AED\n`
          : '') +
        `Discount (25% New Year Offer): -${totals.decDiscount.toFixed(
          0
        )} AED\n` +
        `*GRAND TOTAL: ${totals.total.toFixed(
          0
        )} AED*\n\n---\n*SALON INFORMATION:*\n` +
        `📍 Address: Al Kadi Beauty Centre, Doha Building, New Muwaileh, Sharjah\n📞 Phone: +971 55 923 1713\n\n` +
        `Please confirm availability and book these services. Thank you!`;

  window.open(
    `https://wa.me/971559231713?text=${encodeURIComponent(message)}`,
    '_blank'
  );
}

function initFAQ() {
  document.querySelectorAll('.faq-question').forEach((question) => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const answer = question.nextElementSibling;
      const isActive = faqItem.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach((item) => {
        item.classList.remove('active');
        item.querySelector('.faq-answer').classList.remove('open');
      });

      if (!isActive) {
        faqItem.classList.add('active');
        answer.classList.add('open');
      }
    });
  });
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
  initCountdownTimer();
  initCategories();
  renderServices();
  updateCartDisplay();
  initFAQ();

  // Event Listeners
  const searchBox = document.getElementById('searchBox');
  if (searchBox) searchBox.addEventListener('input', searchServices);

  document.addEventListener('click', (e) => {
    const sidebar = document.getElementById('cartSidebar');
    const toggle = document.getElementById('cartToggle');
    if (
      sidebar &&
      toggle &&
      sidebar.classList.contains('active') &&
      !sidebar.contains(e.target) &&
      !toggle.contains(e.target)
    ) {
      closeCart();
    }
  });
});

// Global exports
window.filterCategory = filterCategory;
window.searchServices = searchServices;
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.openCart = openCart;
window.closeCart = closeCart;
window.checkout = checkout;
window.callToBook = callToBook;
