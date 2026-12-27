/**
 * KrewcaWeb — Modern ES Module Interactions (krewca.cz)
 * - Path-aware language switcher & GeoIP auto-redirect (CS <-> EN)
 * - Responsive native Popover navigation bar
 * - Reduced-motion-safe hero role rotator
 * - Accessible scroll-snap experience carousel with live-region announcements
 */

const LANG_KEY = 'manual_lang_override';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* --- 1. LANGUAGE SWITCHING & PATH-AWARE GEOIP REDIRECTION --- */
function initLanguageRouting() {
  const html = document.documentElement;
  const pageLang = (html.getAttribute('lang') || 'cs').toLowerCase();
  const enUrl = html.dataset.enUrl;

  document.querySelectorAll('[data-lang-switch]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetLang = link.getAttribute('data-lang-switch');
      if (targetLang) {
        try {
          sessionStorage.setItem(LANG_KEY, targetLang);
        } catch {
          // Ignore storage errors (private browsing, blocked storage)
        }
      }
    });
  });

  // Only auto-redirect from Czech pages that declare a corresponding English URL
  if (!pageLang.startsWith('cs') || !enUrl) return;

  let manualLang = null;
  try {
    manualLang = sessionStorage.getItem(LANG_KEY);
  } catch {
    manualLang = null;
  }
  if (manualLang) return;

  const userLangs = Array.from(navigator.languages || [navigator.language || ''])
    .map((l) => l.toLowerCase());
  const isCzSkLanguage = userLangs.some((l) => l.startsWith('cs') || l.startsWith('sk'));

  const signal = typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
    ? AbortSignal.timeout(2000)
    : undefined;

  fetch('https://get.geojs.io/v1/ip/country.json', { signal })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      const country = ((data && data.country) || '').toUpperCase();
      const isCzSkGeo = country === 'CZ' || country === 'SK';
      if (!isCzSkGeo && !isCzSkLanguage) {
        window.location.href = enUrl;
      }
    })
    .catch(() => {
      if (!isCzSkLanguage) {
        window.location.href = enUrl;
      }
    });
}

/* --- 2. RESPONSIVE POPOVER NAVBAR --- */
function initResponsiveNavbar() {
  const header = document.querySelector('.site-header');
  const inner = header?.querySelector('.header-inner');
  const menu = header?.querySelector('#site-menu');
  if (!header || !inner || !menu) return;

  // Conditionally load Popover polyfill only when native support is absent
  if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
    import('https://unpkg.com/@oddbird/popover-polyfill@0.6.1/dist/popover.min.js').catch(() => {});
  }

  let rafId = 0;
  let lastHeaderWidth = 0;

  const measureLayout = (forceMeasure = false) => {
    const headerWidth = header.clientWidth;
    const isCurrentlyWide = header.classList.contains('is-wide');

    // Avoid thrashing while collapsed unless the container actually grew or forced
    if (!forceMeasure && !isCurrentlyWide && headerWidth <= lastHeaderWidth) {
      return;
    }
    lastHeaderWidth = headerWidth;

    const wasOpen = !isCurrentlyWide && menu.matches(':popover-open');

    header.classList.add('is-measuring');
    header.classList.add('is-wide');
    menu.removeAttribute('popover');

    const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

    if (fitsInline) {
      header.classList.add('is-wide');
      menu.removeAttribute('popover');
    } else {
      header.classList.remove('is-wide');
      menu.setAttribute('popover', 'auto');
      if (wasOpen && typeof menu.showPopover === 'function') {
        try {
          menu.showPopover();
        } catch {
          // Ignore if already shown or unsupported
        }
      }
    }

    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  };

  // Close mobile popover when clicking an in-page hash link
  menu.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link && !header.classList.contains('is-wide') && typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover();
      } catch {
        // Ignore if already hidden
      }
    }
  });

  if (typeof ResizeObserver === 'function') {
    const observer = new ResizeObserver(() => measureLayout(false));
    observer.observe(header);
    observer.observe(menu);
  } else {
    window.addEventListener('resize', () => measureLayout(true), { passive: true });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => measureLayout(true));
  }

  measureLayout(true);
}

