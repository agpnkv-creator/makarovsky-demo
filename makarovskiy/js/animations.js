(function() {
  'use strict';

  /* --- Hero letter reveal --- */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
      var text = heroTitle.textContent;
      heroTitle.textContent = '';
      for (var i = 0; i < text.length; i++) {
        var span = document.createElement('span');
        span.className = 'letter';
        span.textContent = text[i] === ' ' ? '\u00A0' : text[i];
        span.style.animationDelay = (i * 40) + 'ms';
        heroTitle.appendChild(span);
      }
    }
  }

  /* --- Hero parallax --- */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var heroBg = document.querySelector('.hero-bg');
    var heroOverlay = document.querySelector('.hero-overlay');
    var heroSection = document.getElementById('hero');
    if (heroBg && heroOverlay && heroSection) {
      window.addEventListener('scroll', function() {
        var rect = heroSection.getBoundingClientRect();
        if (rect.bottom > 0) {
          var scrolled = window.scrollY;
          heroBg.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
          heroOverlay.style.transform = 'translateY(' + (scrolled * 0.15) + 'px)';
        }
      }, { passive: true });
    }
  }

  /* --- Intersection Observer (animate-in) --- */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.anim').forEach(function(el) {
      observer.observe(el);
    });
  }

  /* --- Counter animation --- */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    if (isNaN(target)) return;
    const duration = 2000;
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * ease);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const counterObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('[data-target]').forEach(function(el) {
      counterObserver.observe(el);
    });
  }

  /* --- FAQ accordion --- */
  document.querySelectorAll('.faq-question').forEach(function(btn) {
    btn.addEventListener('click', function() {
      const item = this.parentElement;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function(i) { i.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* --- Gallery filter --- */
  document.querySelectorAll('.gallery-filter').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.gallery-filter').forEach(function(b) { b.classList.remove('active'); });
      this.classList.add('active');
      var cat = this.getAttribute('data-category');
      document.querySelectorAll('.gallery-item').forEach(function(item) {
        if (cat === 'all' || item.getAttribute('data-category') === cat) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* --- Booking form --- */
  var consentCheckbox = document.getElementById('consentCheckbox');
  var submitBtn = document.getElementById('submitBtn');
  var bookingForm = document.getElementById('bookingForm');
  var successMsg = document.getElementById('successMsg');
  var nameInput = document.getElementById('nameInput');
  var phoneInput = document.getElementById('phoneInput');

  consentCheckbox.addEventListener('change', function() {
    submitBtn.disabled = !this.checked;
  });
  submitBtn.addEventListener('click', function(e) {
    e.preventDefault();
    if (!consentCheckbox.checked) return;
    bookingForm.style.display = 'none';
    successMsg.classList.add('show');
    setTimeout(function() {
      successMsg.classList.remove('show');
      bookingForm.style.display = 'block';
      nameInput.value = '';
      phoneInput.value = '';
      consentCheckbox.checked = false;
      submitBtn.disabled = true;
    }, 3000);
  });

})();
