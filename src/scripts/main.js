import { BRAND, CATEGORIES, CATALOG_ITEMS, PRICING_TIERS } from '../data/catalog.js';

const STORAGE_CART_KEY = 'bishisystems-quote-cart';

// ============================================================================
// 1. Dark / Light Theme Toggle (dark-mode-toggle)
// ============================================================================
function initThemeToggle() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.getElementById('theme-toggle');
  if (!meta || !toggleBtn) return;

  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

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
  });

  window.addEventListener('storage', (event) => {
    if (event.key === 'color-scheme') {
      meta.content = event.newValue ?? 'light dark';
    }
  });
}

// ============================================================================
// 2. Mobile Navigation Drawer (navigation-drawer)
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
// 4. Storefront State, Filtering, Quote Cart & Modals
// ============================================================================
function createStorefront() {
  let activeCategory = 'all';
  let selectedIds = loadCart();

  const filterBar = document.getElementById('catalog-filters');
  const catalogGrid = document.getElementById('catalog-grid');
  const pricingGrid = document.getElementById('pricing-grid');
  const cartCountBadge = document.getElementById('cart-count');
  const cartOpenBtn = document.getElementById('cart-open-btn');
  const quoteSummaryBox = document.getElementById('quote-summary-box');
  const quoteChips = document.getElementById('quote-chips');
  const quoteScopeSelect = document.getElementById('project-type');

  const productDialog = document.getElementById('product-dialog');
  const productDialogTitle = document.getElementById('product-dialog-title');
  const productDialogBody = document.getElementById('product-dialog-body');
  const productDialogToggle = document.getElementById('product-dialog-toggle');
  const productDialogLive = document.getElementById('product-dialog-live');

  const cartDialog = document.getElementById('cart-dialog');
  const cartDialogList = document.getElementById('cart-dialog-list');
  const cartProceedBtn = document.getElementById('cart-proceed-btn');
  const cartClearBtn = document.getElementById('cart-clear-btn');

  let activeModalItemId = null;

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        const validIds = new Set(CATALOG_ITEMS.map((item) => item.id));
        return parsed.filter((id) => validIds.has(id));
      }
    } catch {}
    return [];
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(selectedIds));
    } catch {}
  }

  function toggleCartItem(id) {
    if (selectedIds.includes(id)) {
      selectedIds = selectedIds.filter((item) => item !== id);
    } else {
      selectedIds = [...selectedIds, id];
    }
    saveCart();
    syncCartUI();
    renderCatalog();
    if (activeModalItemId === id) {
      updateModalToggleLabel(id);
    }
  }

  function updateModalToggleLabel(id) {
    if (!productDialogToggle) return;
    const inCart = selectedIds.includes(id);
    productDialogToggle.textContent = inCart ? 'Added to Quote ✓' : 'Add to Quote';
    productDialogToggle.classList.toggle('btn-added', inCart);
    productDialogToggle.classList.toggle('btn-primary', !inCart);
  }

  function openProductModal(id) {
    const item = CATALOG_ITEMS.find((entry) => entry.id === id);
    if (!item || !productDialog) return;
    activeModalItemId = id;

    productDialogTitle.textContent = item.title;
    productDialogBody.innerHTML = '';

    const screens =
      Array.isArray(item.screenshots) && item.screenshots.length > 0
        ? item.screenshots
        : item.image
          ? [{ src: item.image, caption: item.title }]
          : [];

    if (screens.length > 0) {
      let currentIdx = 0;
      const gallery = document.createElement('div');
      gallery.className = 'gallery';

      const stage = document.createElement('div');
      stage.className = 'gallery-stage';

      const mainImg = document.createElement('img');
      mainImg.src = screens[0].src;
      mainImg.alt = screens[0].caption || item.title;
      stage.append(mainImg);

      const captionRow = document.createElement('div');
      captionRow.className = 'gallery-caption';
      const captionText = document.createElement('span');
      const counterText = document.createElement('span');
      counterText.className = 'cat-tag';
      captionRow.append(captionText, counterText);

      const thumbBtns = [];

      const updateSlide = (idx) => {
        currentIdx = (idx + screens.length) % screens.length;
        mainImg.src = screens[currentIdx].src;
        mainImg.alt = screens[currentIdx].caption || item.title;
        captionText.textContent = screens[currentIdx].caption || item.title;
        counterText.textContent = screens.length > 1 ? `${currentIdx + 1} / ${screens.length}` : '';
        thumbBtns.forEach((btn, i) => {
          btn.setAttribute('aria-current', i === currentIdx ? 'true' : 'false');
        });
      };

      if (screens.length > 1) {
        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'gallery-nav gallery-prev';
        prevBtn.setAttribute('aria-label', 'Previous screenshot');
        prevBtn.textContent = '‹';
        prevBtn.addEventListener('click', () => updateSlide(currentIdx - 1));

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'gallery-nav gallery-next';
        nextBtn.setAttribute('aria-label', 'Next screenshot');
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
          tBtn.className = 'gallery-thumb';
          tBtn.setAttribute('aria-label', `View screenshot ${idx + 1}`);
          const tImg = document.createElement('img');
          tImg.src = screen.src;
          tImg.alt = '';
          tBtn.append(tImg);
          tBtn.addEventListener('click', () => updateSlide(idx));
          thumbBtns.push(tBtn);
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
    const price = document.createElement('span');
    price.className = 'product-price';
    price.textContent = item.priceLabel;
    metaRow.append(cat, price);

    productDialogBody.append(metaRow);

    if (item.deliveryNote) {
      const note = document.createElement('div');
      note.className = 'delivery-note';
      note.textContent = item.deliveryNote;
      productDialogBody.append(note);
    }

    const summary = document.createElement('p');
    summary.textContent = item.summary;
    summary.style.margin = '0';
    summary.style.color = 'var(--ink-2)';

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

    if (item.liveUrl) {
      productDialogLive.href = item.liveUrl;
      productDialogLive.textContent = item.liveLabel || 'Live Preview';
      productDialogLive.hidden = false;
    } else {
      productDialogLive.hidden = true;
    }

    updateModalToggleLabel(id);
    productDialog.showModal();
  }

  function renderFilters() {
    if (!filterBar) return;
    filterBar.innerHTML = '';
    for (const cat of CATEGORIES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-tab';
      btn.textContent = cat.label;
      btn.setAttribute('aria-pressed', String(activeCategory === cat.id));
      btn.addEventListener('click', () => {
        activeCategory = cat.id;
        renderFilters();
        renderCatalog();
      });
      filterBar.append(btn);
    }
  }

  function renderCatalog() {
    if (!catalogGrid) return;
    catalogGrid.innerHTML = '';
    const items =
      activeCategory === 'all'
        ? CATALOG_ITEMS
        : CATALOG_ITEMS.filter((item) => item.category === activeCategory);

    for (const item of items) {
      const inCart = selectedIds.includes(item.id);
      const card = document.createElement('article');
      card.className = 'product-card';

      const top = document.createElement('div');

      if (item.image) {
        const thumbBtn = document.createElement('button');
        thumbBtn.type = 'button';
        thumbBtn.className = 'product-thumb-btn';
        thumbBtn.setAttribute('aria-label', `View screenshots and details for ${item.title}`);
        const thumb = document.createElement('img');
        thumb.src = item.image;
        thumb.alt = `${item.title} preview`;
        thumb.className = 'product-thumb';
        thumb.loading = 'lazy';
        thumbBtn.append(thumb);
        const count = Array.isArray(item.screenshots) ? item.screenshots.length : 1;
        if (count > 1) {
          const badgeCount = document.createElement('span');
          badgeCount.className = 'screen-count-badge';
          badgeCount.textContent = `${count} Screens`;
          thumbBtn.append(badgeCount);
        }
        thumbBtn.addEventListener('click', () => openProductModal(item.id));
        top.append(thumbBtn);
      }

      const meta = document.createElement('div');
      meta.className = 'product-meta';
      if (item.image) meta.style.marginTop = '14px';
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

      const price = document.createElement('div');
      price.className = 'product-price';
      price.textContent = item.priceLabel;

      const summary = document.createElement('p');
      summary.className = 'product-summary';
      summary.textContent = item.summary;

      const list = document.createElement('ul');
      list.className = 'product-list';
      for (const h of item.highlights) {
        const li = document.createElement('li');
        li.textContent = h;
        list.append(li);
      }

      top.append(meta, title, price, summary, list);

      const actions = document.createElement('div');
      actions.className = 'product-actions';

      const detailsBtn = document.createElement('button');
      detailsBtn.type = 'button';
      detailsBtn.className = 'btn btn-ghost btn-sm';
      detailsBtn.textContent = 'View Details';
      detailsBtn.addEventListener('click', () => openProductModal(item.id));

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = `btn btn-sm ${inCart ? 'btn-added' : 'btn-primary'}`;
      addBtn.textContent = inCart ? 'Added ✓' : 'Add to Quote';
      addBtn.addEventListener('click', () => toggleCartItem(item.id));

      actions.append(detailsBtn, addBtn);
      card.append(top, actions);
      catalogGrid.append(card);
    }
  }

  function renderPricing() {
    if (!pricingGrid) return;
    pricingGrid.innerHTML = '';
    for (const tier of PRICING_TIERS) {
      const card = document.createElement('article');
      card.className = `pricing-card${tier.popular ? ' is-popular' : ''}`;

      const top = document.createElement('div');
      if (tier.popular) {
        const pop = document.createElement('span');
        pop.className = 'badge badge-brand';
        pop.textContent = 'Most Popular';
        top.append(pop);
      }

      const name = document.createElement('h3');
      name.style.marginTop = tier.popular ? '12px' : '0';
      name.style.fontSize = '1.35rem';
      name.textContent = tier.name;

      const priceRow = document.createElement('div');
      priceRow.className = 'price-row';
      const amount = document.createElement('span');
      amount.className = 'price-amount';
      amount.textContent = tier.price;
      const cadence = document.createElement('span');
      cadence.className = 'price-cadence';
      cadence.textContent = tier.cadence;
      priceRow.append(amount, cadence);

      const desc = document.createElement('p');
      desc.className = 'pricing-desc';
      desc.textContent = tier.description;

      const list = document.createElement('ul');
      list.className = 'pricing-features';
      for (const feat of tier.features) {
        const li = document.createElement('li');
        li.textContent = feat;
        list.append(li);
      }

      top.append(name, priceRow, desc, list);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn ${tier.popular ? 'btn-primary' : 'btn-secondary'}`;
      btn.textContent = tier.ctaLabel;
      btn.addEventListener('click', () => {
        if (!selectedIds.includes(tier.catalogId)) {
          selectedIds = [...selectedIds, tier.catalogId];
          saveCart();
          syncCartUI();
          renderCatalog();
        }
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('full-name')?.focus();
      });

      card.append(top, btn);
      pricingGrid.append(card);
    }
  }

  function renderCartModal() {
    if (!cartDialogList) return;
    cartDialogList.innerHTML = '';
    if (selectedIds.length === 0) {
      const empty = document.createElement('p');
      empty.style.color = 'var(--muted)';
      empty.style.margin = '0';
      empty.textContent =
        'Your quote list is empty. Add any desktop app, Android app, or web service from the catalog to build a custom quote.';
      cartDialogList.append(empty);
      if (cartProceedBtn) cartProceedBtn.disabled = true;
      if (cartClearBtn) cartClearBtn.disabled = true;
      return;
    }

    if (cartProceedBtn) cartProceedBtn.disabled = false;
    if (cartClearBtn) cartClearBtn.disabled = false;

    for (const id of selectedIds) {
      const item = CATALOG_ITEMS.find((entry) => entry.id === id);
      if (!item) continue;

      const row = document.createElement('div');
      row.className = 'cart-item-row';

      const info = document.createElement('div');
      const title = document.createElement('div');
      title.style.fontWeight = '600';
      title.textContent = item.title;
      const sub = document.createElement('div');
      sub.style.fontSize = '0.84rem';
      sub.style.color = 'var(--muted)';
      sub.textContent = `${item.categoryLabel} · ${item.priceLabel}`;
      info.append(title, sub);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'btn btn-ghost btn-sm';
      removeBtn.textContent = 'Remove';
      removeBtn.addEventListener('click', () => {
        toggleCartItem(id);
        renderCartModal();
      });

      row.append(info, removeBtn);
      cartDialogList.append(row);
    }
  }

  function syncCartUI() {
    if (cartCountBadge) {
      cartCountBadge.textContent = String(selectedIds.length);
    }

    if (quoteSummaryBox && quoteChips) {
      quoteChips.innerHTML = '';
      if (selectedIds.length === 0) {
        quoteSummaryBox.hidden = true;
      } else {
        quoteSummaryBox.hidden = false;
        for (const id of selectedIds) {
          const item = CATALOG_ITEMS.find((entry) => entry.id === id);
          if (!item) continue;
          const chip = document.createElement('span');
          chip.className = 'quote-chip';
          chip.textContent = item.title;
          const rm = document.createElement('button');
          rm.type = 'button';
          rm.setAttribute('aria-label', `Remove ${item.title}`);
          rm.textContent = '×';
          rm.addEventListener('click', () => toggleCartItem(id));
          chip.append(rm);
          quoteChips.append(chip);
        }
      }
    }

    if (quoteScopeSelect && selectedIds.length > 0 && !quoteScopeSelect.value) {
      const firstItem = CATALOG_ITEMS.find((entry) => entry.id === selectedIds[0]);
      if (firstItem) {
        const map = {
          desktop: 'Desktop App',
          android: 'Android App',
          web: 'Web Page / Web Application',
          other: 'Other / Cloud & Automation',
        };
        quoteScopeSelect.value = map[firstItem.category] || '';
      }
    }
  }

  // Bento card quick-filter jump
  document.querySelectorAll('[data-filter-jump]').forEach((card) => {
    card.addEventListener('click', () => {
      const cat = card.getAttribute('data-filter-jump');
      if (cat) {
        activeCategory = cat;
        renderFilters();
        renderCatalog();
        document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  productDialogToggle?.addEventListener('click', () => {
    if (activeModalItemId) toggleCartItem(activeModalItemId);
  });

  cartOpenBtn?.addEventListener('click', () => {
    renderCartModal();
    cartDialog?.showModal();
  });

  cartClearBtn?.addEventListener('click', () => {
    selectedIds = [];
    saveCart();
    syncCartUI();
    renderCatalog();
    renderCartModal();
  });

  cartProceedBtn?.addEventListener('click', () => {
    cartDialog?.close();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('full-name')?.focus();
  });

  renderFilters();
  renderCatalog();
  renderPricing();
  syncCartUI();

  return {
    getSelectedTitles: () =>
      selectedIds
        .map((id) => CATALOG_ITEMS.find((entry) => entry.id === id))
        .filter(Boolean)
        .map((item) => `${item.title} (${item.priceLabel})`),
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

  // --- Accessible ARIA + Live Region Sync ---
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

  // Fallback for browsers without :user-invalid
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

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const projectType = String(data.get('projectType') || '').trim();
    const budget = String(data.get('budget') || 'Not specified').trim();
    const details = String(data.get('details') || '').trim();
    const selectedItems = storefront.getSelectedTitles();

    const lines = [
      `New BishiSystems.com Inquiry`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Project Type: ${projectType}`,
      `Estimated Budget: ${budget}`,
      selectedItems.length ? `Selected Catalog Items:\n- ${selectedItems.join('\n- ')}` : null,
      `Project Details:\n${details}`,
    ].filter(Boolean);

    lastMessageText = lines.join('\n\n');

    if (waBtn) {
      waBtn.href = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(lastMessageText)}`;
    }
    if (mailBtn) {
      const subject = `BishiSystems Quote Request — ${projectType} (${name})`;
      mailBtn.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastMessageText)}`;
    }
    if (confirmBox) {
      confirmBox.hidden = false;
      confirmBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  copySummaryBtn?.addEventListener('click', async () => {
    if (!lastMessageText) return;
    try {
      await navigator.clipboard.writeText(lastMessageText);
      copySummaryBtn.textContent = 'Copied ✓';
      setTimeout(() => {
        copySummaryBtn.textContent = 'Copy Summary';
      }, 2200);
    } catch {}
  });

  copyMailBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      copyMailBtn.textContent = 'Copied ✓';
      setTimeout(() => {
        copyMailBtn.textContent = 'Copy';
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

// Boot
initThemeToggle();
initNavigationDrawer();
initDialogEnhancements();
const storefront = createStorefront();
initContactForm(storefront);
initScrollRevealFallback();
