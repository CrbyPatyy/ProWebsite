// Products Data
const products = [
  {
    id: 1,
    name: "Velvet Chocolate Symphony",
    category: "chocolate",
    price: 85,
    rating: 5,
    description: "Rich dark chocolate layers with velvety ganache and fresh raspberries",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    badge: "Best Seller"
  },
  {
    id: 2,
    name: "Summer Berry Delight",
    category: "fruit",
    price: 78,
    rating: 4,
    description: "Light vanilla sponge with mixed berry compote and citrus buttercream",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80",
    badge: "Seasonal"
  },
  {
    id: 3,
    name: "Classic Vanilla Elegance",
    category: "classic",
    price: 65,
    rating: 5,
    description: "Traditional vanilla bean cake with Swiss meringue buttercream",
    image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=600&q=80",
    badge: "Popular"
  },
  {
    id: 4,
    name: "Decadent Chocolate Raspberry",
    category: "chocolate",
    price: 92,
    rating: 5,
    description: "Moist chocolate cake with raspberry filling and chocolate glaze",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    badge: "New"
  },
  {
    id: 5,
    name: "Tropical Mango Passion",
    category: "fruit",
    price: 88,
    rating: 4,
    description: "Coconut cake with fresh mango and passionfruit curd",
    image: "https://images.unsplash.com/photo-1559620192-032c4bc4674e?auto=format&fit=crop&w=600&q=80",
    badge: "Exotic"
  },
  {
    id: 6,
    name: "Red Velvet Classic",
    category: "classic",
    price: 75,
    rating: 5,
    description: "Signature red velvet with cream cheese frosting and walnuts",
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=600&q=80",
    badge: "Classic"
  },
  {
    id: 7,
    name: "Salted Caramel Dream",
    category: "chocolate",
    price: 82,
    rating: 5,
    description: "Chocolate cake with salted caramel filling and chocolate shards",
    image: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=600&q=80",
    badge: "Trending"
  },
  {
    id: 8,
    name: "Lemon Blueberry Bliss",
    category: "fruit",
    price: 70,
    rating: 4,
    description: "Zesty lemon cake with blueberry compote and lemon glaze",
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=600&q=80",
    badge: "Fresh"
  }
];

// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const closeMenu = document.getElementById('closeMenu');
const mobileMenu = document.getElementById('mobileMenu');
const overlay = document.getElementById('overlay');
const scrollTop = document.getElementById('scrollTop');
const filterBtns = document.querySelectorAll('.filter-btn');
const productsGrid = document.getElementById('productsGrid');
const mobileLinks = document.querySelectorAll('.mobile-link');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  // Load initial products
  renderProducts('all');
  
  // Initialize event listeners
  initEventListeners();
  
  // Initialize GSAP animations
  initAnimations();
  
  // Initialize scroll effects
  initScrollEffects();
}

// Event Listeners
function initEventListeners() {
  // Mobile Menu
  menuToggle.addEventListener('click', toggleMobileMenu);
  closeMenu.addEventListener('click', toggleMobileMenu);
  overlay.addEventListener('click', toggleMobileMenu);
  
  // Mobile navigation links
  mobileLinks.forEach(link => {
    link.addEventListener('click', toggleMobileMenu);
  });
  
  // Filter buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', handleFilterClick);
  });
  
  // Scroll to top
  scrollTop.addEventListener('click', scrollToTop);
}

// Mobile Menu
function toggleMobileMenu() {
  mobileMenu.classList.toggle('active');
  overlay.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

// Product Filtering
function handleFilterClick(e) {
  const filter = e.target.dataset.filter;
  
  // Update active button
  filterBtns.forEach(btn => btn.classList.remove('active'));
  e.target.classList.add('active');
  
  // Render filtered products
  renderProducts(filter);
}

function renderProducts(filter = 'all') {
  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(product => product.category === filter);
  
  productsGrid.innerHTML = filteredProducts.map(product => `
    <div class="product-card" data-category="${product.category}">
      ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
      <div class="product-img">
        <img src="${product.image}" alt="${product.name}">
        <div class="product-overlay">
          <button class="quick-view-btn">
            <i class="fas fa-eye"></i>
            Quick View
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3>${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-footer">
          <div class="price">$${product.price}</div>
          <div class="product-rating">
            ${'<i class="fas fa-star"></i>'.repeat(product.rating)}
          </div>
        </div>
      </div>
    </div>
  `).join('');
  
  // Add quick view event listeners
  document.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      // Quick view functionality would go here
      alert('Quick view feature would open a modal with product details!');
    });
  });
}

// GSAP Animations
function initAnimations() {
  // Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);
  
  // Hero animations
  const heroTl = gsap.timeline();
  heroTl.from('.hero-content h1', {
    duration: 1.2,
    y: 100,
    opacity: 0,
    ease: "power4.out"
  })
  .from('.hero-content p', {
    duration: 1,
    y: 50,
    opacity: 0,
    ease: "power3.out"
  }, "-=0.6")
  .from('.hero-btns', {
    duration: 0.8,
    y: 30,
    opacity: 0,
    ease: "power2.out"
  }, "-=0.4");
  
  // Section animations
  gsap.utils.toArray('section').forEach(section => {
    gsap.from(section, {
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      },
      y: 60,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out"
    });
  });
  
  // Product card animations
  gsap.from('.product-card', {
    scrollTrigger: {
      trigger: '.products',
      start: "top 70%",
      toggleActions: "play none none reverse"
    },
    y: 40,
    opacity: 0,
    stagger: 0.1,
    duration: 0.8,
    ease: "power2.out"
  });
  
  // Feature card animations
  gsap.from('.feature-card', {
    scrollTrigger: {
      trigger: '.features',
      start: "top 70%",
      toggleActions: "play none none reverse"
    },
    y: 40,
    opacity: 0,
    stagger: 0.1,
    duration: 0.8,
    ease: "power2.out"
  });
}

// Scroll Effects
function initScrollEffects() {
  // Header scroll effect
  window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Scroll to top button
    if (scrollY > 500) {
      scrollTop.classList.add('visible');
    } else {
      scrollTop.classList.remove('visible');
    }
  });
  
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Scroll to Top
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Performance optimization
let resizeTimer;
window.addEventListener('resize', () => {
  document.body.classList.add('resize-animation-stopper');
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    document.body.classList.remove('resize-animation-stopper');
  }, 400);
});

// Add resize animation stopper to CSS
const style = document.createElement('style');
style.textContent = `
  .resize-animation-stopper * {
    animation: none !important;
    transition: none !important;
  }
`;
document.head.appendChild(style);