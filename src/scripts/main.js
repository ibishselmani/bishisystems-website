import {
  BRAND,
  BUILT_CATEGORIES,
  BUILT_APPS,
  ORDER_TEMPLATES,
  ALL_CATALOG_ITEMS,
} from '../data/catalog.js';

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
  const navLinks = [...document.querySelectorAll('.desktop-nav a[href^="#"]')];
  const sectionIds = navLinks.map((a) => a.getAttribute('href')?.slice(1)).filter(Boolean);
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  if (sections.length > 0) {
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const activeHref = `#${entry.target.id}`;
            for (const link of navLinks) {
              if (link.getAttribute('href') === activeHref) {
                link.setAttribute('aria-current', 'location');
              } else {
                link.removeAttribute('aria-current');
              }
            }
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    const toggleBackTop = () => {
      backToTop.hidden = window.scrollY < 480;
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
// 4. Built Apps, Custom Order Templates & Screenshot Viewer Modal
// ============================================================================
function createStorefront() {
  let activeAppCat = 'all';
  let selectedItemId = null;

  const appsFilterBar = document.getElementById('apps-filters');
  const appsGrid = document.getElementById('apps-grid');
  const templatesGrid = document.getElementById('templates-grid');

  const selectedBox = document.getElementById('selected-item-box');
  const selectedChipWrap = document.getElementById('selected-item-chip');
  const quoteScopeSelect = document.getElementById('project-type');

  const productDialog = document.getElementById('product-dialog');
  const productDialogTitle = document.getElementById('product-dialog-title');
  const productDialogBody = document.getElementById('product-dialog-body');
  const productDialogOrderBtn = document.getElementById('product-dialog-order');
  const productDialogLive = document.getElementById('product-dialog-live');

  let activeModalItemId = null;
  let galleryStepFn = null;

  function selectForOrder(id) {
    const item = ALL_CATALOG_ITEMS.find((entry) => entry.id === id);
    if (!item) return;
    selectedItemId = id;
    syncSelectedUI();

    if (quoteScopeSelect) {
      if (BUILT_APPS.some((b) => b.id === item.id)) {
        quoteScopeSelect.value = 'Built App (StorePOS / SCleaning / Family Doc / PantryOrder)';
      } else if (item.category === 'web-page') {
        quoteScopeSelect.value = 'Business Website';
      } else if (item.category === 'web-app') {
        quoteScopeSelect.value = 'Web Application';
      } else {
        quoteScopeSelect.value = 'Custom Desktop or Android App';
      }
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
    const item = selectedItemId ? ALL_CATALOG_ITEMS.find((entry) => entry.id === selectedItemId) : null;
    if (!item) {
      selectedBox.hidden = true;
      return;
    }

    selectedBox.hidden = false;
    const chip = document.createElement('span');
    chip.className = 'quote-chip';
    chip.textContent = item.title;
    const rm = document.createElement('button');
    rm.type = 'button';
    rm.setAttribute('aria-label', `Remove ${item.title}`);
    rm.textContent = '×';
    rm.addEventListener('click', clearSelectedOrder);
    chip.append(rm);
    selectedChipWrap.append(chip);
  }

  function openProductModal(id) {
    const item = ALL_CATALOG_ITEMS.find((entry) => entry.id === id);
    if (!item || !productDialog) return;
    activeModalItemId = id;
    galleryStepFn = null;

    productDialogTitle.textContent = item.title;
    productDialogBody.innerHTML = '';

    const screens =
      Array.isArray(item.screenshots) && item.screenshots.length > 0
        ? item.screenshots
        : item.image
          ? [{ src: item.image, caption: item.title, portrait: Boolean(item.cardPortrait) }]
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
        const current = screens[currentIdx];
        mainImg.src = current.src;
        mainImg.alt = current.caption || item.title;
        stage.classList.toggle('is-portrait', Boolean(current.portrait));
        captionText.textContent = current.caption || item.title;
        counterText.textContent = screens.length > 1 ? `${currentIdx + 1} / ${screens.length}` : '';
        thumbBtns.forEach((btn, i) => {
          btn.setAttribute('aria-current', i === currentIdx ? 'true' : 'false');
        });
      };

      if (screens.length > 1) {
        galleryStepFn = (delta) => updateSlide(currentIdx + delta);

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
          tBtn.className = `gallery-thumb${screen.portrait ? ' is-portrait' : ''}`;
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
    const badge = document.createElement('span');
    badge.className = `badge badge-${item.badgeTone}`;
    badge.textContent = item.availability;
    metaRow.append(cat, badge);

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

    if (productDialogOrderBtn) {
      const isTpl = ORDER_TEMPLATES.some((t) => t.id === item.id);
      productDialogOrderBtn.textContent = isTpl ? 'Order Custom' : 'Order This App';
    }

    productDialog.showModal();
  }

  productDialog?.addEventListener('keydown', (event) => {
    if (!galleryStepFn) return;
    if (event.key === 'ArrowLeft') galleryStepFn(-1);
    if (event.key === 'ArrowRight') galleryStepFn(1);
  });

  productDialogOrderBtn?.addEventListener('click', () => {
    if (activeModalItemId) selectForOrder(activeModalItemId);
  });

  function renderFilterRow(container, categories, activeId, onPick) {
    if (!container) return;
    container.innerHTML = '';
    for (const cat of categories) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-tab';
      btn.textContent = cat.label;
      btn.setAttribute('aria-pressed', String(activeId === cat.id));
      btn.addEventListener('click', () => onPick(cat.id));
      container.append(btn);
    }
  }

  function buildCleanCard(item, isTemplate) {
    const card = document.createElement('article');
    card.className = 'product-card';

    const top = document.createElement('div');

    if (item.image) {
      const thumbBtn = document.createElement('button');
      thumbBtn.type = 'button';
      thumbBtn.className = `product-thumb-btn${item.cardPortrait ? ' is-portrait' : ''}`;
      thumbBtn.setAttribute('aria-label', `Preview ${item.title}`);
      const thumb = document.createElement('img');
      thumb.src = item.image;
      thumb.alt = `${item.title} preview`;
      thumb.className = 'product-thumb';
      thumb.loading = 'lazy';
      thumbBtn.append(thumb);
      const count = Array.isArray(item.screenshots) ? item.screenshots.length : 1;
      const badgeCount = document.createElement('span');
      badgeCount.className = 'screen-count-badge';
      badgeCount.textContent = count > 1 ? `${count} Screens` : 'Preview';
      thumbBtn.append(badgeCount);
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
    badge.textContent = item.availability;
    meta.append(cat, badge);

    const title = document.createElement('h3');
    title.className = 'product-title';
    title.textContent = item.title;

    const summary = document.createElement('p');
    summary.className = 'product-summary';
    summary.textContent = item.summary;

    top.append(meta, title, summary);

    const actions = document.createElement('div');
    actions.className = 'product-actions';

    const detailsBtn = document.createElement('button');
    detailsBtn.type = 'button';
    detailsBtn.className = 'btn btn-ghost btn-sm';
    detailsBtn.textContent = isTemplate ? 'Preview' : 'Screenshots';
    detailsBtn.addEventListener('click', () => openProductModal(item.id));

    const orderBtn = document.createElement('button');
    orderBtn.type = 'button';
    orderBtn.className = 'btn btn-primary btn-sm';
    orderBtn.textContent = isTemplate ? 'Order Custom' : 'Order This App';
    orderBtn.addEventListener('click', () => selectForOrder(item.id));

    actions.append(detailsBtn, orderBtn);
    card.append(top, actions);
    return card;
  }

  function renderApps() {
    renderFilterRow(appsFilterBar, BUILT_CATEGORIES, activeAppCat, (next) => {
      activeAppCat = next;
      renderApps();
    });
    if (!appsGrid) return;
    appsGrid.innerHTML = '';
    const items =
      activeAppCat === 'all' ? BUILT_APPS : BUILT_APPS.filter((item) => item.category === activeAppCat);
    for (const item of items) {
      appsGrid.append(buildCleanCard(item, false));
    }
  }

  function renderTemplates() {
    if (!templatesGrid) return;
    templatesGrid.innerHTML = '';
    for (const item of ORDER_TEMPLATES) {
      templatesGrid.append(buildCleanCard(item, true));
    }
  }

  renderApps();
  renderTemplates();
  syncSelectedUI();

  return {
    getSelectedItemLabel: () => {
      const item = selectedItemId ? ALL_CATALOG_ITEMS.find((entry) => entry.id === selectedItemId) : null;
      return item ? `${item.title} (${item.categoryLabel})` : null;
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
    const details = String(data.get('details') || '').trim();
    const selectedLabel = storefront.getSelectedItemLabel();

    const lines = [
      `New BishiSystems.com Order`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Order Type: ${projectType}`,
      selectedLabel ? `Selected: ${selectedLabel}` : null,
      `Message:\n${details}`,
    ].filter(Boolean);

    lastMessageText = lines.join('\n\n');

    if (waBtn) {
      waBtn.href = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(lastMessageText)}`;
    }
    if (mailBtn) {
      const subject = `BishiSystems Order — ${projectType} (${name})`;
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
initScrollSpyAndBackToTop();
initDialogEnhancements();
const storefront = createStorefront();
initContactForm(storefront);
initScrollRevealFallback();
