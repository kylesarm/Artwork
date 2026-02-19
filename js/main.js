/* ============================================
   MAIN.JS — Navigation, Animations, Forms
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Mobile Navigation ---
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('nav__hamburger--open');
      navLinks.classList.toggle('nav__links--open');
      document.body.style.overflow = navLinks.classList.contains('nav__links--open') ? 'hidden' : '';
    });

    // Close menu on link click (mobile)
    navLinks.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('nav__hamburger--open');
        navLinks.classList.remove('nav__links--open');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Scroll Animations (Intersection Observer) ---
  const fadeElements = document.querySelectorAll('.fade-in');

  if (fadeElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in--visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    fadeElements.forEach(el => observer.observe(el));
  }

  // --- Navbar Background on Scroll ---
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbar.style.background = 'rgba(17, 17, 17, 0.95)';
      } else {
        navbar.style.background = 'rgba(17, 17, 17, 0.85)';
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // --- Contact Form ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const messageEl = document.getElementById('contactFormMessage');

      // Basic validation
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const subject = document.getElementById('contactSubject').value;
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || !email || !subject || !message) {
        showFormMessage(messageEl, 'Please fill in all required fields.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showFormMessage(messageEl, 'Please enter a valid email address.', 'error');
        return;
      }

      // Simulate form submission (replace with actual endpoint)
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = 'Sending...';
      btn.disabled = true;

      setTimeout(() => {
        showFormMessage(messageEl, 'Thank you! Your message has been sent. Clint will respond within 48 hours.', 'success');
        contactForm.reset();
        btn.textContent = 'Send Message';
        btn.disabled = false;
      }, 1500);
    });
  }

  // --- Commission Form ---
  const commissionForm = document.getElementById('commissionForm');
  if (commissionForm) {
    commissionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const messageEl = document.getElementById('commMessage');

      const name = document.getElementById('commName').value.trim();
      const email = document.getElementById('commEmail').value.trim();
      const service = document.getElementById('commService').value;
      const desc = document.getElementById('commDesc').value.trim();

      if (!name || !email || !service || !desc) {
        showFormMessage(messageEl, 'Please fill in all required fields.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showFormMessage(messageEl, 'Please enter a valid email address.', 'error');
        return;
      }

      const btn = commissionForm.querySelector('button[type="submit"]');
      btn.textContent = 'Submitting...';
      btn.disabled = true;

      setTimeout(() => {
        showFormMessage(messageEl, 'Your commission request has been submitted! Clint will review it and respond with a quote within 48 hours.', 'success');
        commissionForm.reset();
        btn.textContent = 'Submit Commission Request';
        btn.disabled = false;
      }, 1500);
    });
  }

  // --- Smooth Scroll for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});

// --- Utility Functions ---
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFormMessage(el, message, type) {
  if (!el) return;
  el.textContent = message;
  el.className = 'form__message';
  el.classList.add(type === 'success' ? 'form__message--success' : 'form__message--error');

  // Auto-hide after 8 seconds
  setTimeout(() => {
    el.className = 'form__message';
    el.textContent = '';
  }, 8000);
}
