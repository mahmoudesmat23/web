// ===== DOM Elements =====
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle.querySelector('i');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

// ===== Theme Management =====
class ThemeManager {
  constructor() {
    this.currentTheme = localStorage.getItem('theme') || 'light';
    this.init();
  }

  init() {
    body.setAttribute('data-theme', this.currentTheme);
    this.updateThemeIcon(this.currentTheme);
    this.bindEvents();
  }

  bindEvents() {
    themeToggle.addEventListener('click', () => this.toggleTheme());
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    body.setAttribute('data-theme', this.currentTheme);
    localStorage.setItem('theme', this.currentTheme);
    this.updateThemeIcon(this.currentTheme);
    
    // Add smooth transition effect
    body.style.transition = 'all 0.3s ease';
    setTimeout(() => {
      body.style.transition = '';
    }, 300);
  }

  updateThemeIcon(theme) {
    if (theme === 'dark') {
      icon.className = 'fas fa-sun';
      icon.style.animation = 'rotate 0.5s ease';
    } else {
      icon.className = 'fas fa-moon';
      icon.style.animation = 'rotate 0.5s ease';
    }
    
    setTimeout(() => {
      icon.style.animation = '';
    }, 500);
  }
}

// ===== Navigation Management =====
class NavigationManager {
  constructor() {
    this.isMenuOpen = false;
    this.bindEvents();
  }

  bindEvents() {
    hamburger.addEventListener('click', () => this.toggleMenu());
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        this.closeMenu();
      }
    });

    // Close menu on window resize
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        this.closeMenu();
      }
    });
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (this.isMenuOpen) {
      body.style.overflow = 'hidden';
    } else {
      body.style.overflow = '';
    }
  }

  closeMenu() {
    this.isMenuOpen = false;
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    body.style.overflow = '';
  }
}

// ===== Smooth Scrolling =====
class SmoothScrolling {
  constructor() {
    this.bindEvents();
  }

  bindEvents() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }
}

// ===== Animation on Scroll =====
class ScrollAnimations {
  constructor() {
    this.observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    this.init();
  }

  init() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, this.observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-box, .course, .stat-item');
    animateElements.forEach(el => {
      el.classList.add('animate-on-scroll');
      observer.observe(el);
    });
  }
}

// ===== Interactive Features =====
class InteractiveFeatures {
  constructor() {
    this.bindEvents();
  }

  bindEvents() {
    // Add hover effects to buttons
    document.querySelectorAll('button').forEach(button => {
      button.addEventListener('mouseenter', this.addHoverEffect);
      button.addEventListener('mouseleave', this.removeHoverEffect);
    });

    // Add click effects to course buttons
    document.querySelectorAll('.course button').forEach(button => {
      button.addEventListener('click', this.handleCourseClick);
    });

    // Add ripple effect to primary buttons
    document.querySelectorAll('.primary-btn').forEach(button => {
      button.addEventListener('click', this.createRippleEffect);
    });
  }

  addHoverEffect(e) {
    e.target.style.transform = 'translateY(-2px)';
    e.target.style.boxShadow = '0 4px 15px rgba(255, 152, 0, 0.3)';
  }

  removeHoverEffect(e) {
    e.target.style.transform = 'translateY(0)';
    e.target.style.boxShadow = '';
  }

  handleCourseClick(e) {
    const courseTitle = e.target.parentElement.querySelector('h3').textContent;
    alert(`You clicked on: ${courseTitle}\nThis would typically open the course details.`);
  }

  createRippleEffect(e) {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    button.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  }
}

// ===== Form Handling =====
class FormHandler {
  constructor() {
    this.bindEvents();
  }

  bindEvents() {
    // Handle login button click
    document.querySelector('.login').addEventListener('click', () => {
      this.showModal('login');
    });

    // Handle signup button click
    document.querySelector('.signup').addEventListener('click', () => {
      this.showModal('signup');
    });

    // Close modal when clicking outside
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-overlay')) {
        this.closeModal();
      }
    });
  }

  showModal(type) {
    const modal = this.createModal(type);
    document.body.appendChild(modal);
    
    // Add animation
    setTimeout(() => {
      modal.classList.add('show');
    }, 10);
  }

  createModal(type) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    
    const isLogin = type === 'login';
    modal.innerHTML = `
      <div class="modal">
        <div class="modal-header">
          <h3>${isLogin ? 'Login' : 'Sign Up'}</h3>
          <button class="close-btn">&times;</button>
        </div>
        <form class="modal-form">
          <input type="email" placeholder="Email" required>
          <input type="password" placeholder="Password" required>
          ${!isLogin ? '<input type="password" placeholder="Confirm Password" required>' : ''}
          <button type="submit" class="primary-btn">${isLogin ? 'Login' : 'Sign Up'}</button>
        </form>
      </div>
    `;

    // Bind close button
    modal.querySelector('.close-btn').addEventListener('click', () => {
      this.closeModal();
    });

    // Handle form submission
    modal.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleFormSubmit(type, modal);
    });

    return modal;
  }

  closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
      modal.classList.remove('show');
      setTimeout(() => {
        modal.remove();
      }, 300);
    }
  }

  handleFormSubmit(type, modal) {
    const formData = new FormData(modal.querySelector('form'));
    const email = formData.get('email') || modal.querySelector('input[type="email"]').value;
    const password = formData.get('password') || modal.querySelector('input[type="password"]').value;
    
    // Simple validation
    if (email && password) {
      alert(`${type === 'login' ? 'Login' : 'Sign up'} successful!\nEmail: ${email}`);
      this.closeModal();
    } else {
      alert('Please fill in all fields');
    }
  }
}

// ===== Performance Optimizations =====
class PerformanceOptimizer {
  constructor() {
    this.init();
  }

  init() {
    // Lazy load images
    this.lazyLoadImages();
    
    // Debounce scroll events
    this.debounceScrollEvents();
  }

  lazyLoadImages() {
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => {
      if (img.dataset.src) {
        img.classList.add('lazy');
        imageObserver.observe(img);
      }
    });
  }

  debounceScrollEvents() {
    let ticking = false;
    
    const updateScroll = () => {
      // Handle scroll-based animations here
      ticking = false;
    };

    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener('scroll', requestTick);
  }
}

// ===== Initialize All Features =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all managers
  new ThemeManager();
  new NavigationManager();
  new SmoothScrolling();
  new ScrollAnimations();
  new InteractiveFeatures();
  new FormHandler();
  new PerformanceOptimizer();

  // Add loading animation
  document.body.classList.add('loaded');
  
  console.log('SkillUp Education website initialized successfully!');
});

// ===== Utility Functions =====
const Utils = {
  // Debounce function for performance
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Throttle function for performance
  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // Generate random ID
  generateId() {
    return Math.random().toString(36).substr(2, 9);
  },

  // Format number with commas
  formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
};

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ThemeManager,
    NavigationManager,
    SmoothScrolling,
    ScrollAnimations,
    InteractiveFeatures,
    FormHandler,
    PerformanceOptimizer,
    Utils
  };
}
