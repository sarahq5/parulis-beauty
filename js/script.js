// ==========================================================
// PURELIS BEAUTY — Unified Main Interactions
// ==========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* --- 1. Sticky Header, Scroll Progress & Back-to-Top --- */
  const header = document.getElementById('siteHeader');
  const progressLine = document.getElementById('progressLine');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 20);
    }

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    
    if (progressLine) {
      progressLine.style.width = progress + '%';
    }

    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollTop > 600);
    }
  };

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- 2. Mobile Nav Toggle (Updated Selector Fallbacks & Outside Click) --- */
  const navToggle = document.querySelector('.mobile-menu-btn') || document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav') || document.querySelector('.main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && !navToggle.contains(e.target)) {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* --- 3. Header Search Bar & Category Toggle --- */
  const searchWrap = document.getElementById('headerSearchWrap');
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchCloseBtn = document.getElementById('searchCloseBtn');
  const searchInput = searchWrap?.querySelector('.search-input');

  if (searchWrap && searchToggleBtn) {
    const openSearch = () => {
      searchWrap.classList.add('is-active','active');
      searchToggleBtn.setAttribute('aria-expanded', 'true');
      if (searchInput) searchInput.focus();
    };

    const closeSearch = () => {
      searchWrap.classList.remove('is-active','active');
      searchToggleBtn.setAttribute('aria-expanded', 'false');
    };

    searchToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (searchWrap.classList.contains('is-active')|| searchWrap.classList.contains('active')) {
        closeSearch();
      } else {
        openSearch();
      }
    });

    if (searchCloseBtn) {
      searchCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeSearch();
      });
    }

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!searchWrap.contains(e.target)) {
        closeSearch();
      }
    });

    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchWrap.classList.contains('is-active')) {
        closeSearch();
      }
    });
  }

  /* --- 4. Enhanced Scroll Reveal --- */
  const targetsToReveal = document.querySelectorAll('.reveal, .category-card, .bestsellers, .loyalty, .value-card');
  
  if (targetsToReveal.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { 
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px' 
    });

    targetsToReveal.forEach(el => {
      el.classList.add('reveal-on-scroll');
      revealObserver.observe(el);
    });
  }

  /* --- 5. Newsletter Form Handling --- */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      const button = newsletterForm.querySelector('button');
      if (button) {
        const originalText = button.textContent;
        button.textContent = 'Signed up ✓';
        if (input) input.value = '';
        setTimeout(() => { button.textContent = originalText; }, 2200);
      }
    });
  }

  /* --- 6. Product Carousel Controls --- */
  const carousel = document.getElementById('productCarousel');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  
  if (carousel && prevBtn && nextBtn) {
    const scrollAmount = () => (carousel.querySelector('.product-card')?.offsetWidth || 268) + 32;
    
    prevBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
    });
    
    nextBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
    });
  }

  /* --- 7. Product Detail Page (PDP) Image Gallery Switcher --- */
  const mainPdpImage = document.getElementById('mainPdpImage');
  const pdpThumbs = document.querySelectorAll('.pdp-thumb');

  if (mainPdpImage && pdpThumbs.length > 0) {
    pdpThumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        const thumbImg = thumb.querySelector('img');
        if (thumbImg) {
          mainPdpImage.setAttribute('src', thumbImg.getAttribute('src'));
          pdpThumbs.forEach(t => t.classList.remove('pdp-thumb-active'));
          thumb.classList.add('pdp-thumb-active');
        }
      });
    });
  }

  /* --- 8. Quantity Stepper Counter --- */
  const qtyContainer = document.querySelector('.qty-stepper');
  if (qtyContainer) {
    const buttons = qtyContainer.querySelectorAll('button');
    const qtySpan = qtyContainer.querySelector('span');

    if (buttons.length >= 2 && qtySpan) {
      const minusBtn = buttons[0];
      const plusBtn = buttons[1];

      minusBtn.addEventListener('click', () => {
        let val = parseInt(qtySpan.textContent) || 1;
        if (val > 1) qtySpan.textContent = val - 1;
      });

      plusBtn.addEventListener('click', () => {
        let val = parseInt(qtySpan.textContent) || 1;
        qtySpan.textContent = val + 1;
      });
    }
  }

  /* --- 9. Secure EmailJS Contact Form Integration --- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Security 1: Honeypot check (Silent drop for spam bots)
      const honeypot = contactForm.querySelector('input[name="website_url"]');
      if (honeypot && honeypot.value !== '') {
        console.warn('Bot submission blocked.');
        return;
      }

      // Security 2: Input Sanitization & Empty String Validation
      const nameInput = contactForm.querySelector('#name');
      const emailInput = contactForm.querySelector('#email');
      const messageInput = contactForm.querySelector('#message');

      if (!nameInput?.value.trim() || !emailInput?.value.trim() || !messageInput?.value.trim()) {
        if (formStatus) {
          formStatus.style.display = 'block';
          formStatus.style.color = '#c62828';
          formStatus.textContent = 'Please fill out all required fields properly.';
        }
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.textContent : 'Send Message';

      if (submitBtn) {
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
      }

      if (formStatus) {
        formStatus.style.display = 'none';
      }

      emailjs.sendForm('service_szfgtsi', 'template_yj7j27d', contactForm)
        .then(() => {
          if (formStatus) {
            formStatus.style.display = 'block';
            formStatus.style.color = '#2e7d32';
            formStatus.textContent = 'Thank you! Your message has been sent successfully.';
          }
          contactForm.reset();

          // Security 3: Rate Limiting Cooldown (10s lock out before allowing another send)
          if (submitBtn) {
            submitBtn.textContent = 'Sent ✓';
            setTimeout(() => {
              submitBtn.textContent = originalBtnText;
              submitBtn.disabled = false;
            }, 10000);
          }
        })
        .catch((error) => {
          console.error('EmailJS Error:', error);
          if (formStatus) {
            formStatus.style.display = 'block';
            formStatus.style.color = '#c62828';
            formStatus.textContent = 'Oops! Failed to send message. Please try again.';
          }
          if (submitBtn) {
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
          }
        });
    });
  }

});