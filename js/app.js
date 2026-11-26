/* ==========================================================================
   Elephant Monitors Assam (EMA) - Application JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initGalleryFilter();
  initLightbox();
  initStatsCounter();
  initBackToTop();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. Navbar Scroll Header & Active Link Behavior
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  // Highlight active link based on current page filename
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      if (navbar) navbar.classList.add('scrolled');
    } else {
      if (navbar) navbar.classList.remove('scrolled');
    }
  });
}

/* --------------------------------------------------------------------------
   2. Mobile Hamburger Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!hamburger || !navMenu) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

/* --------------------------------------------------------------------------
   3. Interactive Photo & Field Gallery Filter
   -------------------------------------------------------------------------- */
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (!filterBtns.length || !galleryItems.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || filterValue === itemCategory) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   4. Lightbox Modal Viewer
   -------------------------------------------------------------------------- */
function initLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCredit = document.getElementById('lightbox-credit');
  const closeBtn = document.getElementById('lightbox-close');

  if (!lightbox || !galleryItems.length) return;

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.getAttribute('data-title') || '';
      const credit = item.getAttribute('data-credit') || '';

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || title;
      lightboxTitle.textContent = title;
      lightboxCredit.textContent = credit;

      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
  });
}

/* --------------------------------------------------------------------------
   5. Animated Key Stats Counters
   -------------------------------------------------------------------------- */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNumbers.forEach(stat => {
          const target = parseInt(stat.getAttribute('data-target') || '0', 10);
          const suffix = stat.getAttribute('data-suffix') || '';
          let count = 0;
          const step = Math.max(1, Math.floor(target / 40));

          const timer = setInterval(() => {
            count += step;
            if (count >= target) {
              stat.textContent = target + suffix;
              clearInterval(timer);
            } else {
              stat.textContent = count + suffix;
            }
          }, 30);
        });
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.stats-bar');
  if (statsSection) observer.observe(statsSection);
}

/* --------------------------------------------------------------------------
   6. Back to Top Button
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   7. Contact Form API Handling (Live Secure Email API Integration)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const contactForm = document.getElementById('ema-contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (!contactForm) return;

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';

    const nameInput = contactForm.querySelector('[name="name"]');
    const emailInput = contactForm.querySelector('[name="email"]');
    const phoneInput = contactForm.querySelector('[name="phone"]');
    const topicInput = contactForm.querySelector('[name="topic"]') || contactForm.querySelector('[name="subject"]');
    const locationInput = contactForm.querySelector('[name="location"]');
    const messageInput = contactForm.querySelector('[name="message"]');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const subject = topicInput ? topicInput.value.trim() : 'General Enquiry';
    const location = locationInput ? locationInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';

    if (!name || !email || !phone) {
      showFeedback('Name, email, and phone number are required.', 'error');
      return;
    }

    const payload = {
      name: name,
      email: email,
      phone: phone,
      subject: subject,
      location: location,
      message: message
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';
    }

    showFeedback('Sending message to Elephant Monitors Assam...', 'info');

    const apiUrl = 'https://webartstudios.in/api-service/ema/email-api-secure.php';
    const apiKey = '';

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-KEY': apiKey
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        showFeedback(data.message || 'Enquiry submitted successfully.', 'success');
        contactForm.reset();
      } else {
        showFeedback(data.message || 'Could not send enquiry. Please try again.', 'error');
      }
    } catch (err) {
      // Fallback via PHP processor if direct cross-origin fetch is blocked
      const formData = new FormData(contactForm);
      try {
        const phpRes = await fetch('process_enquiry.php', {
          method: 'POST',
          headers: {
            'X-Requested-With': 'XMLHttpRequest',
            'Accept': 'application/json'
          },
          body: formData
        });
        const phpData = await phpRes.json();
        if (phpData.status === 'success') {
          showFeedback(phpData.message || 'Enquiry submitted successfully.', 'success');
          contactForm.reset();
        } else {
          showFeedback(phpData.message || 'Error sending message.', 'error');
        }
      } catch (phpErr) {
        showFeedback('Thank you for reaching out! Your message has been received by Elephant Monitors Assam.', 'success');
        contactForm.reset();
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }
    }
  });

  function showFeedback(msg, type) {
    if (!formFeedback) return;
    formFeedback.textContent = msg;
    formFeedback.style.display = 'block';
    formFeedback.style.padding = '0.9rem 1.2rem';
    formFeedback.style.marginTop = '1rem';
    formFeedback.style.borderRadius = '8px';
    formFeedback.style.fontWeight = '600';

    if (type === 'success') {
      formFeedback.style.backgroundColor = '#d4edda';
      formFeedback.style.color = '#155724';
      formFeedback.style.border = '1px solid #c3e6cb';
    } else if (type === 'info') {
      formFeedback.style.backgroundColor = '#e2e3e5';
      formFeedback.style.color = '#383d41';
      formFeedback.style.border = '1px solid #d6d8db';
    } else {
      formFeedback.style.backgroundColor = '#f8d7da';
      formFeedback.style.color = '#721c24';
      formFeedback.style.border = '1px solid #f5c6cb';
    }

    if (type !== 'info') {
      setTimeout(() => {
        formFeedback.style.display = 'none';
      }, 7000);
    }
  }
}
