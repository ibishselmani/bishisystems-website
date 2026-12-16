import { BRAND, BUILT_APPS } from '../data/catalog.js';
import { UI_STRINGS, SUPPORTED_LANGS, getSavedLang, saveLang, localizeItem } from '../data/i18n.js';
import qrcode from './qrcode-lib.js';

const params = new URLSearchParams(location.search);
let currentAppId = BUILT_APPS.some((a) => a.id === params.get('app')) ? params.get('app') : BUILT_APPS[0].id;
const requestedLang = params.get('lang');
let currentLang = SUPPORTED_LANGS.includes(requestedLang) ? requestedLang : getSavedLang() || 'en';

const appSelect = document.getElementById('flyer-app-select');
const selectLabel = document.getElementById('flyer-select-label');
const backLink = document.getElementById('flyer-back');
const printBtn = document.getElementById('flyer-print-btn');
const sheet = document.getElementById('flyer-sheet');
const langBtns = document.querySelectorAll('.lang-btn[data-lang]');

function t(key) {
  const get = (obj) => key.split('.').reduce((v, k) => v?.[k], obj);
  const val = get(UI_STRINGS[currentLang]);
  return typeof val === 'string' ? val : get(UI_STRINGS.en) || key;
}

function makeQrSvg(url) {
  const qr = qrcode(0, 'M');
  qr.addData(url);
  qr.make();
  return qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
}

function populateSelect() {
  if (!appSelect) return;
  appSelect.replaceChildren(
    ...BUILT_APPS.map((raw) => {
      const item = localizeItem(raw, currentLang);
      const opt = document.createElement('option');
      opt.value = raw.id;
      opt.textContent = `${item.title} (${item.categoryLabel})`;
      opt.selected = raw.id === currentAppId;
      return opt;
    }),
  );
}

function syncUrl() {
  const next = new URL(location.href);
  next.searchParams.set('app', currentAppId);
  next.searchParams.set('lang', currentLang);
  history.replaceState(null, '', next.pathname + next.search);
}

