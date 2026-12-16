import {
  BRAND,
  BUILT_APPS,
  ORDER_TEMPLATES,
  ALL_CATALOG_ITEMS,
  TESTIMONIALS,
} from '../data/catalog.js';
import {
  UI_STRINGS,
  detectInitialLang,
  getPathLang,
  langPath,
  saveLang,
  localizeItem,
} from '../data/i18n.js';

// ============================================================================
// 0. Multi-Language Support (EN · DE · SQ)
// ============================================================================
let currentLang = detectInitialLang();

function t(key, vars = {}) {
  const parts = key.split('.');
  let val = UI_STRINGS[currentLang];
  for (const p of parts) val = val?.[p];
  if (typeof val !== 'string') {
    val = UI_STRINGS.en;
    for (const p of parts) val = val?.[p];
  }
  if (typeof val !== 'string') return key;
  return val.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
}

// ============================================================================
// Analytics (optional, cookieless — enabled only when BRAND.analytics is set)
// ============================================================================
function initAnalytics() {
  const domain = BRAND.analytics?.plausibleDomain;
  if (!domain) return;
  window.plausible =
    window.plausible ||
    function (...args) {
      (window.plausible.q = window.plausible.q || []).push(args);
    };
  const script = document.createElement('script');
  script.defer = true;
  script.dataset.domain = domain;
  script.src = BRAND.analytics.scriptSrc || 'https://plausible.io/js/script.js';
  document.head.append(script);
}

function track(event, props) {
  if (typeof window.plausible === 'function') window.plausible(event, props ? { props } : undefined);
}

function applyLanguage(lang, { persist = false } = {}) {
  currentLang = UI_STRINGS[lang] ? lang : 'en';
  if (persist) saveLang(currentLang);
  document.documentElement.lang = currentLang;
  document.title = t('meta.title');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));

  // Keep the address bar on the language's own page (/, /de/, /sq/) so links can be shared.
  if ((getPathLang() || 'en') !== currentLang) {
    history.replaceState(history.state, '', langPath(currentLang) + location.search + location.hash);
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    el.setAttribute('alt', t(el.getAttribute('data-i18n-alt')));
  });
  document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === currentLang));
  });

  window.dispatchEvent(new CustomEvent('site-lang-change'));
}

function initLanguageSwitcher() {
  document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'), { persist: true });
    });
  });
}

// ============================================================================
// 1. Dark / Light Theme Toggle (dark-mode-toggle)
// ============================================================================
function getRenderedSiteTheme() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const content = meta?.getAttribute('content') || 'light dark';
  if (content === 'dark' || content === 'light') return content;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function initThemeToggle() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.getElementById('theme-toggle');
  if (!meta || !toggleBtn) return;

  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const notifyThemeChange = () => window.dispatchEvent(new CustomEvent('site-theme-change'));

  toggleBtn.addEventListener('click', () => {
    const systemScheme = darkQuery.matches ? 'dark' : 'light';
    let stored = null;
    try {
      stored = localStorage.getItem('color-scheme');
    } catch {}
    const currentRendered = stored === 'light' || stored === 'dark' ? stored : systemScheme;
    const target = currentRendered === 'dark' ? 'light' : 'dark';

    if (target === systemScheme) {
      try {
        localStorage.removeItem('color-scheme');
      } catch {}
      meta.content = 'light dark';
    } else {
      try {
        localStorage.setItem('color-scheme', target);
      } catch {}
      meta.content = target;
    }
    notifyThemeChange();
  });

  window.addEventListener('storage', (event) => {
    if (event.key === 'color-scheme') {
      meta.content = event.newValue ?? 'light dark';
      notifyThemeChange();
    }
  });

  darkQuery.addEventListener('change', notifyThemeChange);
}

