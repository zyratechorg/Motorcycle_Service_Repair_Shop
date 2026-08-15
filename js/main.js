/* ==========================================================================
   MOTOTOFORGE MOTORCYCLE SHOP & SERVICE - CORE JAVASCRIPT
   Features: Theme Switcher, LTR/RTL Layout Switcher, Active Nav, Cost Estimator, Modal, FAQ
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initThemeSystem();
  initRTLSystem();
  initNavSystem();
  initShopStatus();
  initFAQAccordion();
  initCostCalculator();
  initBikeFilters();
  initModals();
  initForms();
});

/* --------------------------------------------------------------------------
   1. COLOR THEME & DARK/LIGHT MODE SYSTEM
   -------------------------------------------------------------------------- */
function initThemeSystem() {
  const savedTheme = localStorage.getItem('motoforge_theme') || 'red';
  const savedMode = localStorage.getItem('motoforge_mode') || 'dark';

  setTheme(savedTheme);
  setMode(savedMode);

  // Theme Dropdown Toggle
  const themeBtn = document.getElementById('theme-toggle-btn');
  const themeDropdown = document.getElementById('theme-dropdown');

  if (themeBtn && themeDropdown) {
    themeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      themeDropdown.classList.toggle('show');
    });

    document.addEventListener('click', () => {
      themeDropdown.classList.remove('show');
    });
  }

  // Color options click
  document.querySelectorAll('.theme-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      const selectedTheme = opt.getAttribute('data-set-theme');
      setTheme(selectedTheme);
    });
  });

  // Light/Dark mode toggle
  const modeBtn = document.getElementById('mode-toggle-btn');
  if (modeBtn) {
    modeBtn.addEventListener('click', () => {
      const currentMode = document.documentElement.getAttribute('data-mode') || 'dark';
      const newMode = currentMode === 'dark' ? 'light' : 'dark';
      setMode(newMode);
    });
  }
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('motoforge_theme', theme);
}

function setMode(mode) {
  document.documentElement.setAttribute('data-mode', mode);
  localStorage.setItem('motoforge_mode', mode);
  const icon = document.querySelector('#mode-toggle-btn i');
  if (icon) {
    icon.className = mode === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
}

/* --------------------------------------------------------------------------
   2. RTL / LTR DYNAMIC SWITCHER
   -------------------------------------------------------------------------- */
const translations = {
  ltr: {
    home: "Home",
    about: "About Us",
    services: "Services & Repair",
    inventory: "Bikes & Inventory",
    contact: "Contact Us",
    book: "Book Service",
    heroTitle: "Born to <em>Ride</em>, Built to <em>Perform</em>",
    heroDesc: "Precision motorcycle servicing, certified pre-owned bikes, and high-performance custom builds. Rider owned since 1992.",
    openNow: "OPEN NOW",
    closedNow: "CLOSED"
  },
  rtl: {
    home: "الرئيسية",
    about: "عن الشركة",
    services: "الخدمات والصيانة",
    inventory: "المعرض والدراجات",
    contact: "اتصل بنا",
    book: "احجز صيانة",
    heroTitle: "وُلدت <em>للقيادة</em>، بُنيت <em>للأداء</em>",
    heroDesc: "صيانة دقيقة للدراجات النارية، دراجات معتمدة، وتعديلات عالية الأداء. بأسلوب المحترفين منذ عام 1992.",
    openNow: "مفتوح الآن",
    closedNow: "مغلق الآن"
  }
};

function initRTLSystem() {
  const savedDir = localStorage.getItem('motoforge_dir') || 'ltr';
  setDirection(savedDir);

  const rtlBtn = document.getElementById('rtl-toggle-btn');
  if (rtlBtn) {
    rtlBtn.addEventListener('click', () => {
      const currentDir = document.documentElement.getAttribute('dir') || 'ltr';
      const newDir = currentDir === 'ltr' ? 'rtl' : 'ltr';
      setDirection(newDir);
    });
  }
}

function setDirection(dir) {
  document.documentElement.setAttribute('dir', dir);
  localStorage.setItem('motoforge_dir', dir);

  const btnText = document.querySelector('#rtl-toggle-btn span');
  if (btnText) {
    btnText.textContent = dir === 'ltr' ? 'العربية (RTL)' : 'English (LTR)';
  }

  // Update Nav links labels dynamically
  const dict = translations[dir];
  if (dict) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });
  }
}

/* --------------------------------------------------------------------------
   3. NAVIGATION ACTIVE STATE & MOBILE MENU
   -------------------------------------------------------------------------- */
