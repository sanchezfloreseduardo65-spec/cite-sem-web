/* ============================================
   CITE & SEM SRL - JavaScript Principal
   Inspirado en Buildpro Framer Template
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

  'use strict';

  // ==========================================
  // 1. HAMBURGER MENU TOGGLE
  // ==========================================
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function(e) {
      e.stopPropagation();
      this.classList.toggle('active');
      navMenu.classList.toggle('open');
    });

    // Cerrar menú al hacer clic en un enlace
    navMenu.querySelectorAll('.nav-link').forEach(function(link) {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
      });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function(e) {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
      }
    });
  }

  // ==========================================
  // 2. NAVBAR SCROLL EFFECT
  // ==========================================
  const header = document.getElementById('header');

  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // ==========================================
  // 3. SCROLL SPY - Active Nav Link
  // ==========================================
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = [];

  navLinks.forEach(function(link) {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      const section = document.querySelector(href);
      if (section) {
        sections.push({ id: href.substring(1), section: section, link: link });
      }
    }
  });

  function updateActiveLink() {
    const scrollPosition = window.scrollY + 120;

    let currentSection = null;

    sections.forEach(function(item) {
      const offsetTop = item.section.offsetTop;
      const offsetBottom = offsetTop + item.section.offsetHeight;

      if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
        currentSection = item.id;
      }
    });

    sections.forEach(function(item) {
      item.link.classList.toggle('active', item.id === currentSection);
    });
  }

  if (sections.length > 0) {
    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();
  }

  // ==========================================
  // 4. SCROLL ANIMATIONS (Intersection Observer)
  // ==========================================
  const animateElements = document.querySelectorAll('.animate-fade-up');

  if (animateElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          // Pequeño delay para efecto escalonado
          const delay = entry.target.style.animationDelay || '0s';
          entry.target.style.transitionDelay = delay;
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(function(el) {
      observer.observe(el);
    });
  } else {
    // Fallback: mostrar todos los elementos
    animateElements.forEach(function(el) {
      el.classList.add('visible');
    });
  }

  // ==========================================
  // 5. FAQ ACCORDION
  // ==========================================
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(function(header) {
    header.addEventListener('click', function() {
      const item = this.closest('.accordion-item');

      // Cerrar otros abiertos (comportamiento acordeón)
      const siblings = item.parentElement.querySelectorAll('.accordion-item.active');
      siblings.forEach(function(sibling) {
        if (sibling !== item) {
          sibling.classList.remove('active');
        }
      });

      // Toggle actual
      item.classList.toggle('active');
    });
  });

  // ==========================================
  // 6. FORM VALIDATION
  // ==========================================
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      let isValid = true;
      const requiredFields = contactForm.querySelectorAll('[required]');

      requiredFields.forEach(function(field) {
        const value = field.value.trim();
        const errorMsg = field.parentElement.querySelector('.error-message');

        // Remover error previo
        if (errorMsg) {
          errorMsg.remove();
        }
        field.style.borderColor = '';

        if (!value) {
          isValid = false;
          field.style.borderColor = '#dc3545';
          showError(field, 'Este campo es obligatorio');
        } else if (field.type === 'email' && !isValidEmail(value)) {
          isValid = false;
          field.style.borderColor = '#dc3545';
          showError(field, 'Ingrese un correo electrónico válido');
        } else if (field.type === 'tel' && value && !isValidPhone(value)) {
          isValid = false;
          field.style.borderColor = '#dc3545';
          showError(field, 'Ingrese un número de teléfono válido');
        }
      });

      if (!isValid) {
        e.preventDefault();
      }
    });

    // Limpiar error al escribir
    contactForm.querySelectorAll('input, textarea').forEach(function(field) {
      field.addEventListener('input', function() {
        const errorMsg = this.parentElement.querySelector('.error-message');
        if (errorMsg) {
          errorMsg.remove();
        }
        this.style.borderColor = '';
      });
    });
  }

  function showError(field, message) {
    const error = document.createElement('span');
    error.className = 'error-message';
    error.textContent = message;
    error.style.cssText = 'color:#dc3545;font-size:0.8rem;margin-top:2px;';
    field.parentElement.appendChild(error);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone) {
    return /^[\d\s\-+()]{7,20}$/.test(phone);
  }

  // ==========================================
  // 7. EMAIL OBFUSCATION
  // ==========================================
  document.querySelectorAll('.email-obfuscated').forEach(function(el) {
    const user = el.getAttribute('data-user');
    const domain = el.getAttribute('data-domain');
    if (user && domain) {
      const email = user + '@' + domain;
      el.textContent = email;
      el.setAttribute('href', 'mailto:' + email);
    }
  });

  // ==========================================
  // 8. SMOOTH SCROLL FOR ANCHOR LINKS (fallback)
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

}); // DOMContentLoaded