// ============================================================================
// 2. Mobile Navigation Drawer (navigation-drawer) & Scrollspy / Back-to-Top
// ============================================================================
function initNavigationDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const openBtn = document.getElementById('drawer-open');
  const closeBtn = document.getElementById('drawer-close');
  if (!drawer || !openBtn || !closeBtn) return;

  const scroller = drawer.querySelector('.Drawer-scroller');
  const sheet = drawer.querySelector('.Drawer-sheet');
  if (!scroller || !sheet) return;

  async function openDrawer() {
    drawer.showModal();
    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }
    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }

  function closeDrawer() {
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  }

  if (!CSS.supports('animation-timeline: scroll()')) {
    scroller.addEventListener('scroll', () => {
      const width = sheet.offsetWidth || 1;
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
      drawer.style.setProperty('--drawer-backdrop', String(ratio));
    });
  }

  const visibleThreshold = 1 / Math.max(window.innerWidth, 320);
  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries.at(-1);
      if (!entry) return;
      if (entry.intersectionRatio < visibleThreshold && drawer.open) {
        drawer.close();
        openBtn.setAttribute('aria-expanded', 'false');
      }
      if (entry.intersectionRatio >= 0.99 && drawer.open) {
        openBtn.setAttribute('aria-expanded', 'true');
      }
    },
    { root: drawer, threshold: [visibleThreshold, 1] },
  );
  observer.observe(sheet);

  openBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);

  drawer.addEventListener('click', (event) => {
    if (!sheet.contains(event.target)) {
      closeDrawer();
    }
  });

  drawer.addEventListener('cancel', (event) => {
    if (event.cancelable) {
      event.preventDefault();
      closeDrawer();
    }
  });

  drawer.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });
}

function initScrollSpyAndBackToTop() {
  const contactSec = document.getElementById('contact');
  const contactCta = document.querySelector('.header-cta');

  if (contactSec && contactCta) {
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === contactSec) {
            if (entry.isIntersecting) {
              contactCta.setAttribute('aria-current', 'location');
            } else {
              contactCta.removeAttribute('aria-current');
            }
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px' },
    );
    spy.observe(contactSec);
  }

  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    const toggleBackTop = () => {
      backToTop.hidden = window.scrollY < 420;
    };
    window.addEventListener('scroll', toggleBackTop, { passive: true });
    toggleBackTop();
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// ============================================================================
// 3. Dialog Light-Dismiss Fallback & ReturnValue Reset (dialog)
// ============================================================================
function initDialogEnhancements() {
  document.querySelectorAll('dialog.modal').forEach((dialog) => {
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }
  }
}