function initNavSystem() {
  const path = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    } else if ((path === 'index.html' || path === 'index2.html') && link.getAttribute('data-i18n') === 'home') {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  document.querySelectorAll('.nav-dropdown-item').forEach(item => {
    const href = item.getAttribute('href');
    if (href === path) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  // Touch/Click support for Home Dropdown on mobile
  const dropdownToggle = document.querySelector('.nav-item-dropdown > .nav-link');
  const dropdownMenu = document.querySelector('.nav-dropdown-menu');
  if (dropdownToggle && dropdownMenu) {
    dropdownToggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 1024) {
        e.preventDefault();
        dropdownMenu.classList.toggle('show');
      }
    });
  }
}

/* --------------------------------------------------------------------------
   4. LIVE SHOP STATUS INDICATOR
   -------------------------------------------------------------------------- */
function initShopStatus() {
  const statusBadges = document.querySelectorAll('.shop-status-badge');
  if (statusBadges.length === 0) return;

  const now = new Date();
  const day = now.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
  const hour = now.getHours();

  let isOpen = false;
  if (day >= 2 && day <= 5) { // Tue - Fri (9 AM - 6 PM)
    isOpen = hour >= 9 && hour < 18;
  } else if (day === 6) { // Saturday (9 AM - 4 PM)
    isOpen = hour >= 9 && hour < 16;
  }

  const currentDir = document.documentElement.getAttribute('dir') || 'ltr';
  const dict = translations[currentDir];

  statusBadges.forEach(badge => {
    if (isOpen) {
      badge.className = 'status-badge open shop-status-badge';
      badge.innerHTML = `<span class="status-dot"></span> <span>${dict ? dict.openNow : 'OPEN NOW'}</span> (9 AM - 6 PM)`;
    } else {
      badge.className = 'status-badge closed shop-status-badge';
      badge.innerHTML = `<span class="status-dot"></span> <span>${dict ? dict.closedNow : 'CLOSED NOW'}</span> (Opens Tue 9 AM)`;
    }
  });
}

/* --------------------------------------------------------------------------
   5. FAQ ACCORDION COMPONENT
   -------------------------------------------------------------------------- */
function initFAQAccordion() {
  document.querySelectorAll('.faq-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   6. INTERACTIVE COST CALCULATOR (SERVICES PAGE)
   -------------------------------------------------------------------------- */
function initCostCalculator() {
  const calcForm = document.getElementById('cost-calculator-form');
  if (!calcForm) return;

  const inputs = calcForm.querySelectorAll('select, input');
  inputs.forEach(input => {
    input.addEventListener('change', calculateServiceCost);
  });

  calculateServiceCost();
}

function calculateServiceCost() {
  const serviceType = document.getElementById('calc-service')?.value || 'oil';
  const engineSize = document.getElementById('calc-engine')?.value || 'mid';
  const addons = document.querySelectorAll('.calc-addon:checked');

  let basePrice = 85;
  if (serviceType === 'full') basePrice = 250;
  else if (serviceType === 'tires') basePrice = 120;
  else if (serviceType === 'brakes') basePrice = 160;
  else if (serviceType === 'ecu') basePrice = 299;

  let multiplier = 1.0;
  if (engineSize === 'large') multiplier = 1.25;
  else if (engineSize === 'heavy') multiplier = 1.45;

  let addonTotal = 0;
  addons.forEach(addon => {
    addonTotal += parseFloat(addon.value || 0);
  });

  const total = (basePrice * multiplier) + addonTotal;
  const totalDisplay = document.getElementById('calc-total-display');
  if (totalDisplay) {
    totalDisplay.textContent = `$${total.toFixed(0)}`;
  }
}

/* --------------------------------------------------------------------------
   7. INVENTORY FILTER & QUICK VIEW MODAL
   -------------------------------------------------------------------------- */
function initBikeFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const bikeCards = document.querySelectorAll('.bike-card[data-category]');

  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.getAttribute('data-filter');
      bikeCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (cat === 'all' || cardCat === cat) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   8. MODAL WINDOW SYSTEM
   -------------------------------------------------------------------------- */
function initModals() {
  const modalOverlay = document.getElementById('global-modal');
  const closeBtn = document.querySelector('.modal-close');

  if (!modalOverlay) return;

  document.querySelectorAll('.open-modal-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const title = btn.getAttribute('data-modal-title') || 'Bike Quick Specs';
      const bodyText = btn.getAttribute('data-modal-body') || 'Full inspection report and technical specs available at our showroom floor.';
      
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-body').textContent = bodyText;

      modalOverlay.classList.add('show');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('show');
    });
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('show');
    }
  });
}

/* --------------------------------------------------------------------------
   9. FORM VALIDATION & NOTIFICATION
   -------------------------------------------------------------------------- */
function initForms() {
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! Your request has been submitted successfully. Our team will contact you shortly.');
      form.reset();
    });
  });
}

/* --------------------------------------------------------------------------
   10. BACK TO TOP BUTTON
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Ensure initBackToTop is called on DOMContentLoaded
document.addEventListener('DOMContentLoaded', initBackToTop);

