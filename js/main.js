/* ========================================
   PRADEEP MARBLES & GRANITE - MAIN JS
   Vanilla JS, No Dependencies
   ======================================== */

(function() {
  'use strict';

  // --- MOBILE MENU ---
  const header = document.querySelector('.header');
  const menuToggle = document.querySelector('.header__toggle');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function() {
      const isOpen = mobileMenu.classList.contains('mobile-menu--open');
      mobileMenu.classList.toggle('mobile-menu--open');

      // Animate hamburger to X
      const spans = menuToggle.querySelectorAll('span');
      if (!isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
      }
    });

    // Close menu on link click
    const menuLinks = mobileMenu.querySelectorAll('.mobile-menu__link');
    menuLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        mobileMenu.classList.remove('mobile-menu--open');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
      });
    });
  }

  // --- HEADER SCROLL EFFECT ---
  const heroSection = document.querySelector('.hero');
  const transparentHeader = document.querySelector('.header--transparent');

  if (transparentHeader) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 100) {
        transparentHeader.classList.add('scrolled');
        if (heroSection) heroSection.classList.add('scrolled');
      } else {
        transparentHeader.classList.remove('scrolled');
        if (heroSection) heroSection.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // --- SCROLL ANIMATIONS (Intersection Observer) ---
  const fadeElements = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window && fadeElements.length > 0) {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in--visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    fadeElements.forEach(function(el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all elements
    fadeElements.forEach(function(el) {
      el.classList.add('fade-in--visible');
    });
  }

  // --- SMOOTH SCROLL FOR ANCHOR LINKS ---
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = 72;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // --- FILTER TABS (Collections Page) ---
  const filterTabs = document.querySelectorAll('.filter-tab');
  const productSections = document.querySelectorAll('.product-section');

  if (filterTabs.length > 0) {
    filterTabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        const filter = this.getAttribute('data-filter');

        // Update active tab
        filterTabs.forEach(function(t) { t.classList.remove('filter-tab--active'); });
        this.classList.add('filter-tab--active');

        // Show/hide sections
        productSections.forEach(function(section) {
          if (filter === 'all' || section.getAttribute('data-category') === filter) {
            section.style.display = '';
          } else {
            section.style.display = 'none';
          }
        });
      });
    });
  }

  // --- FAQ ACCORDION ---
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(function(item) {
    const question = item.querySelector('.faq__question');
    if (question) {
      question.addEventListener('click', function() {
        const isOpen = item.classList.contains('faq__item--open');

        // Close all items
        faqItems.forEach(function(i) { i.classList.remove('faq__item--open'); });

        // Toggle current
        if (!isOpen) {
          item.classList.add('faq__item--open');
        }
      });
    }
  });

  // --- LIGHTBOX ---
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = document.querySelector('.lightbox__img');
  const lightboxClose = document.querySelector('.lightbox__close');
  const galleryItems = document.querySelectorAll('.gallery__item');

  if (lightbox && galleryItems.length > 0) {
    galleryItems.forEach(function(item) {
      item.addEventListener('click', function() {
        const img = this.querySelector('img');
        if (img) {
          lightboxImg.src = img.src;
          lightbox.classList.add('lightbox--open');
          document.body.style.overflow = 'hidden';
        }
      });
    });
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', function(e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  function closeLightbox() {
    lightbox.classList.remove('lightbox--open');
    document.body.style.overflow = '';
  }

  // Close lightbox on Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('lightbox--open')) {
      closeLightbox();
    }
  });

  // --- FORM SUBMISSION → WhatsApp ---
  const quoteForm = document.getElementById('quote-form');

  // --- HANDLE QUERY PARAMS (Pre-fill Form) ---
  if (quoteForm) {
    const urlParams = new URLSearchParams(window.location.search);
    const product = urlParams.get('product');
    
    if (product) {
      const messageField = document.getElementById('message');
      const stonePrefField = document.getElementById('stone-pref');
      
      if (messageField) {
        messageField.value = `Hi, I am interested in learning more about ${product}. Please provide pricing and availability.`;
      }
      
      if (stonePrefField) {
        const p = product.toLowerCase();
        if (p.includes('granite')) stonePrefField.value = 'Granite';
        else if (p.includes('marble')) stonePrefField.value = 'Marble';
        else if (p.includes('tiles')) stonePrefField.value = 'Tiles';
      }
    }

    quoteForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const projectType = document.getElementById('project-type').value;
      const stonePref = document.getElementById('stone-pref').value.trim();
      const message = document.getElementById('message').value.trim();

      // Basic validation
      let isValid = true;

      if (name.length < 2) {
        showFieldError('name-group', 'Please enter your full name');
        isValid = false;
      } else {
        clearFieldError('name-group');
      }

      if (phone.length < 10) {
        showFieldError('phone-group', 'Please enter a valid phone number');
        isValid = false;
      } else {
        clearFieldError('phone-group');
      }

      if (!projectType) {
        showFieldError('project-group', 'Please select a project type');
        isValid = false;
      } else {
        clearFieldError('project-group');
      }

      if (!isValid) return;

      // Build WhatsApp message
      let waMessage = 'Hi, I\'m interested in premium stone for my project.';
      waMessage += '\n\nName: ' + name;
      if (phone) waMessage += '\nPhone: ' + phone;
      if (email) waMessage += '\nEmail: ' + email;
      if (projectType) waMessage += '\nProject Type: ' + projectType;
      if (stonePref) waMessage += '\nStone Preference: ' + stonePref;
      if (message) waMessage += '\nMessage: ' + message;

      // Redirect to WhatsApp
      const waUrl = 'https://wa.me/919840879511?text=' + encodeURIComponent(waMessage);
      window.open(waUrl, '_blank');

      // Show success message
      const formContainer = quoteForm.parentElement;
      const successMsg = document.querySelector('.success-message');
      if (successMsg) {
        quoteForm.style.display = 'none';
        successMsg.classList.add('success-message--show');
      }
    });
  }

  function showFieldError(groupId, message) {
    const group = document.getElementById(groupId);
    if (group) {
      group.classList.add('form__group--error');
      const errorEl = group.querySelector('.form__error');
      if (errorEl) errorEl.textContent = message;
    }
  }

  function clearFieldError(groupId) {
    const group = document.getElementById(groupId);
    if (group) {
      group.classList.remove('form__group--error');
    }
  }

  // --- ACTIVE NAV LINK ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.header__nav-link, .mobile-menu__link');

  navLinks.forEach(function(link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('header__nav-link--active');
    }
  });

})();