// ============================================================================
// 4. Unified 4-Column Tabbed Storefront & Screenshot Viewer Modal
// ============================================================================
function createStorefront() {
  let activeTab = 'business';
  let activePlatform = 'all';
  let selectedItemId = null;

  const tabBusinessBtn = document.getElementById('tab-business');
  const tabPersonalBtn = document.getElementById('tab-personal');
  const tabTemplatesBtn = document.getElementById('tab-templates');
  const filterBtns = document.querySelectorAll('.filter-pill[data-platform]');
  const catalogGrid = document.getElementById('catalog-grid');
  const navSwitchLinks = document.querySelectorAll('.desktop-nav [data-switch-tab]');

  const selectedBox = document.getElementById('selected-item-box');
  const selectedChipWrap = document.getElementById('selected-item-chip');
  const quoteScopeSelect = document.getElementById('project-type');

  const productDialog = document.getElementById('product-dialog');
  const productDialogTitle = document.getElementById('product-dialog-title');
  const productDialogBody = document.getElementById('product-dialog-body');
  const productDialogFlyer = document.getElementById('product-dialog-flyer');
  const productDialogDemo = document.getElementById('product-dialog-demo');
  const productDialogOrderBtn = document.getElementById('product-dialog-order');

  let activeModalItemId = null;
  let galleryStepFn = null;

  const resolveItemCover = (item, theme) =>
    theme === 'dark'
      ? item.darkImage || item.lightImage || item.image
      : item.lightImage || item.darkImage || item.image;

  const resolveScreenSrc = (screen, theme) =>
    theme === 'dark'
      ? screen.darkSrc || screen.lightSrc || screen.src
      : screen.lightSrc || screen.darkSrc || screen.src;

  // Cards and gallery thumbnails use the small 640px copy (name-640.webp) of a screenshot.
  const thumbOf = (src) => (src && src.endsWith('.webp') ? src.replace(/\.webp$/, '-640.webp') : src);

  function syncCardThumbThemes() {
    if (!catalogGrid) return;
    const theme = getRenderedSiteTheme();
    catalogGrid.querySelectorAll('img.product-thumb[data-item-id]').forEach((img) => {
      const item = ALL_CATALOG_ITEMS.find((entry) => entry.id === img.dataset.itemId);
      if (!item) return;
      const nextSrc = thumbOf(resolveItemCover(item, theme));
      if (nextSrc && img.getAttribute('src') !== nextSrc) {
        img.src = nextSrc;
      }
    });
  }

  window.addEventListener('site-theme-change', syncCardThumbThemes);

  function setActiveTab(tab) {
    activeTab = ['business', 'personal', 'templates'].includes(tab) ? tab : 'business';
    tabBusinessBtn?.setAttribute('aria-selected', String(activeTab === 'business'));
    tabPersonalBtn?.setAttribute('aria-selected', String(activeTab === 'personal'));
    tabTemplatesBtn?.setAttribute('aria-selected', String(activeTab === 'templates'));

    navSwitchLinks.forEach((link) => {
      if (link.getAttribute('data-switch-tab') === activeTab) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    renderGrid();
  }

  function setPlatformFilter(platform) {
    activePlatform = ['all', 'desktop', 'android', 'web'].includes(platform) ? platform : 'all';
    filterBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-platform') === activePlatform));
    });
    renderGrid();
  }

  function selectForOrder(id) {
    const item = ALL_CATALOG_ITEMS.find((entry) => entry.id === id);
    if (!item) return;
    track('Order Click', { item: item.title });
    selectedItemId = id;
    syncSelectedUI();

    if (quoteScopeSelect) {
      if (item.category === 'web' || item.category === 'web-app') {
        quoteScopeSelect.value = 'web-pwa';
      } else if (item.group === 'personal') {
        quoteScopeSelect.value = 'personal-app';
      } else if (item.group === 'business') {
        quoteScopeSelect.value = 'business-app';
      } else if (item.category === 'web-page') {
        quoteScopeSelect.value = 'business-website';
      } else {
        quoteScopeSelect.value = 'custom-app';
      }
      quoteScopeSelect.dispatchEvent(new Event('change', { bubbles: true }));
    }

    if (productDialog?.open) {
      productDialog.close();
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('full-name')?.focus();
  }

  function clearSelectedOrder() {
    selectedItemId = null;
    syncSelectedUI();
  }

  function syncSelectedUI() {
    if (!selectedBox || !selectedChipWrap) return;
    selectedChipWrap.innerHTML = '';
    const rawItem = selectedItemId ? ALL_CATALOG_ITEMS.find((entry) => entry.id === selectedItemId) : null;
    if (!rawItem) {
      selectedBox.hidden = true;
      return;
    }

    const item = localizeItem(rawItem, currentLang);
    selectedBox.hidden = false;
    const chip = document.createElement('span');
    chip.className = 'quote-chip';
    chip.textContent = item.title;
    const rm = document.createElement('button');
    rm.type = 'button';
    rm.setAttribute('aria-label', t('contact.removeItem', { title: item.title }));
    rm.textContent = '×';
    rm.addEventListener('click', clearSelectedOrder);
    chip.append(rm);
    selectedChipWrap.append(chip);
  }

  function openProductModal(id) {
    const rawItem = ALL_CATALOG_ITEMS.find((entry) => entry.id === id);
    if (!rawItem || !productDialog) return;
    const item = localizeItem(rawItem, currentLang);
    if (!productDialog.open) track('Preview', { item: rawItem.title });
    activeModalItemId = id;
    galleryStepFn = null;
    productDialog.dataset.accent = rawItem.accent || 'indigo';

    productDialogTitle.textContent = item.title;
    productDialogBody.innerHTML = '';

    const screens =
      Array.isArray(item.screenshots) && item.screenshots.length > 0
        ? item.screenshots
        : resolveItemCover(item, getRenderedSiteTheme())
          ? [{ src: resolveItemCover(item, getRenderedSiteTheme()), caption: item.title, portrait: Boolean(item.cardPortrait) }]
          : [];

    if (screens.length > 0) {
      let currentIdx = 0;
      let previewTheme = getRenderedSiteTheme();
      const hasDualTheme = screens.some((s) => s.lightSrc && s.darkSrc);

      const gallery = document.createElement('div');
      gallery.className = 'gallery';

      let themeHint = null;
      let lightBtn = null;
      let darkBtn = null;

      if (hasDualTheme) {
        const toolbar = document.createElement('div');
        toolbar.className = 'gallery-toolbar';

        const pillSwitch = document.createElement('div');
        pillSwitch.className = 'theme-pill-switch';
        pillSwitch.setAttribute('role', 'group');
        pillSwitch.setAttribute('aria-label', t('a11y.screenshotTheme'));

        lightBtn = document.createElement('button');
        lightBtn.type = 'button';
        lightBtn.className = 'theme-pill-btn';
        lightBtn.textContent = t('catalog.lightBtn');

        darkBtn = document.createElement('button');
        darkBtn.type = 'button';
        darkBtn.className = 'theme-pill-btn';
        darkBtn.textContent = t('catalog.darkBtn');

        pillSwitch.append(lightBtn, darkBtn);

        themeHint = document.createElement('span');
        themeHint.className = 'gallery-theme-hint';

        toolbar.append(pillSwitch, themeHint);
        gallery.append(toolbar);
      }

      const stage = document.createElement('div');
      stage.className = 'gallery-stage';

      const mainImg = document.createElement('img');
      mainImg.decoding = 'async';
      mainImg.src = resolveScreenSrc(screens[0], previewTheme);
      mainImg.alt = screens[0].caption || item.title;
      stage.append(mainImg);

      const captionRow = document.createElement('div');
      captionRow.className = 'gallery-caption';
      const captionText = document.createElement('span');
      const counterText = document.createElement('span');
      counterText.className = 'cat-tag';
      captionRow.append(captionText, counterText);

      const thumbBtns = [];
      const thumbImgs = [];

      const updateSlide = (idx) => {
        currentIdx = (idx + screens.length) % screens.length;
        const current = screens[currentIdx];
        const renderedSrc = resolveScreenSrc(current, previewTheme);
        const isShowingLight = previewTheme === 'light' || !current.darkSrc;
        mainImg.src = renderedSrc;
        mainImg.alt = current.caption || item.title;
        stage.classList.toggle('is-portrait', Boolean(current.portrait));
        stage.classList.toggle('is-light-stage', isShowingLight);
        captionText.textContent = current.caption || item.title;
        counterText.textContent = screens.length > 1 ? `${currentIdx + 1} / ${screens.length}` : '';
        thumbBtns.forEach((btn, i) => {
          btn.setAttribute('aria-current', i === currentIdx ? 'true' : 'false');
        });
        thumbImgs.forEach((img, i) => {
          const nextThumb = thumbOf(resolveScreenSrc(screens[i], previewTheme));
          if (nextThumb && img.getAttribute('src') !== nextThumb) {
            img.src = nextThumb;
          }
        });
        if (hasDualTheme) {
          lightBtn.setAttribute('aria-pressed', String(previewTheme === 'light'));
          darkBtn.setAttribute('aria-pressed', String(previewTheme === 'dark'));
          themeHint.textContent =
            previewTheme === 'dark' && !current.darkSrc
              ? t('catalog.phoneLightNote')
              : previewTheme === 'dark'
                ? t('catalog.darkMode')
                : t('catalog.lightMode');
        }
      };

      if (hasDualTheme) {
        lightBtn.addEventListener('click', () => {
          previewTheme = 'light';
          updateSlide(currentIdx);
        });
        darkBtn.addEventListener('click', () => {
          previewTheme = 'dark';
          updateSlide(currentIdx);
        });
      }

      if (screens.length > 1) {
        galleryStepFn = (delta) => updateSlide(currentIdx + delta);

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'gallery-nav gallery-prev';
        prevBtn.setAttribute('aria-label', t('a11y.prevScreen'));
        prevBtn.textContent = '‹';
        prevBtn.addEventListener('click', () => updateSlide(currentIdx - 1));

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'gallery-nav gallery-next';
        nextBtn.setAttribute('aria-label', t('a11y.nextScreen'));
        nextBtn.textContent = '›';
        nextBtn.addEventListener('click', () => updateSlide(currentIdx + 1));

        stage.append(prevBtn, nextBtn);
      }

      gallery.append(stage, captionRow);

      if (screens.length > 1) {
        const thumbs = document.createElement('div');
        thumbs.className = 'gallery-thumbs';
        screens.forEach((screen, idx) => {
          const tBtn = document.createElement('button');
          tBtn.type = 'button';
          tBtn.className = `gallery-thumb${screen.portrait ? ' is-portrait' : ''}`;
          tBtn.setAttribute('aria-label', `${t('catalog.previewBtn')} ${idx + 1}`);
          const tImg = document.createElement('img');
          tImg.loading = 'lazy';
          tImg.decoding = 'async';
          tImg.src = thumbOf(resolveScreenSrc(screen, previewTheme));
          tImg.alt = '';
          tBtn.append(tImg);
          tBtn.addEventListener('click', () => updateSlide(idx));
          thumbBtns.push(tBtn);
          thumbImgs.push(tImg);
          thumbs.append(tBtn);
        });
        gallery.append(thumbs);
      }

      updateSlide(0);
      productDialogBody.append(gallery);
    }

    const metaRow = document.createElement('div');
    metaRow.className = 'product-meta';
    const cat = document.createElement('span');
    cat.className = 'cat-tag';
    cat.textContent = `${item.categoryLabel} · ${item.delivery}`;
    const badge = document.createElement('span');
    badge.className = `badge badge-${item.badgeTone}`;
    badge.textContent = item.availability;
    metaRow.append(cat, badge);
    if (item.priceFrom) {
      const price = document.createElement('span');
      price.className = 'price-tag';
      price.textContent = t('order.priceFrom', { price: item.priceFrom });
      metaRow.append(price);
    }

    productDialogBody.append(metaRow);

    if (item.deliveryNote) {
      const note = document.createElement('div');
      note.className = 'delivery-note';
      note.textContent = item.deliveryNote;
      productDialogBody.append(note);
    }

    const summary = document.createElement('p');
    summary.className = 'product-details-text';
    summary.textContent = item.detailsText || item.summary;

    const highlights = document.createElement('ul');
    highlights.className = 'product-list';
    for (const point of item.highlights) {
      const li = document.createElement('li');
      li.textContent = point;
      highlights.append(li);
    }

    const pills = document.createElement('div');
    pills.className = 'tech-pills';
    for (const tech of item.techStack) {
      const pill = document.createElement('span');
      pill.className = 'tech-pill';
      pill.textContent = tech;
      pills.append(pill);
    }

    productDialogBody.append(summary, highlights, pills);

    const isTpl = ORDER_TEMPLATES.some((tpl) => tpl.id === item.id);

    if (productDialogFlyer) {
      if (isTpl) {
        productDialogFlyer.hidden = true;
      } else {
        productDialogFlyer.href = `/flyer?app=${encodeURIComponent(item.id)}&lang=${currentLang}`;
        productDialogFlyer.hidden = false;
      }
    }

    if (productDialogDemo) {
      if (item.demoUrl) {
        productDialogDemo.href = item.demoUrl;
        productDialogDemo.hidden = false;
      } else {
        productDialogDemo.hidden = true;
      }
    }

    if (productDialogOrderBtn) {
      productDialogOrderBtn.textContent = isTpl ? t('catalog.orderCustomBtn') : t('catalog.orderAppBtn');
    }

    if (!productDialog.open) {
      productDialog.showModal();
      productDialogBody.scrollTop = 0;
    }
  }

  function renderGrid() {
    if (!catalogGrid) return;
    catalogGrid.innerHTML = '';
    const sourceItems = activeTab === 'templates' ? ORDER_TEMPLATES : BUILT_APPS.filter((entry) => entry.group === activeTab);
    const filtered =
      activePlatform === 'all'
        ? sourceItems
        : sourceItems.filter((entry) => (entry.platformTags || [entry.category]).includes(activePlatform));

    if (filtered.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'catalog-empty';
      empty.textContent = t('catalog.emptyFilter');
      catalogGrid.append(empty);
      return;
    }

    for (const rawItem of filtered) {
      const item = localizeItem(rawItem, currentLang);
      const isTpl = ORDER_TEMPLATES.some((tpl) => tpl.id === item.id);
      const card = document.createElement('article');
      card.className = 'product-card';
      card.dataset.accent = rawItem.accent || 'indigo';

      const top = document.createElement('div');

      const coverSrc = resolveItemCover(item, getRenderedSiteTheme());
      if (coverSrc) {
        const thumbBtn = document.createElement('button');
        thumbBtn.type = 'button';
        thumbBtn.className = `product-thumb-btn${item.cardPortrait ? ' is-portrait' : ''}`;
        const thumb = document.createElement('img');
        thumb.src = thumbOf(coverSrc);
        thumb.alt = `${item.title} ${t('catalog.previewBadge').toLowerCase()}`;
        thumb.className = 'product-thumb';
        thumb.dataset.itemId = item.id;
        thumb.loading = 'lazy';
        thumb.decoding = 'async';
        thumbBtn.append(thumb);
        const count = Array.isArray(item.screenshots) ? item.screenshots.length : 1;
        const hasDual = Array.isArray(item.screenshots) && item.screenshots.some((s) => s.lightSrc && s.darkSrc);
        const badgeCount = document.createElement('span');
        badgeCount.className = 'screen-count-badge';
        badgeCount.textContent =
          count > 1
            ? hasDual
              ? t('catalog.screensDualBadge', { n: count })
              : t('catalog.screensBadge', { n: count })
            : t('catalog.previewBadge');
        thumbBtn.append(badgeCount);
        thumbBtn.setAttribute('aria-label', `${badgeCount.textContent} – ${t('catalog.previewBtn')} ${item.title}`);
        thumbBtn.addEventListener('click', () => openProductModal(item.id));
        top.append(thumbBtn);
      }

      const meta = document.createElement('div');
      meta.className = 'product-meta';
      if (coverSrc) meta.classList.add('mt-10');
      const cat = document.createElement('span');
      cat.className = 'cat-tag';
      cat.textContent = item.categoryLabel;
      const badge = document.createElement('span');
      badge.className = `badge badge-${item.badgeTone}`;
      badge.textContent = item.badge;
      meta.append(cat, badge);

      const title = document.createElement('h3');
      title.className = 'product-title';
      title.textContent = item.title;

      const summary = document.createElement('p');
      summary.className = 'product-summary';
      summary.textContent = item.summary;

      top.append(meta, title, summary);

      if (item.priceFrom) {
        const price = document.createElement('p');
        price.className = 'price-tag';
        price.textContent = t('order.priceFrom', { price: item.priceFrom });
        top.append(price);
      }

      const footer = document.createElement('div');
      footer.className = 'product-card-foot';

      if (!isTpl) {
        const quickRow = document.createElement('div');
        quickRow.className = 'card-quick-links';

        const flyerLink = document.createElement('a');
        flyerLink.href = `/flyer?app=${encodeURIComponent(item.id)}&lang=${currentLang}`;
        flyerLink.target = '_blank';
        flyerLink.rel = 'noopener';
        flyerLink.className = 'card-mini-link';
        flyerLink.textContent = t('catalog.flyerBtn');
        quickRow.append(flyerLink);

        if (item.demoUrl) {
          const demoLink = document.createElement('a');
          demoLink.href = item.demoUrl;
          demoLink.target = '_blank';
          demoLink.rel = 'noopener';
          demoLink.className = 'card-mini-link is-demo';
          demoLink.textContent = t('catalog.demoBtn');
          quickRow.append(demoLink);
        }

        footer.append(quickRow);
      }

      const actions = document.createElement('div');
      actions.className = 'product-actions';

      const detailsBtn = document.createElement('button');
      detailsBtn.type = 'button';
      detailsBtn.className = 'btn btn-ghost btn-sm';
      detailsBtn.textContent = t('catalog.previewBtn');
      detailsBtn.addEventListener('click', () => openProductModal(item.id));

      const orderBtn = document.createElement('button');
      orderBtn.type = 'button';
      orderBtn.className = 'btn btn-primary btn-sm';
      orderBtn.textContent = t('catalog.orderBtn');
      orderBtn.addEventListener('click', () => selectForOrder(item.id));

      actions.append(detailsBtn, orderBtn);
      footer.append(actions);
      card.append(top, footer);
      catalogGrid.append(card);
    }
  }

  tabBusinessBtn?.addEventListener('click', () => setActiveTab('business'));
  tabPersonalBtn?.addEventListener('click', () => setActiveTab('personal'));
  tabTemplatesBtn?.addEventListener('click', () => setActiveTab('templates'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setPlatformFilter(btn.getAttribute('data-platform'));
    });
  });

  document.querySelectorAll('[data-switch-tab]').forEach((el) => {
    el.addEventListener('click', () => {
      const targetTab = el.getAttribute('data-switch-tab');
      if (targetTab) setActiveTab(targetTab);
    });
  });

  productDialog?.addEventListener('keydown', (event) => {
    if (!galleryStepFn) return;
    if (event.key === 'ArrowLeft') galleryStepFn(-1);
    if (event.key === 'ArrowRight') galleryStepFn(1);
  });

  productDialogOrderBtn?.addEventListener('click', () => {
    if (activeModalItemId) selectForOrder(activeModalItemId);
  });

  window.addEventListener('site-lang-change', () => {
    renderGrid();
    syncSelectedUI();
    if (productDialog?.open && activeModalItemId) {
      openProductModal(activeModalItemId);
    }
  });

  function openFromHash() {
    const m = location.hash.match(/^#app=([a-z0-9-]+)$/i);
    if (!m) return;
    const target = ALL_CATALOG_ITEMS.find((entry) => entry.id === m[1]);
    if (!target) return;
    setPlatformFilter('all');
    setActiveTab(target.group || 'business');
    openProductModal(target.id);
  }

  window.addEventListener('hashchange', openFromHash);

  setActiveTab('business');
  syncSelectedUI();
  openFromHash();

  return {
    getSelectedItemLabel: () => {
      const rawItem = selectedItemId ? ALL_CATALOG_ITEMS.find((entry) => entry.id === selectedItemId) : null;
      if (!rawItem) return null;
      const item = localizeItem(rawItem, currentLang);
      return `${item.title} (${item.categoryLabel})`;
    },
  };
}

