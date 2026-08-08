/* =========================================================
   AURO — shared site behavior
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {

  var DATA = window.AURO_DATA;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header background on scroll ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var applyHeaderState = function () {
      if (window.scrollY > 12) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    };
    applyHeaderState();
    window.addEventListener('scroll', applyHeaderState, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Generic scroll reveal (re-runnable after DOM injection) ---------- */
  var revealObserver = null;
  function observeReveals(root) {
    var els = (root || document).querySelectorAll('.reveal:not(.visible)');
    if (!els.length) return;
    if ('IntersectionObserver' in window) {
      if (!revealObserver) {
        revealObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              revealObserver.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
      }
      els.forEach(function (el) { revealObserver.observe(el); });
    } else {
      els.forEach(function (el) { el.classList.add('visible'); });
    }
  }
  observeReveals();

  /* ---------- Project Terms modal ---------- */
  var modalOverlay = document.querySelector('[data-modal="terms"]');
  var openBtns = document.querySelectorAll('[data-open-terms]');
  var closeBtns = document.querySelectorAll('[data-close-terms]');
  function openTermsModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeTermsModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  openBtns.forEach(function (btn) { btn.addEventListener('click', function (e) { e.preventDefault(); openTermsModal(); }); });
  closeBtns.forEach(function (btn) { btn.addEventListener('click', closeTermsModal); });
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) { if (e.target === modalOverlay) closeTermsModal(); });
  }

  /* =========================================================
     HOMEPAGE — render editable content from js/data.js
     ========================================================= */
  if (DATA) {

    /* ---- Sample Work (3 cards near the top of the homepage) ---- */
    var sampleGrid = document.getElementById('sample-work-grid');
    if (sampleGrid && DATA.sampleWork) {
      sampleGrid.innerHTML = DATA.sampleWork.map(function (item) {
        return '<article class="sample-card reveal">' +
          '<button class="sample-media" type="button" data-preview-video data-open-video="' + item.video + '" data-project-name="' + item.title + '" aria-label="Play ' + item.title + '">' +
            '<img src="' + item.poster + '" alt="" loading="lazy">' +
            '<video class="hover-preview" muted loop playsinline preload="none" src="' + item.video + '"></video>' +
            '<span class="sample-badge">' + item.conceptLabel + '</span>' +
            '<span class="sample-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8V4z"/></svg></span>' +
            '<span class="sample-info">' +
              '<h3>' + item.title + '</h3>' +
              '<span class="sample-meta"><span>' + item.duration + '</span><span>&middot;</span><span>' + item.platform + '</span></span>' +
            '</span>' +
          '</button>' +
        '</article>';
      }).join('');
      observeReveals(sampleGrid);
    }

    /* ---- Factual service cards ---- */
    var serviceCardsGrid = document.getElementById('service-cards-grid');
    if (serviceCardsGrid && DATA.serviceCards) {
      serviceCardsGrid.innerHTML = DATA.serviceCards.map(function (card) {
        return '<div class="service-card reveal"><h3>' + card.title + '</h3><p>' + card.description + '</p></div>';
      }).join('');
      observeReveals(serviceCardsGrid);
    }

    /* ---- Services offering list ---- */
    var servicesGrid = document.getElementById('services-grid');
    if (servicesGrid && DATA.services) {
      servicesGrid.innerHTML = DATA.services.map(function (s) {
        return '<div class="service-row reveal"><h3>' + s.name + '</h3><p>' + s.description + '</p></div>';
      }).join('');
      observeReveals(servicesGrid);
    }

    /* ---- Created for Modern Hospitality ---- */
    var createdForList = document.getElementById('created-for-list');
    if (createdForList && DATA.createdFor) {
      createdForList.innerHTML = DATA.createdFor.items.map(function (item) {
        return '<li>' + item + '</li>';
      }).join('');
    }

    /* ---- Three-step process ---- */
    var stepsGrid = document.getElementById('process-steps');
    if (stepsGrid && DATA.process) {
      stepsGrid.innerHTML = DATA.process.map(function (step, i) {
        return '<div class="step reveal">' +
          '<span class="step-number">0' + (i + 1) + '</span>' +
          '<h3>' + step.title + '</h3>' +
          '<p>' + step.description + '</p>' +
        '</div>';
      }).join('');
      observeReveals(stepsGrid);
    }

    /* ---- FAQ ---- */
    var faqList = document.getElementById('faq-list');
    if (faqList && DATA.faq) {
      faqList.innerHTML = DATA.faq.map(function (item) {
        return '<details class="faq-item"><summary>' + item.q + '<span class="faq-icon"></span></summary><p class="faq-answer">' + item.a + '</p></details>';
      }).join('');
    }

    /* ---- Concept disclaimer text (shared) ---- */
    document.querySelectorAll('[data-concept-disclaimer]').forEach(function (el) {
      el.textContent = DATA.conceptDisclaimer;
    });
  }

  /* =========================================================
     HERO — slow glow drift + text fade on scroll
     ========================================================= */
  var heroSection = document.getElementById('hero');
  var heroContent = document.getElementById('hero-content');
  if (heroSection && heroContent && !reduceMotion) {
    var ticking = false;
    var updateHero = function () {
      var progress = Math.min(window.scrollY / (heroSection.offsetHeight * 0.9), 1);
      heroContent.style.opacity = String(Math.max(1 - progress * 1.3, 0));
      heroContent.style.transform = 'translateY(' + (progress * 30) + 'px)';
      heroSection.style.setProperty('--glow-shift', (progress * 40) + 'px');
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { window.requestAnimationFrame(updateHero); ticking = true; }
    }, { passive: true });
    updateHero();
  }

  /* =========================================================
     Muted hover-to-preview on any [data-preview-video] card
     ========================================================= */
  if (!reduceMotion) {
    document.addEventListener('mouseover', function (e) {
      var card = e.target.closest('[data-preview-video]');
      if (!card) return;
      var video = card.querySelector('video.hover-preview');
      if (video && video.paused) video.play().catch(function () {});
    });
    document.addEventListener('mouseout', function (e) {
      var card = e.target.closest('[data-preview-video]');
      if (!card) return;
      if (e.relatedTarget && card.contains(e.relatedTarget)) return;
      var video = card.querySelector('video.hover-preview');
      if (video) { video.pause(); video.currentTime = 0; }
    });
  }

  /* =========================================================
     Full-screen video modal — shared by sample-work cards and
     the optional full-portfolio page
     ========================================================= */
  var videoModal = document.getElementById('video-modal');
  var videoModalPlayer = document.getElementById('video-modal-player');
  var videoModalTitle = document.getElementById('video-modal-title');

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-open-video]');
    if (!trigger || !videoModal || !videoModalPlayer) return;
    videoModalPlayer.src = trigger.getAttribute('data-open-video');
    if (videoModalTitle) videoModalTitle.textContent = trigger.getAttribute('data-project-name') || '';
    videoModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    videoModalPlayer.play().catch(function () {});
  });

  function closeVideoModal() {
    if (!videoModal || !videoModalPlayer) return;
    videoModal.classList.remove('open');
    document.body.style.overflow = '';
    videoModalPlayer.pause();
    videoModalPlayer.removeAttribute('src');
    videoModalPlayer.load();
  }
  document.querySelectorAll('[data-close-video]').forEach(function (btn) { btn.addEventListener('click', closeVideoModal); });
  if (videoModal) { videoModal.addEventListener('click', function (e) { if (e.target === videoModal) closeVideoModal(); }); }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    closeVideoModal();
    closeTermsModal();
  });

  /* =========================================================
     CONTACT FORM
     ---------------------------------------------------------
     This form will NOT report a successful submission unless an
     endpoint has been configured in contact.html. If the endpoint is
     missing or still contains a setup placeholder, submitting shows an
     honest configuration notice instead of a fake thank-you.
     ========================================================= */
  var contactForm = document.getElementById('contact-form');
  var successPanel = document.getElementById('form-success');
  var configNotice = document.getElementById('form-config-notice');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Clear previous inline errors
      contactForm.querySelectorAll('.field-error').forEach(function (f) { f.classList.remove('field-error'); });

      // Native required-field validation, surfaced inline
      var firstInvalid = null;
      contactForm.querySelectorAll('[required]').forEach(function (input) {
        var valid = input.type === 'checkbox' ? input.checked : input.value.trim() !== '';
        if (!valid) {
          var fieldWrap = input.closest('.field') || input.closest('.field-checkbox');
          if (fieldWrap) fieldWrap.classList.add('field-error');
          if (!firstInvalid) firstInvalid = input;
        }
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var endpoint = contactForm.getAttribute('action') || '';
      var placeholderEndpoint = endpoint.indexOf('REPLACE' + '_WITH_REAL_FORM_ID') !== -1 || endpoint.trim() === '';

      if (placeholderEndpoint) {
        // Be honest: no backend is connected yet. Do not simulate success.
        if (configNotice) configNotice.classList.add('visible');
        return;
      }

      if (configNotice) configNotice.classList.remove('visible');

      var formData = new FormData(contactForm);
      fetch(endpoint, { method: 'POST', body: formData, headers: { 'Accept': 'application/json' } })
        .then(function (response) {
          if (response.ok) {
            contactForm.classList.add('hidden');
            if (successPanel) {
              successPanel.classList.add('visible');
              successPanel.setAttribute('tabindex', '-1');
              successPanel.focus();
            }
          } else {
            alert('Something went wrong sending your request. Please email hello@aurovideo.com directly.');
          }
        })
        .catch(function () {
          alert('Something went wrong sending your request. Please email hello@aurovideo.com directly.');
        });
    });
  }

});