function renderFlyer() {
  const raw = BUILT_APPS.find((a) => a.id === currentAppId) || BUILT_APPS[0];
  const item = localizeItem(raw, currentLang);

  document.documentElement.lang = currentLang;
  document.title = `${item.title} — ${t('flyer.pageTitle')}`;
  if (selectLabel) selectLabel.textContent = t('flyer.selectApp');
  if (printBtn) printBtn.textContent = t('flyer.printBtn');
  if (backLink) {
    backLink.textContent = t('flyer.backBtn');
    backLink.href = `${currentLang === 'en' ? '/' : `/${currentLang}/`}#app=${encodeURIComponent(raw.id)}`;
  }

  langBtns.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === currentLang));
  });
  populateSelect();
  syncUrl();

  if (!sheet) return;
  const targetUrl = raw.demoUrl || `https://${BRAND.domain}/#app=${raw.id}`;
  const qrCaption = raw.demoUrl ? t('flyer.scanDemo') : t('flyer.scanPreview');
  const shotSrc = raw.lightImage || raw.darkImage || raw.image;

  const head = document.createElement('div');
  head.className = 'flyer-head';
  const brand = document.createElement('div');
  brand.className = 'flyer-brand';
  const logo = document.createElement('img');
  logo.src = '/favicon.svg';
  logo.alt = '';
  const brandName = document.createElement('span');
  brandName.textContent = `${BRAND.name} · ${BRAND.domain}`;
  brand.append(logo, brandName);

  const catPill = document.createElement('span');
  catPill.className = 'flyer-cat-pill';
  catPill.textContent = `${item.categoryLabel} · ${item.delivery}`;
  head.append(brand, catPill);

  const hero = document.createElement('div');
  hero.className = 'flyer-hero';

  const heroCopy = document.createElement('div');
  const h1 = document.createElement('h1');
  h1.className = 'flyer-title';
  h1.textContent = item.title;

  const sub = document.createElement('p');
  sub.className = 'flyer-sub';
  sub.textContent = item.summary;

  const detail = document.createElement('p');
  detail.className = 'flyer-detail';
  detail.textContent = item.detailsText || '';

  const tags = document.createElement('div');
  tags.className = 'flyer-tags';
  for (const tech of item.techStack || []) {
    const tag = document.createElement('span');
    tag.className = 'flyer-tag';
    tag.textContent = tech;
    tags.append(tag);
  }
  heroCopy.append(h1, sub, detail, tags);

  const visual = document.createElement('div');
  visual.className = 'flyer-visual';
  const shotWrap = document.createElement('div');
  shotWrap.className = `flyer-shot${raw.cardPortrait ? ' is-portrait' : ''}`;
  const img = document.createElement('img');
  img.src = shotSrc;
  img.alt = item.title;
  shotWrap.append(img);

  const qrBox = document.createElement('div');
  qrBox.className = 'flyer-qr-box';
  const qrSvg = document.createElement('div');
  qrSvg.className = 'flyer-qr-svg';
  qrSvg.innerHTML = makeQrSvg(targetUrl);
  const qrCap = document.createElement('div');
  qrCap.className = 'flyer-qr-cap';
  qrCap.textContent = qrCaption;
  qrBox.append(qrSvg, qrCap);
  visual.append(shotWrap, qrBox);

  hero.append(heroCopy, visual);

  const cols = document.createElement('div');
  cols.className = 'flyer-columns';

  const featPanel = document.createElement('section');
  featPanel.className = 'flyer-panel';
  const featH2 = document.createElement('h2');
  featH2.textContent = t('flyer.highlightsTitle');
  const featList = document.createElement('ul');
  featList.className = 'flyer-bullets';
  for (const point of item.highlights || []) {
    const li = document.createElement('li');
    li.textContent = point;
    featList.append(li);
  }
  featPanel.append(featH2, featList);

  const howPanel = document.createElement('section');
  howPanel.className = 'flyer-panel';
  const howH2 = document.createElement('h2');
  howH2.textContent = t('flyer.howTitle');
  const stepList = document.createElement('ol');
  stepList.className = 'flyer-steps';
  for (const stepKey of ['flyer.step1', 'flyer.step2', 'flyer.step3', 'flyer.step4']) {
    const li = document.createElement('li');
    li.textContent = t(stepKey);
    stepList.append(li);
  }
  howPanel.append(howH2, stepList);
  cols.append(featPanel, howPanel);

  const trust = document.createElement('div');
  trust.className = 'flyer-trust';
  const trustL = document.createElement('span');
  trustL.textContent = t('flyer.trustBadge');
  const trustR = document.createElement('span');
  trustR.textContent = raw.demoUrl ? raw.demoUrl.replace(/^https?:\/\//, '') : BRAND.domain;
  trust.append(trustL, trustR);

  const foot = document.createElement('footer');
  foot.className = 'flyer-foot';
  const footL = document.createElement('div');
  const titleB = document.createElement('strong');
  titleB.textContent = `${t('flyer.contactTitle')}: ${BRAND.founder}`;
  const lineL = document.createElement('div');
  lineL.textContent = `WhatsApp: ${BRAND.whatsappDisplay} · ${BRAND.email}`;
  footL.append(titleB, lineL);

  const footR = document.createElement('div');
  footR.textContent = 'EN · DE · SQ';
  foot.append(footL, footR);

  sheet.replaceChildren(head, hero, cols, trust, foot);
}

appSelect?.addEventListener('change', () => {
  currentAppId = appSelect.value;
  renderFlyer();
});

langBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const lang = btn.getAttribute('data-lang');
    if (SUPPORTED_LANGS.includes(lang)) {
      currentLang = lang;
      saveLang(lang);
      renderFlyer();
    }
  });
});

printBtn?.addEventListener('click', () => window.print());

renderFlyer();