// ============================================================================
// 5. Form Validation After Interaction + Submission (validate-input-after-interaction)
// ============================================================================
function initContactForm(storefront) {
  const form = document.getElementById('quote-form');
  if (!form) return;

  const confirmBox = document.getElementById('form-confirmation');
  const waBtn = document.getElementById('confirm-whatsapp-btn');
  const mailBtn = document.getElementById('confirm-email-btn');
  const copySummaryBtn = document.getElementById('confirm-copy-btn');
  const copyMailBtn = document.getElementById('copy-email-btn');

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);
  let announceTimer;
  let announcedField;

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute('aria-label')}: `);
    });
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const flagged = new WeakSet();
  const announced = new WeakSet();
  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');

  const syncAria = (el, announce = false) => {
    if (!el.matches?.('input, select, textarea')) return;
    const invalid = supportsUserInvalid
      ? el.matches(':user-invalid')
      : el.classList.contains('user-invalid-fallback');
    if (invalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  if (!supportsUserInvalid) {
    const dirtyState = new WeakMap();
    const updateFallback = (input) => {
      const isValid = input.validity.valid;
      input.classList.toggle('user-invalid-fallback', !isValid);
      input.classList.toggle('user-valid-fallback', isValid);
      syncAria(input, !isValid);
    };

    form.addEventListener(
      'blur',
      (e) => {
        const input = e.target;
        if (!input.checkValidity) return;
        const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(input, state);
        if (state.hasInteracted) updateFallback(input);
      },
      true,
    );

    form.addEventListener('input', (e) => {
      const input = e.target;
      if (!input.checkValidity) return;
      const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.set(input, state);
      if (state.hasBlurred) updateFallback(input);
    });

    form.addEventListener('change', (e) => {
      const input = e.target;
      if (!input.checkValidity) return;
      const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.set(input, state);
      if (state.hasBlurred) updateFallback(input);
    });

    form.addEventListener(
      'invalid',
      (e) => {
        const input = e.target;
        if (!input.checkValidity) return;
        dirtyState.set(input, { hasInteracted: true, hasBlurred: true });
        announced.add(input);
        updateFallback(input);
      },
      true,
    );
  }

  form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

  if (supportsUserInvalid) {
    form.addEventListener('blur', (e) => syncAria(e.target, true), true);
    form.addEventListener('input', (e) => {
      if (e.target.hasAttribute('aria-invalid')) syncAria(e.target);
    });
    form.addEventListener('change', (e) => syncAria(e.target, true), true);
    form.addEventListener(
      'invalid',
      (e) => {
        announced.add(e.target);
        syncAria(e.target);
      },
      true,
    );
  }

  form.addEventListener(
    'reset',
    () => {
      setTimeout(() => {
        form.querySelectorAll('input, select, textarea').forEach((el) => {
          el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          syncAria(el);
        });
      });
    },
    true,
  );

  let lastMessageText = '';
  const submitBtn = document.getElementById('quote-submit');
  const confirmTitle = document.getElementById('confirm-title');
  const confirmLead = document.getElementById('confirm-lead');

  const setConfirmState = (state) => {
    const keys = {
      ready: ['form.readyTitle', 'form.readyLead'],
      sent: ['order.sentTitle', 'order.sentLead'],
      error: ['form.readyTitle', 'order.sendError'],
    }[state];
    // data-i18n keeps the text right when the language is switched afterwards.
    if (confirmTitle) {
      confirmTitle.dataset.i18n = keys[0];
      confirmTitle.textContent = t(keys[0]);
    }
    if (confirmLead) {
      confirmLead.dataset.i18n = keys[1];
      confirmLead.textContent = t(keys[1]);
    }
  };

  /** POSTs the request to BRAND.form.endpoint (Web3Forms, Formspree, ...). Returns true on success. */
  async function sendToEndpoint(payload) {
    const { endpoint, accessKey } = BRAND.form || {};
    const body = accessKey ? { access_key: accessKey, ...payload } : payload;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
    return res.ok;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const selectEl = document.getElementById('project-type');
    const projectType =
      selectEl?.selectedOptions?.[0]?.textContent?.trim() || String(data.get('projectType') || '').trim();
    const details = String(data.get('details') || '').trim();
    const selectedLabel = storefront.getSelectedItemLabel();

    const lines = [
      t('form.summaryHeading'),
      `${t('form.summaryName')}: ${name}`,
      `${t('form.summaryEmail')}: ${email}`,
      `${t('form.summaryOrderType')}: ${projectType}`,
      selectedLabel ? `${t('form.summarySelected')}: ${selectedLabel}` : null,
      `${t('form.summaryMessage')}:\n${details}`,
    ].filter(Boolean);

    lastMessageText = lines.join('\n\n');

    if (waBtn) {
      waBtn.href = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(lastMessageText)}`;
    }
    if (mailBtn) {
      const subject = `${t('form.emailSubjectPrefix')} — ${projectType} (${name})`;
      mailBtn.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastMessageText)}`;
    }
    track('Form Submit', { type: projectType });

    let state = 'ready';
    // Bots fill the hidden "botcheck" field; their requests are silently not sent.
    if (BRAND.form?.endpoint && !data.get('botcheck')) {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t('order.sending');
      }
      try {
        const ok = await sendToEndpoint({
          subject: `${t('form.emailSubjectPrefix')} — ${projectType} (${name})`,
          from_name: 'BishiSystems.com',
          name,
          email,
          replyto: email,
          projectType,
          selected: selectedLabel || '',
          message: details,
          language: currentLang,
        });
        state = ok ? 'sent' : 'error';
      } catch {
        state = 'error';
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = t('form.submitBtn');
        }
      }
      if (state === 'sent') form.reset();
    }

    setConfirmState(state);
    if (confirmBox) {
      confirmBox.hidden = false;
      confirmBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  waBtn?.addEventListener('click', () => track('WhatsApp Click', { from: 'form' }));
  mailBtn?.addEventListener('click', () => track('Email Click', { from: 'form' }));

  copySummaryBtn?.addEventListener('click', async () => {
    if (!lastMessageText) return;
    try {
      await navigator.clipboard.writeText(lastMessageText);
      copySummaryBtn.textContent = t('contact.copiedBtn');
      setTimeout(() => {
        copySummaryBtn.textContent = t('form.copySummary');
      }, 2200);
    } catch {}
  });

  copyMailBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      copyMailBtn.textContent = t('contact.copiedBtn');
      setTimeout(() => {
        copyMailBtn.textContent = t('contact.copyBtn');
      }, 2000);
    } catch {}
  });
}

// ============================================================================
// 6. Scroll Reveal Fallback (scroll-entry-exit-effects)
// ============================================================================
function initScrollRevealFallback() {
  if (
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    const targets = document.querySelectorAll('.reveal');
    targets.forEach((el) => {
      el.style.opacity = '0.25';
      el.style.transform = 'translateY(16px)';
      el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );

    targets.forEach((el) => observer.observe(el));
  }
}

// ============================================================================
// 7. Testimonials (hidden until TESTIMONIALS in catalog.js has entries)
// ============================================================================
function initTestimonials() {
  const section = document.getElementById('testimonials');
  const grid = document.getElementById('testimonials-grid');
  if (!section || !grid || TESTIMONIALS.length === 0) return;

  const pick = (value) => (typeof value === 'string' ? value : value?.[currentLang] || value?.en || '');
  const render = () => {
    grid.replaceChildren(
      ...TESTIMONIALS.map((entry) => {
        const figure = document.createElement('figure');
        figure.className = 'testimonial';
        const quote = document.createElement('blockquote');
        quote.textContent = pick(entry.quote);
        const caption = document.createElement('figcaption');
        const name = document.createElement('strong');
        name.textContent = entry.name;
        caption.append(name);
        const role = pick(entry.role);
        if (role) caption.append(` · ${role}`);
        figure.append(quote, caption);
        return figure;
      }),
    );
  };

  section.hidden = false;
  render();
  window.addEventListener('site-lang-change', render);
}

// Boot
initAnalytics();
initLanguageSwitcher();
initThemeToggle();
initNavigationDrawer();
initScrollSpyAndBackToTop();
initDialogEnhancements();
const storefront = createStorefront();
initContactForm(storefront);
initTestimonials();
applyLanguage(currentLang);
initScrollRevealFallback();