/* --- 3. REDUCED-MOTION-SAFE HERO ROLE ROTATOR --- */
function initRoleRotator() {
  const el = document.getElementById('role-rotator');
  if (!el) return;

  let roles;
  try {
    roles = JSON.parse(el.dataset.roles || '[]');
  } catch {
    roles = [];
  }

  if (!Array.isArray(roles) || roles.length === 0) return;

  // Always show the first role statically if reduced motion is preferred
  el.textContent = roles[0];
  if (roles.length === 1 || prefersReducedMotion.matches) return;

  let index = 0;
  let timerId = 0;

  const scheduleNext = () => {
    timerId = window.setTimeout(() => {
      if (prefersReducedMotion.matches) return;
      el.classList.add('is-swapping');
      window.setTimeout(() => {
        index = (index + 1) % roles.length;
        el.textContent = roles[index];
        el.classList.remove('is-swapping');
        scheduleNext();
      }, 240);
    }, 3200);
  };

  prefersReducedMotion.addEventListener('change', (e) => {
    if (e.matches) {
      window.clearTimeout(timerId);
      el.classList.remove('is-swapping');
      el.textContent = roles[0];
    } else {
      scheduleNext();
    }
  });

  scheduleNext();
}

/* --- 4. ACCESSIBLE EXPERIENCE CAROUSEL --- */
function initCarousel() {
  const section = document.querySelector('.carousel-section');
  const track = section?.querySelector('.carousel-track');
  if (!section || !track) return;

  const prevBtn = section.querySelector('[data-direction="previous"]');
  const nextBtn = section.querySelector('[data-direction="next"]');
  const markersNav = section.querySelector('.carousel-markers');
  const statusEl = section.querySelector('[role="status"]');
  const slides = Array.from(track.children);
  if (slides.length === 0) return;

  const total = slides.length;
  const pageLang = (document.documentElement.getAttribute('lang') || 'cs').toLowerCase();
  const statusTemplate = pageLang.startsWith('cs')
    ? (n, t, label) => `Zobrazena karta ${n} z ${t}: ${label}`
    : (n, t, label) => `Showing card ${n} of ${t}: ${label}`;

  let currentIndex = 0;
  let hasUserInteracted = false;
  let markerButtons = [];

  // Build marker buttons dynamically from slide data-marker-name
  if (markersNav) {
    markersNav.replaceChildren();
    markerButtons = slides.map((slide, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'carousel-marker';
      const markerName = slide.getAttribute('data-marker-name') || `${idx + 1} / ${total}`;
      btn.setAttribute('aria-label', markerName);
      if (idx === 0) btn.setAttribute('aria-current', 'true');
      btn.addEventListener('click', () => {
        hasUserInteracted = true;
        scrollToSlide(idx);
      });
      markersNav.appendChild(btn);
      return btn;
    });
  }

  const getScrollBehavior = () => (prefersReducedMotion.matches ? 'auto' : 'smooth');

  const getClosestSlideIndex = () => {
    const trackRect = track.getBoundingClientRect();
    let bestIndex = 0;
    let bestDistance = Infinity;
    slides.forEach((slide, idx) => {
      const distance = Math.abs(slide.getBoundingClientRect().left - trackRect.left);
      if (distance < bestDistance) {
        bestDistance = distance;
        bestIndex = idx;
      }
    });
    return bestIndex;
  };

  const getSlideOffsetLeft = (idx) => {
    const slide = slides[idx];
    return Math.max(0, slide.offsetLeft - slides[0].offsetLeft);
  };

  const scrollToSlide = (idx) => {
    const target = ((idx % total) + total) % total;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const left = Math.min(getSlideOffsetLeft(target), maxScroll);
    track.scrollTo({ left, behavior: getScrollBehavior() });
  };

  const syncMarkers = (idx) => {
    markerButtons.forEach((btn, i) => {
      if (i === idx) {
        btn.setAttribute('aria-current', 'true');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  };

  const announceCurrent = (idx) => {
    if (!statusEl || !hasUserInteracted) return;
    const slide = slides[idx];
    const heading = slide.querySelector('.exp-company')?.textContent?.trim() || '';
    const role = slide.querySelector('.exp-role')?.textContent?.trim() || '';
    const label = [heading, role].filter(Boolean).join(' – ');
    statusEl.textContent = statusTemplate(idx + 1, total, label);
  };

  const handleSettled = () => {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    if (track.scrollLeft >= maxScroll - 8) {
      currentIndex = total - 1;
    } else if (track.scrollLeft <= 8) {
      currentIndex = 0;
    } else {
      currentIndex = getClosestSlideIndex();
    }
    syncMarkers(currentIndex);
    announceCurrent(currentIndex);
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      hasUserInteracted = true;
      if (track.scrollLeft <= 12) {
        track.scrollTo({
          left: Math.max(0, track.scrollWidth - track.clientWidth),
          behavior: getScrollBehavior(),
        });
      } else {
        scrollToSlide(currentIndex - 1);
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      hasUserInteracted = true;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      if (track.scrollLeft >= maxScroll - 12) {
        track.scrollTo({ left: 0, behavior: getScrollBehavior() });
      } else {
        scrollToSlide(currentIndex + 1);
      }
    });
  }

  // Update active marker smoothly on scroll (throttled via rAF)
  let scrollRaf = 0;
  let settleTimer = 0;
  const hasScrollEnd = 'onscrollend' in window;

  track.addEventListener(
    'scroll',
    () => {
      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(() => {
          const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
          const idx = track.scrollLeft >= maxScroll - 8 ? total - 1 : getClosestSlideIndex();
          if (idx !== currentIndex) {
            currentIndex = idx;
            syncMarkers(currentIndex);
          }
          scrollRaf = 0;
        });
      }

      if (!hasScrollEnd) {
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(handleSettled, 150);
      }
    },
    { passive: true },
  );

  // Flag user-initiated touch/wheel interaction so initial load stays silent
  track.addEventListener('pointerdown', () => {
    hasUserInteracted = true;
  }, { passive: true });
  track.addEventListener('wheel', () => {
    hasUserInteracted = true;
  }, { passive: true });

  if (hasScrollEnd) {
    track.addEventListener('scrollend', handleSettled);
  }

  // Desktop mouse drag-to-scroll (preserves touch swipe and inner links)
  let isPointerDown = false;
  let dragStartX = 0;
  let dragStartScroll = 0;
  let movedEnough = false;

  track.addEventListener('mousedown', (event) => {
    if (event.button !== 0 || event.target.closest('a, button')) return;
    isPointerDown = true;
    movedEnough = false;
    hasUserInteracted = true;
    dragStartX = event.pageX;
    dragStartScroll = track.scrollLeft;
  });

  window.addEventListener('mousemove', (event) => {
    if (!isPointerDown) return;
    const delta = event.pageX - dragStartX;
    if (!movedEnough && Math.abs(delta) > 6) {
      movedEnough = true;
      track.classList.add('is-dragging');
    }
    if (movedEnough) {
      event.preventDefault();
      track.scrollLeft = dragStartScroll - delta * 1.25;
    }
  });

  window.addEventListener('mouseup', () => {
    if (!isPointerDown) return;
    isPointerDown = false;
    if (movedEnough) {
      track.classList.remove('is-dragging');
    }
  });
}

/* --- BOOTSTRAP --- */
initLanguageRouting();
initResponsiveNavbar();
initRoleRotator();
initCarousel();