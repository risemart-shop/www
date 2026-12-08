import { MARKET, ORDERS, THEMES, type MoodKey, type ThemeConfig } from '@/data/storefront';
import { LOCALE_COOKIE, type Locale, localePath } from '@/utils/i18n';
import { wrapThaiHtml } from '@/utils/thai-wrap';

const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const en = root.lang === 'en';
const formatBaht = (n: number) => `฿${n.toLocaleString('en-US')}`;

function readAssetMap(): Record<string, string> {
  const el = document.getElementById('rm-assets');
  if (!el?.textContent) return {};

  try {
    return JSON.parse(el.textContent) as Record<string, string>;
  } catch {
    return {};
  }
}

const ASSETS = readAssetMap();
const imgUrl = (key: string) => ASSETS[key] ?? `/assets/brands/${key}.jpg`;

function setLocaleCookie(locale: Locale) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; SameSite=Lax${secure}`;
}

function switchLocale(target: Locale) {
  setLocaleCookie(target);
  const nextUrl = localePath(target, location.hash);

  if (location.pathname !== `/${target}/`) {
    location.assign(nextUrl);
  }
}

function setTheme(dark: boolean) {
  root.dataset.theme = dark ? 'dark' : 'light';
  const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = dark ? '#09090b' : '#ffffff';

  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(dark));
    themeToggle.setAttribute('aria-label', en ? (dark ? 'Light mode' : 'Dark mode') : (dark ? 'สลับโหมดสว่าง' : 'สลับโหมดมืด'));
  }

  try {
    localStorage.setItem('risemart', JSON.stringify({ theme: root.dataset.theme }));
  } catch {}
}

function initHeader() {
  const themeToggle = document.getElementById('theme-toggle');
  const langToggle = document.getElementById('lang-toggle');
  const langDd = document.getElementById('lang-dd');
  const langDdBtn = document.getElementById('lang-dd-btn');
  const langDdMenu = document.getElementById('lang-dd-menu') as HTMLElement | null;
  const langDdItems = [...document.querySelectorAll<HTMLButtonElement>('[data-set-lang]')];
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer') as HTMLElement | null;

  setTheme(root.dataset.theme === 'dark');

  themeToggle?.addEventListener('click', () => {
    setTheme(root.dataset.theme !== 'dark');
  });

  langToggle?.addEventListener('click', () => {
    switchLocale(en ? 'th' : 'en');
  });

  function setLangDdOpen(open: boolean) {
    if (!langDdBtn || !langDdMenu) return;

    langDdBtn.setAttribute('aria-expanded', String(open));
    langDdMenu.classList.toggle('is-open', open);
    langDdMenu.setAttribute('aria-hidden', String(!open));
    langDdMenu.inert = !open;
  }

  function setDrawerOpen(open: boolean) {
    if (!menuToggle || !mobileDrawer) return;

    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.inert = !open;
  }

  if (langDdBtn && langDdMenu) {
    langDdBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = !langDdMenu.classList.contains('is-open');
      if (next) setDrawerOpen(false);
      setLangDdOpen(next);
    });

    for (const item of langDdItems) {
      item.addEventListener('click', () => {
        const target = item.dataset.setLang === 'en' ? 'en' : 'th';
        setLangDdOpen(false);
        switchLocale(target);
      });
    }
  }

  menuToggle?.addEventListener('click', (e) => {
    e.stopPropagation();
    const next = !mobileDrawer?.classList.contains('is-open');
    if (next) setLangDdOpen(false);
    setDrawerOpen(next);
  });

  for (const link of mobileDrawer?.querySelectorAll('a') ?? []) {
    link.addEventListener('click', () => setDrawerOpen(false));
  }

  document.addEventListener('click', (e) => {
    const node = e.target as Node | null;
    if (!node) return;

    if (langDdMenu?.classList.contains('is-open') && langDd && !langDd.contains(node)) {
      setLangDdOpen(false);
    }

    if (mobileDrawer?.classList.contains('is-open') && !mobileDrawer.contains(node) && !menuToggle?.contains(node)) {
      setDrawerOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;

    if (langDdMenu?.classList.contains('is-open')) {
      setLangDdOpen(false);
      langDdBtn?.focus();
    } else if (mobileDrawer?.classList.contains('is-open')) {
      setDrawerOpen(false);
      menuToggle?.focus();
    }
  });
}

function initHero() {
  const heroSlugInput = document.getElementById('hero-slug-input') as HTMLInputElement | null;
  const heroLiveUrl = document.getElementById('hero-live-url');
  const hbFootUrl = document.getElementById('hb-foot-url');
  const heroLiveName = document.getElementById('hero-live-name');
  const finaleSlugReadout = document.getElementById('finale-slug-readout');
  const finaleTryBtn = document.getElementById('finale-try-btn');
  const hbScroll = document.getElementById('hb-scroll');
  const hbScrollCue = document.getElementById('hb-scroll-cue');
  const hbCartCount = document.getElementById('hb-cart-count');
  const hbCartSum = document.getElementById('hb-cart-sum');
  const hbCartBar = document.getElementById('hb-cart-bar') as HTMLElement | null;
  const hbCartBarCopy = document.getElementById('hb-cart-bar-copy');
  const hbItemCount = document.getElementById('hb-item-count');
  const hbCatBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-hb-cat]')];
  const hbItems = [...document.querySelectorAll<HTMLElement>('[data-hb-item]')];
  const hbNavBtns = [...document.querySelectorAll<HTMLButtonElement>('.hb-shop-nav [data-hb-jump]')];
  const hbJumpBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-hb-jump]')];
  const hbSecs = hbNavBtns.map((btn) => document.getElementById(btn.dataset.hbJump ?? '')).filter((x): x is HTMLElement => Boolean(x));

  let hbCartQty = 1;
  let hbCartTotal = 590;
  let hbHasAdded = false;

  function sanitizeSlug(raw: string) {
    return raw.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24);
  }

  function syncShopSlug() {
    if (!heroSlugInput || !heroLiveUrl || !heroLiveName || !finaleSlugReadout) return;

    const typed = sanitizeSlug(heroSlugInput.value);
    const heroSlug = typed || 'kadkokoa';
    const finaleSlug = typed || 'yourshop';
    heroLiveUrl.textContent = `${heroSlug}.risemart.shop`;
    if (hbFootUrl) hbFootUrl.textContent = `${heroSlug}.risemart.shop`;
    finaleSlugReadout.textContent = `${finaleSlug}.risemart.shop`;

    heroLiveName.textContent = typed
      ? typed.split('-').filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ')
      : 'Kad Kokoa';
  }

  heroSlugInput?.addEventListener('input', syncShopSlug);
  syncShopSlug();

  finaleTryBtn?.addEventListener('click', () => {
    setTimeout(() => {
      heroSlugInput?.focus();
      heroSlugInput?.select();
    }, reducedMotion ? 10 : 480);
  });

  function updateHbCartUI(bump: boolean) {
    if (hbCartCount) hbCartCount.textContent = String(hbCartQty);
    if (hbCartSum) hbCartSum.textContent = formatBaht(hbCartTotal);

    if (bump && hbCartCount) {
      hbCartCount.classList.remove('is-bump');
      void hbCartCount.offsetWidth;
      hbCartCount.classList.add('is-bump');
    }

    if (hbCartBar && hbCartBarCopy) {
      hbCartBar.hidden = !hbHasAdded;
      if (hbHasAdded) {
        hbCartBarCopy.textContent = en
          ? `In cart · ${hbCartQty} items · ${formatBaht(hbCartTotal)}`
          : `ในตะกร้า ${hbCartQty} ชิ้น · ${formatBaht(hbCartTotal)}`;
        hbScrollCue?.classList.add('is-hidden');
      }
    }
  }

  function filterHbCatalog(cat: string) {
    let shown = 0;

    for (const btn of hbCatBtns) {
      const on = btn.dataset.hbCat === cat;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    }

    for (const el of hbItems) {
      const match = cat === 'all' || el.dataset.hbItem === cat;
      el.hidden = !match;
      if (match) shown += 1;
    }

    if (hbItemCount) {
      hbItemCount.textContent = en ? `${shown} items in stock` : `พร้อมส่ง ${shown} รายการ`;
    }
  }

  for (const btn of hbCatBtns) {
    btn.addEventListener('click', () => filterHbCatalog(btn.dataset.hbCat ?? 'all'));
  }

  if (hbScroll) {
    const hbSecOffset = (el: HTMLElement) =>
      el.getBoundingClientRect().top - hbScroll.getBoundingClientRect().top + hbScroll.scrollTop;

    const syncHbNav = () => {
      hbScrollCue?.classList.toggle('is-hidden', hbHasAdded || hbScroll.scrollTop > 36);
      const topBarH = hbScroll.querySelector<HTMLElement>('.hb-shop-top')?.offsetHeight ?? 60;
      const atBottom = hbScroll.scrollTop + hbScroll.clientHeight >= hbScroll.scrollHeight - 28;
      let activeId = hbSecs[0]?.id;

      if (atBottom && hbSecs.length) {
        activeId = hbSecs[hbSecs.length - 1].id;
      } else {
        const probe = hbScroll.scrollTop + topBarH + 44;
        for (const sec of hbSecs) {
          if (hbSecOffset(sec) <= probe) activeId = sec.id;
        }
      }

      for (const btn of hbNavBtns) btn.classList.toggle('is-on', btn.dataset.hbJump === activeId);
    };

    hbScroll.addEventListener('scroll', syncHbNav, { passive: true });

    for (const btn of hbJumpBtns) {
      btn.addEventListener('click', () => {
        const jumpId = btn.dataset.hbJump ?? '';
        const target = document.getElementById(jumpId);
        if (!target) return;

        const topBarH = hbScroll.querySelector<HTMLElement>('.hb-shop-top')?.offsetHeight ?? 60;
        const top = jumpId === 'hb-sec-hero' ? 0 : Math.max(0, hbSecOffset(target) - topBarH - 12);
        for (const navBtn of hbNavBtns) navBtn.classList.toggle('is-on', navBtn.dataset.hbJump === jumpId);
        hbScroll.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
      });
    }

    const timers = new WeakMap<Element, number>();

    hbScroll.addEventListener('click', (e) => {
      const btn = (e.target as Element | null)?.closest<HTMLButtonElement>('[data-hb-add]');
      if (!btn || !hbCartCount) return;

      hbCartQty += 1;
      hbCartTotal += Number(btn.dataset.hbPrice) || 380;
      hbHasAdded = true;
      updateHbCartUI(true);

      if (btn.classList.contains('hb-mini-add')) {
        const orig = en ? '+ Add' : '+ ใส่ตะกร้า';
        btn.classList.add('is-added');
        btn.textContent = en ? 'Added ✓' : 'เพิ่มแล้ว ✓';
        const prev = timers.get(btn);
        if (prev) clearTimeout(prev);
        timers.set(
          btn,
          window.setTimeout(() => {
            btn.classList.remove('is-added');
            btn.textContent = orig;
          }, 900),
        );
      }
    });
  }
}

function initScrollAndJourney() {
  const navPill = document.getElementById('nav-pill');
  const darkSections = [...document.querySelectorAll<HTMLElement>('[data-header-dark]')];
  const heroStage = document.getElementById('hero-stage');
  const jTrack = document.getElementById('journey-track');
  const jPin = document.getElementById('journey-pin');
  const jItems = [...document.querySelectorAll<HTMLElement>('.j-item')];
  const jRails = [...document.querySelectorAll<HTMLElement>('.j-rail-seg')];
  const jPanels = [0, 1, 2, 3].map((i) => document.getElementById(`jpanel-${i}`) as HTMLElement | null);
  const jStepBadge = document.getElementById('journey-step-badge');
  const jScrollHint = document.getElementById('journey-scroll-hint');
  const jStage = document.getElementById('journey-stage');
  const matrixCanvas = document.getElementById('matrix-canvas') as HTMLCanvasElement | null;

  let smoothY = scrollY;
  let rafId: number | null = null;
  let jStep = 0;
  let jScrollProgress = 0;

  function isJourneyPinned() {
    if (!jTrack || !jPin || reducedMotion) return false;
    return getComputedStyle(jPin).position === 'sticky' && jTrack.offsetHeight > innerHeight + 40;
  }

  function updateJourneyHud() {
    if (jStepBadge) jStepBadge.textContent = `0${jStep + 1} / 04`;
    if (!jScrollHint) return;

    if (!isJourneyPinned()) {
      jScrollHint.textContent = en ? 'Select a step' : 'เลือกดูแต่ละขั้น';
    } else if (jStep >= 3) {
      jScrollHint.textContent = en ? 'Scroll to 8 shop themes' : 'เลื่อนต่อเพื่อดู 8 ธีมร้าน';
    } else {
      jScrollHint.textContent = en ? 'Scroll for next step' : 'เลื่อนลงเพื่อดูขั้นถัดไป';
    }
  }

  function setJourneyStep(idx: number) {
    jStep = idx;

    jItems.forEach((item, i) => {
      const on = i === idx;
      item.classList.toggle('is-active', on);
      item.classList.toggle('is-done', i < idx);
      item.querySelector('.j-trigger')?.setAttribute('aria-selected', String(on));

      if (!isJourneyPinned()) {
        const fill = item.querySelector<HTMLElement>('.j-bar-fill');
        if (fill) fill.style.transform = `scaleX(${on ? 1 : 0})`;
      }
    });

    jPanels.forEach((panel, i) => {
      if (!panel) return;
      const on = i === idx;
      panel.classList.toggle('is-active', on);
      panel.setAttribute('aria-hidden', String(!on));
      panel.inert = !on;
    });

    updateJourneyHud();
  }

  function syncJourneyScroll() {
    if (!isJourneyPinned() || !jTrack) return;

    const rect = jTrack.getBoundingClientRect();
    const travel = jTrack.offsetHeight - innerHeight;
    if (travel <= 1) return;

    const progress = Math.min(1, Math.max(0, -rect.top / travel));
    jScrollProgress = progress;

    const raw = progress * 4;
    const step = Math.min(3, Math.floor(raw));
    const localPct = step === 3 && progress >= 0.992 ? 1 : Math.min(1, Math.max(0, raw - step));

    if (step !== jStep) setJourneyStep(step);

    jItems.forEach((item, i) => {
      const fill = item.querySelector<HTMLElement>('.j-bar-fill');
      if (fill) fill.style.transform = `scaleX(${(i < step ? 1 : i === step ? localPct : 0).toFixed(4)})`;
    });

    jRails.forEach((seg, i) => {
      const bar = seg.querySelector<HTMLElement>('i');
      if (bar) bar.style.transform = `scaleX(${(i < step ? 1 : i === step ? localPct : 0).toFixed(4)})`;
    });
  }

  function tickScroll() {
    const targetY = scrollY;
    smoothY += (targetY - smoothY) * (reducedMotion ? 1 : 0.18);
    if (Math.abs(targetY - smoothY) < 0.4) smoothY = targetY;

    let overDark = false;
    for (const sec of darkSections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= 44 && r.bottom >= 44) {
        overDark = true;
        break;
      }
    }
    navPill?.classList.toggle('is-dark', overDark);

    if (!reducedMotion && innerWidth > 820 && heroStage) {
      const p = Math.min(1, Math.max(0, smoothY / 540));
      const ease = 1 - Math.pow(1 - p, 2.4);
      const scale = 0.86 + ease * 0.14;
      const ty = (1 - ease) * 18;
      const rx = (1 - ease) * 3.6;
      heroStage.style.transform = `perspective(1600px) rotateX(${rx.toFixed(2)}deg) translate3d(0, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    } else if (heroStage) {
      heroStage.style.transform = '';
    }

    syncJourneyScroll();

    if (Math.abs(targetY - smoothY) > 0.4) rafId = requestAnimationFrame(tickScroll);
    else rafId = null;
  }

  jItems.forEach((item, i) => {
    item.querySelector('.j-trigger')?.addEventListener('click', () => {
      if (!isJourneyPinned() || !jTrack) {
        setJourneyStep(i);
        return;
      }

      const travel = jTrack.offsetHeight - innerHeight;
      const trackTop = jTrack.getBoundingClientRect().top + scrollY;
      window.scrollTo({ top: Math.round(trackTop + ((i + 0.14) / 4) * travel), behavior: 'smooth' });
    });
  });

  addEventListener(
    'scroll',
    () => {
      syncJourneyScroll();
      if (!rafId) rafId = requestAnimationFrame(tickScroll);
    },
    { passive: true },
  );

  addEventListener(
    'resize',
    () => {
      syncJourneyScroll();
      updateJourneyHud();
    },
    { passive: true },
  );

  const j0Total = document.getElementById('j0-total');
  const optChips = [...document.querySelectorAll<HTMLButtonElement>('[data-opt-price]')];
  for (const chip of optChips) {
    chip.addEventListener('click', () => {
      for (const c of optChips) c.classList.toggle('is-on', c === chip);
      if (j0Total) j0Total.textContent = formatBaht(Number(chip.dataset.optPrice));
    });
  }

  const j1Timer = document.getElementById('j1-timer');
  const j1Bar = document.getElementById('j1-bar');
  let holdSeconds = 14 * 60 + 58;
  if (!reducedMotion) {
    setInterval(() => {
      holdSeconds = holdSeconds > 840 ? holdSeconds - 1 : 14 * 60 + 58;
      const m = String(Math.floor(holdSeconds / 60)).padStart(2, '0');
      const s = String(holdSeconds % 60).padStart(2, '0');
      if (j1Timer) j1Timer.textContent = `${m}:${s}`;
      if (j1Bar) j1Bar.style.width = `${Math.round((holdSeconds / 900) * 100)}%`;
    }, 1000);
  }

  const simBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-sim]')];
  const simList = document.getElementById('sim-list');
  const simVerdict = document.getElementById('sim-verdict');
  const slipScanMark = document.getElementById('slip-scan-mark');

  function renderSlipSim(mode: string) {
    const valid = mode === 'valid';
    for (const b of simBtns) b.setAttribute('aria-pressed', String(b.dataset.sim === mode));
    slipScanMark?.classList.toggle('is-warn', !valid);

    if (simList) {
      simList.innerHTML = `
        <div class="sim-layer">
          <div class="sim-layer-head">
            <span class="sim-layer-title">${en ? 'Layer 1 · Bank slip QR verification' : 'ชั้นที่ 1 · ตรวจอัตโนมัติจาก QR สลิปธนาคาร'}</span>
            <span class="sim-badge ${valid ? 'sim-badge--ok' : 'sim-badge--fail'}">${valid ? (en ? 'Passed' : 'ผ่านอัตโนมัติ') : en ? 'Mismatch' : 'ยอดไม่ตรง'}</span>
          </div>
          <div class="sim-pills">
            <span class="sim-mini-chip is-ok">${en ? 'Bank QR decoded' : 'อ่าน QR ธปท. ได้'}</span>
            <span class="sim-mini-chip ${valid ? 'is-ok' : 'is-fail'}">${valid ? (en ? 'Exact ฿590.18' : 'ตรง ฿590.18') : en ? 'Paid ฿590.00' : 'โอน ฿590.00'}</span>
            <span class="sim-mini-chip ${valid ? 'is-ok' : ''}">${valid ? (en ? 'Shop account · Unique' : 'บัญชีร้านตรง · ไม่ซ้ำ') : en ? 'Duplicate check flagged' : 'กันสลิปซ้ำแจ้งเตือน'}</span>
          </div>
        </div>
        <div class="sim-layer">
          <div class="sim-layer-head">
            <span class="sim-layer-title">${en ? 'Layer 2 · Manual shop review fallback' : 'ชั้นที่ 2 · ส่งร้านกดยืนยันเองเมื่อไม่แน่ใจ'}</span>
            <span class="sim-badge ${valid ? 'sim-badge--neutral' : 'sim-badge--warn'}">${valid ? (en ? 'Standby' : 'ไม่ต้องตรวจซ้ำ') : en ? 'In Back Office' : 'รอร้านกดยืนยัน'}</span>
          </div>
          <p class="sim-layer-sub">${
            valid
              ? en
                ? 'Only triggered when a slip is blurry, duplicate, or off by satang.'
                : 'ทำงานเฉพาะเมื่อสลิปไม่ชัด ยอดขาด หรือโอนซ้ำ เพื่อไม่ปฏิเสธลูกค้าผิดพลาด'
              : en
                ? 'Held cleanly in Back Office so the merchant approves in 1 click after checking bank.'
                : 'พักสถานะไว้ในหลังร้านให้เจ้าของร้านเช็กยอดเข้าจริงแล้วกดยืนยันได้ใน 1 คลิก'
          }</p>
        </div>
      `;
    }

    if (simVerdict) {
      simVerdict.className = `sim-verdict ${valid ? 'is-ok' : 'is-warn'}`;
      const text = valid
        ? en
          ? 'Verified automatically. Money lands directly in your bank and order moves to To ship.'
          : 'ตรวจผ่านอัตโนมัติ เงินเข้าบัญชีร้านตรง พร้อมเปลี่ยนสถานะเป็นต้องจัดส่ง'
        : en
          ? 'Never auto-rejects uncertain slips. Routed to Back Office for 1-click confirmation.'
          : 'ไม่ปฏิเสธลูกค้าอัตโนมัติ ส่งเข้าหลังร้านให้ร้านกดยืนยันได้ใน 1 คลิก';
      simVerdict.innerHTML = en ? text : wrapThaiHtml(text);
    }
  }

  for (const b of simBtns) b.addEventListener('click', () => renderSlipSim(b.dataset.sim ?? 'valid'));
  renderSlipSim('valid');

  const copyTrackBtn = document.getElementById('copy-track-btn');
  copyTrackBtn?.addEventListener('click', async () => {
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText('https://kadkokoa.risemart.shop/track/TH019284710K');
    } catch {}
    const orig = en ? 'Copy tracking link' : 'คัดลอกลิงก์ติดตาม';
    copyTrackBtn.textContent = en ? 'Copied!' : 'คัดลอกแล้ว';
    setTimeout(() => {
      copyTrackBtn.textContent = orig;
    }, 1600);
  });

  let stageVisible = false;
  if ('IntersectionObserver' in window && jStage) {
    new IntersectionObserver(
      (entries) => {
        stageVisible = entries[0].isIntersecting;
      },
      { threshold: 0.1 },
    ).observe(jStage);
  }

  const ctx = matrixCanvas?.getContext('2d') ?? null;
  function drawMatrix(now: number) {
    if (ctx && matrixCanvas && stageVisible) {
      const w = matrixCanvas.clientWidth;
      const h = matrixCanvas.clientHeight;
      if (matrixCanvas.width !== w || matrixCanvas.height !== h) {
        matrixCanvas.width = w;
        matrixCanvas.height = h;
      }

      ctx.clearRect(0, 0, w, h);
      const gap = 22;
      const t = reducedMotion ? 0 : now * 0.0009;
      const scrollWave = jScrollProgress * 5.2;

      for (let y = 14; y < h; y += gap) {
        for (let x = 14; x < w; x += gap) {
          const wave = Math.sin(x * 0.018 + t + scrollWave) * Math.cos(y * 0.018 - t * 0.7 + scrollWave * 0.65);
          const alpha = 0.08 + Math.max(0, wave) * 0.24;
          const dotRgb = root.dataset.theme === 'dark' ? '228, 228, 236' : '142, 185, 255';
          ctx.fillStyle = `rgba(${dotRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, wave > 0.55 ? 2.1 : 1.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    requestAnimationFrame(drawMatrix);
  }

  if (!reducedMotion) requestAnimationFrame(drawMatrix);
  setJourneyStep(0);
  tickScroll();
}

function buildThemeMarkup(moodKey: MoodKey, t: ThemeConfig, count: number): string {
  const shop = en ? t.shopEn : t.shopTh;
  const sub = en ? t.subEn : t.subTh;
  const eyebrow = en ? t.eyebrowEn : t.eyebrowTh;
  const headline = en ? t.headlineEn : wrapThaiHtml(t.headlineTh);
  const bio = en ? t.bioEn : wrapThaiHtml(t.bioTh);
  const cta = en ? t.ctaEn : t.ctaTh;
  const prov = en ? t.provEn : t.provTh;
  const cartWord = en ? 'Cart' : 'ตะกร้า';
  const addLabel = en ? 'Add' : 'ใส่ตะกร้า';
  const itemsLabel = en ? '3 items' : 'สินค้า 3 รายการ';
  const lazy = 'loading="lazy" decoding="async"';

  if (moodKey === 'luxe') {
    return `
      <div class="th-luxe">
        <div class="lx-hairline" aria-hidden="true"></div>
        <header class="lx-top">
          <span class="lx-origin">${en ? 'THAI CACAO · BKK' : 'โกโก้ไทย · กรุงเทพฯ'}</span>
          <strong class="lx-brand">${shop}</strong>
          <button type="button" class="lx-cart" data-cart-btn><span>${cartWord}</span><span class="num" id="af-cart-count">(${count})</span></button>
        </header>
        <section class="lx-hero">
          <img class="lx-hero-bg" src="${imgUrl(t.cover)}" alt="${shop}" width="960" height="460" ${lazy}>
          <div class="lx-hero-veil" aria-hidden="true"></div>
          <div class="lx-hero-inner">
            <p class="lx-eyebrow num">${eyebrow}</p>
            <h3 class="lx-h3">${headline}</h3>
            <span class="lx-rule" aria-hidden="true"></span>
            <p class="lx-bio">${bio}</p>
            <button type="button" class="lx-cta" data-scroll-prods>${cta}</button>
          </div>
        </section>
        <section class="lx-list" data-prods>
          <div class="lx-list-head">
            <span class="lx-sec-title">${en ? 'Signature Selection' : 'คอลเลกชันแนะนำ'}</span>
            <span class="lx-sec-count num">${itemsLabel}</span>
          </div>
          <div class="lx-grid">
            ${t.products
              .map(
                (p, idx) => `
              <article class="lx-card">
                <div class="lx-frame">
                  <img src="${imgUrl(p.img)}" alt="${en ? p.en : p.th}" width="320" height="320" ${lazy}>
                  <span class="lx-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
                  <span class="lx-sheen" aria-hidden="true"></span>
                </div>
                <div class="lx-card-body">
                  <span class="lx-no num">N° 0${idx + 1}</span>
                  <h4 class="lx-title">${en ? p.en : p.th}</h4>
                  <span class="lx-mini-rule" aria-hidden="true"></span>
                  <div class="lx-foot">
                    <span class="lx-price num">${formatBaht(p.price)}</span>
                    <button type="button" class="af-add lx-add" data-add="${idx}">+ ${addLabel}</button>
                  </div>
                </div>
              </article>`,
              )
              .join('')}
          </div>
        </section>
      </div>`;
  }

  if (moodKey === 'boutique') {
    const [p0, p1, p2] = t.products;
    return `
      <div class="th-boutique">
        <header class="bt-top">
          <strong class="bt-brand">${shop}</strong>
          <span class="bt-sub">${sub}</span>
          <button type="button" class="bt-cart" data-cart-btn><span>${cartWord}</span><span class="num" id="af-cart-count">(${count})</span></button>
        </header>
        <section class="bt-hero">
          <div class="bt-hero-copy">
            <div class="bt-index"><span class="num">${eyebrow}</span><span class="bt-index-line" aria-hidden="true"></span></div>
            <h3 class="bt-h3">${headline}</h3>
            <p class="bt-bio">${bio}</p>
            <div class="bt-hero-meta">
              <span>${itemsLabel} · ${prov}</span>
              <button type="button" class="bt-more" data-scroll-prods>${cta} <span aria-hidden="true">→</span></button>
            </div>
          </div>
          <div class="bt-hero-media">
            <img src="${imgUrl(t.cover)}" alt="${shop}" width="640" height="440" ${lazy}>
            <span class="bt-caption num">INFINITUDE · BANGKOK</span>
          </div>
        </section>
        <section class="bt-editorial" data-prods>
          <div class="bt-sec-head"><span class="bt-sec-title">${en ? 'Featured Pieces' : 'ชิ้นงานคัดสรร'}</span><span class="num bt-sec-num">01 / 03</span></div>
          <div class="bt-asym">
            <article class="bt-tall">
              <img src="${imgUrl(p0.img)}" alt="${en ? p0.en : p0.th}" width="480" height="620" ${lazy}>
              <div class="bt-tall-veil" aria-hidden="true"></div>
              <div class="bt-tall-over">
                <span class="bt-no num">01</span>
                <h4 class="bt-tall-title">${en ? p0.en : p0.th}</h4>
                <p class="bt-tall-note">${en ? p0.noteEn : p0.noteTh}</p>
                <div class="bt-tall-foot"><span class="num bt-tall-price">${formatBaht(p0.price)}</span><button type="button" class="af-add bt-tall-add" data-add="0">${addLabel} →</button></div>
              </div>
            </article>
            <div class="bt-stack">
              ${[p1, p2]
                .map(
                  (p, i) => `
                <article class="bt-row-card">
                  <div class="bt-row-photo"><img src="${imgUrl(p.img)}" alt="${en ? p.en : p.th}" width="220" height="260" ${lazy}></div>
                  <div class="bt-row-info">
                    <span class="bt-no num">0${i + 2}</span>
                    <h4 class="bt-row-title">${en ? p.en : p.th}</h4>
                    <p class="bt-row-note">${en ? p.noteEn : p.noteTh}</p>
                    <div class="bt-row-foot"><span class="num bt-row-price">${formatBaht(p.price)}</span><button type="button" class="af-add bt-add" data-add="${i + 1}">+ ${addLabel}</button></div>
                  </div>
                </article>`,
                )
                .join('')}
            </div>
          </div>
        </section>
      </div>`;
  }

  if (moodKey === 'minimal') {
    return `
      <div class="th-minimal">
        <header class="mn-top">
          <strong class="mn-brand">${shop}</strong>
          <button type="button" class="mn-cart" data-cart-btn>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
            <span class="num" id="af-cart-count">${count}</span>
          </button>
        </header>
        <section class="mn-hero">
          <div class="mn-hero-mat"><img src="${imgUrl(t.cover)}" alt="${shop}" width="520" height="400" ${lazy}></div>
          <div class="mn-hero-copy">
            <p class="mn-meta">${eyebrow}</p>
            <h3 class="mn-h3">${headline}</h3>
            <p class="mn-bio">${bio}</p>
            <button type="button" class="mn-more" data-scroll-prods><span>${cta}</span><span class="mn-more-arrow" aria-hidden="true">→</span></button>
          </div>
        </section>
        <section class="mn-list" data-prods>
          <div class="mn-list-head"><span>${en ? 'All Objects' : 'สินค้าทั้งหมด'}</span><span class="num">${itemsLabel}</span></div>
          <div class="mn-grid">
            ${t.products
              .map(
                (p, idx) => `
              <article class="mn-card">
                <div class="mn-tile"><img src="${imgUrl(p.img)}" alt="${en ? p.en : p.th}" width="320" height="320" ${lazy}><span class="mn-tile-arrow" aria-hidden="true">→</span></div>
                <div class="mn-card-top"><h4 class="mn-title">${en ? p.en : p.th}</h4><span class="mn-price num">${formatBaht(p.price)}</span></div>
                <div class="mn-card-foot"><span class="mn-note">${en ? p.noteEn : p.noteTh}</span><button type="button" class="af-add mn-add" data-add="${idx}">+ ${addLabel}</button></div>
              </article>`,
              )
              .join('')}
          </div>
        </section>
      </div>`;
  }

  if (moodKey === 'soft') {
    return `
      <div class="th-soft">
        <header class="sf-top">
          <div class="sf-brand-wrap"><span class="sf-dot" aria-hidden="true"></span><strong class="sf-brand">${shop}</strong></div>
          <button type="button" class="sf-cart" data-cart-btn><span>${cartWord}</span><span class="sf-cart-num num" id="af-cart-count">${count}</span></button>
        </header>
        <section class="sf-hero">
          <div class="sf-stage">
            <img class="sf-stage-img" src="${imgUrl(t.cover)}" alt="${shop}" width="460" height="460" ${lazy}>
            <div class="sf-glass">
              <span class="sf-eyebrow">${eyebrow}</span>
              <h3 class="sf-h3">${headline}</h3>
              <p class="sf-bio">${bio}</p>
              <button type="button" class="sf-cta" data-scroll-prods><span>${cta}</span><span class="sf-cta-circle" aria-hidden="true">→</span></button>
            </div>
          </div>
        </section>
        <section class="sf-list" data-prods>
          <div class="sf-grid">
            ${t.products
              .map(
                (p, idx) => `
              <article class="sf-item">
                <div class="sf-halo" aria-hidden="true"></div>
                <div class="sf-card">
                  <div class="sf-thumb"><img src="${imgUrl(p.img)}" alt="${en ? p.en : p.th}" width="320" height="320" ${lazy}></div>
                  <h4 class="sf-title">${en ? p.en : p.th}</h4>
                  <p class="sf-note">${en ? p.noteEn : p.noteTh}</p>
                  <div class="sf-foot"><span class="sf-pill num">${formatBaht(p.price)}</span><button type="button" class="af-add sf-add" data-add="${idx}">${addLabel}</button></div>
                </div>
              </article>`,
              )
              .join('')}
          </div>
        </section>
      </div>`;
  }

  if (moodKey === 'nature') {
    return `
      <div class="th-nature">
        <header class="nt-top">
          <div class="nt-brand-wrap"><span class="nt-leaf" aria-hidden="true"></span><strong class="nt-brand">${shop}</strong></div>
          <button type="button" class="nt-cart" data-cart-btn><span>${cartWord}</span><span class="nt-cart-num num" id="af-cart-count">${count}</span></button>
        </header>
        <section class="nt-hero">
          <div class="nt-arch-wrap"><span class="nt-arch-stitch" aria-hidden="true"></span><div class="nt-arch"><img src="${imgUrl(t.cover)}" alt="${shop}" width="420" height="420" ${lazy}></div></div>
          <div class="nt-hero-copy">
            <span class="nt-eyebrow">${eyebrow}</span>
            <h3 class="nt-h3">${headline}</h3>
            <p class="nt-bio">${bio}</p>
            <button type="button" class="nt-cta" data-scroll-prods>${cta} →</button>
          </div>
        </section>
        <section class="nt-list" data-prods>
          <div class="nt-grid">
            ${t.products
              .map(
                (p, idx) => `
              <article class="nt-card">
                <div class="nt-card-arch-wrap">
                  <span class="nt-trace" aria-hidden="true"></span>
                  <div class="nt-card-arch"><img src="${imgUrl(p.img)}" alt="${en ? p.en : p.th}" width="320" height="320" ${lazy}></div>
                  <span class="nt-go" aria-hidden="true">→</span>
                </div>
                <h4 class="nt-title">${en ? p.en : p.th}</h4>
                <p class="nt-note">${en ? p.noteEn : p.noteTh}</p>
                <div class="nt-foot"><span class="nt-pebble num">${formatBaht(p.price)}</span><button type="button" class="af-add nt-add" data-add="${idx}">${addLabel}</button></div>
              </article>`,
              )
              .join('')}
          </div>
        </section>
      </div>`;
  }

  if (moodKey === 'craft') {
    return `
      <div class="th-craft">
        <header class="cr-top">
          <span class="cr-prov">${prov}</span>
          <strong class="cr-brand">${shop}</strong>
          <button type="button" class="cr-cart" data-cart-btn><span>${cartWord}</span><span class="cr-cart-num num" id="af-cart-count">${count}</span></button>
        </header>
        <section class="cr-hero">
          <div class="cr-polaroid-stage">
            <div class="cr-polaroid-back" aria-hidden="true"></div>
            <figure class="cr-polaroid">
              <span class="cr-tape" aria-hidden="true"></span>
              <img src="${imgUrl(t.cover)}" alt="${shop}" width="340" height="340" ${lazy}>
              <figcaption>${en ? t.polaroidEn : t.polaroidTh}</figcaption>
            </figure>
          </div>
          <div class="cr-hero-copy">
            <span class="cr-stamp">${eyebrow}</span>
            <h3 class="cr-h3">${headline}</h3>
            <svg class="cr-scribble" viewBox="0 0 220 14" fill="none" aria-hidden="true"><path d="M2 10C48 2 92 14 142 6C174 1 198 8 218 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" pathLength="1"/></svg>
            <p class="cr-bio">${bio}</p>
            <button type="button" class="cr-cta" data-scroll-prods>${cta}</button>
          </div>
        </section>
        <section class="cr-list" data-prods>
          <div class="cr-grid">
            ${t.products
              .map(
                (p, idx) => `
              <article class="cr-card">
                <div class="cr-photo-wrap">
                  <span class="cr-tape-corner" aria-hidden="true"></span>
                  <div class="cr-photo"><img src="${imgUrl(p.img)}" alt="${en ? p.en : p.th}" width="320" height="320" ${lazy}></div>
                  <span class="cr-tag" aria-hidden="true"><span class="cr-pin"></span><span class="cr-string"></span><span class="cr-label num">${formatBaht(p.price)}</span></span>
                </div>
                <h4 class="cr-title">${en ? p.en : p.th}</h4>
                <p class="cr-note">${en ? p.noteEn : p.noteTh}</p>
                <button type="button" class="af-add cr-add" data-add="${idx}">+ ${addLabel} · ${formatBaht(p.price)}</button>
              </article>`,
              )
              .join('')}
          </div>
        </section>
      </div>`;
  }

  if (moodKey === 'pop') {
    const stripTxt = `${shop} ✦ ${itemsLabel} ✦ ${en ? 'EVERYDAY THAI FASHION' : 'แฟชั่นแบรนด์ไทย'} ✦ `;
    return `
      <div class="th-pop">
        <header class="pp-top">
          <strong class="pp-brand">${shop}</strong>
          <button type="button" class="pp-cart" data-cart-btn><span>${cartWord}</span><span class="pp-cart-num num" id="af-cart-count">${count}</span></button>
        </header>
        <section class="pp-hero-wrap">
          <div class="pp-hero-card">
            <span class="pp-sticker num">${eyebrow}</span>
            <div class="pp-hero-copy">
              <h3 class="pp-h3"><span class="pp-mark">${headline}</span></h3>
              <p class="pp-bio">${bio}</p>
              <button type="button" class="pp-cta" data-scroll-prods>${cta} ↗</button>
            </div>
            <div class="pp-hero-photo"><img src="${imgUrl(t.cover)}" alt="${shop}" width="360" height="420" style="object-position:${t.coverPos ?? '50% 20%'}" ${lazy}></div>
          </div>
        </section>
        <div class="pp-ribbon" aria-hidden="true"><div class="pp-ribbon-track">${stripTxt.repeat(4)}</div></div>
        <section class="pp-list" data-prods>
          <div class="pp-grid">
            ${t.products
              .map(
                (p, idx) => `
              <article class="pp-card">
                <div class="pp-photo"><img src="${imgUrl(p.img)}" alt="${en ? p.en : p.th}" width="320" height="360"${p.pos ? ` style="object-position:${p.pos}"` : ''} ${lazy}></div>
                <div class="pp-body">
                  <h4 class="pp-title">${en ? p.en : p.th}</h4>
                  <div class="pp-foot"><span class="pp-price num">${formatBaht(p.price)}</span><button type="button" class="af-add pp-add" data-add="${idx}">+ ${addLabel}</button></div>
                </div>
              </article>`,
              )
              .join('')}
          </div>
        </section>
      </div>`;
  }

  const tickerTxt = `${shop} ✦ 03 ITEMS ✦ ${en ? 'CHIANG MAI URBAN GEAR' : 'สตรีทแวร์เชียงใหม่'} ✦ PROMPTPAY DIRECT ✦ `;
  return `
    <div class="th-street">
      <header class="st-top">
        <div class="st-brand-wrap"><strong class="st-brand">${shop}</strong><span class="st-coords num">CNX // 18.78°N</span></div>
        <button type="button" class="st-cart" data-cart-btn><span>${cartWord}</span><span class="st-cart-num num" id="af-cart-count">[${count}]</span></button>
      </header>
      <section class="st-hero">
        <div class="st-hero-copy">
          <span class="st-eyebrow num">${eyebrow}</span>
          <h3 class="st-h3">${headline}</h3>
          <p class="st-bio">${bio}</p>
          <button type="button" class="st-cta" data-scroll-prods>${cta} ↗</button>
        </div>
        <div class="st-hero-media"><img src="${imgUrl(t.cover)}" alt="${shop}" width="420" height="420" ${lazy}><span class="st-tag num">ISSUE 01 // READY</span></div>
      </section>
      <div class="st-ticker" aria-hidden="true"><div class="st-ticker-track num">${tickerTxt.repeat(4)}</div></div>
      <section class="st-index" data-prods>
        <div class="st-index-head num"><span>${en ? 'INDEX // 03 DROPS' : 'รายการดรอป // 03 รายการ'}</span><span>${en ? 'HOVER TO INSPECT' : 'แตะหรือชี้เพื่อเลือก'}</span></div>
        <div class="st-rows">
          ${t.products
            .map(
              (p, idx) => `
            <article class="st-row">
              <div class="st-row-inner">
                <span class="st-no num">0${idx + 1}</span>
                <div class="st-thumb"><img src="${imgUrl(p.img)}" alt="${en ? p.en : p.th}" width="120" height="120" ${lazy}></div>
                <div class="st-info"><h4 class="st-title">${en ? p.en : p.th}</h4><span class="st-note num">${en ? p.noteEn : p.noteTh}</span></div>
                <div class="st-right"><span class="st-price num">${formatBaht(p.price)}</span><button type="button" class="af-add st-add" data-add="${idx}">${addLabel} <span class="st-arrow" aria-hidden="true">→</span></button></div>
              </div>
            </article>`,
            )
            .join('')}
        </div>
      </section>
    </div>`;
}

function initAtelier() {
  const swatchBtns = [...document.querySelectorAll<HTMLButtonElement>('.swatch-btn')];
  const vpBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-vp]')];
  const atelierFrame = document.getElementById('atelier-frame');
  const afSurface = document.getElementById('af-surface');
  const afScroll = document.getElementById('af-scroll');
  const afCanvas = document.getElementById('af-canvas');
  const afUrl = document.getElementById('af-url');
  const afMoodTag = document.getElementById('af-mood-tag');
  const afRatio = document.getElementById('af-ratio');
  const afToast = document.getElementById('af-toast');
  const acColors = document.getElementById('ac-colors');
  const acFonts = document.getElementById('ac-fonts');

  if (!atelierFrame || !afCanvas || !afUrl || !afMoodTag || !afToast || !acColors || !acFonts) return;

  let activeMood: MoodKey = 'luxe';
  let activeVp = innerWidth <= 820 ? 'mobile' : 'desktop';
  let userPickedVp = false;
  let afToastTimer: number | null = null;

  const cartByMood: Record<MoodKey, number> = { luxe: 0, boutique: 0, minimal: 0, soft: 0, nature: 0, craft: 0, pop: 0, street: 0 };
  const colorIdxByMood: Record<MoodKey, number> = { luxe: 0, boutique: 0, minimal: 0, soft: 0, nature: 0, craft: 0, pop: 0, street: 0 };
  const fontIdxByMood: Record<MoodKey, number> = { luxe: 0, boutique: 0, minimal: 0, soft: 0, nature: 0, craft: 0, pop: 0, street: 0 };

  function syncDesktopScale() {
    if (!afSurface || !afScroll) return;

    if (activeVp === 'mobile' || innerWidth > 820) {
      afScroll.classList.remove('is-scaled');
      afScroll.style.removeProperty('--desk-scale');
      return;
    }

    const avail = afSurface.clientWidth;
    if (avail > 0 && avail < 1020) {
      afScroll.classList.add('is-scaled');
      afScroll.style.setProperty('--desk-scale', (avail / 1080).toFixed(4));
    } else {
      afScroll.classList.remove('is-scaled');
      afScroll.style.removeProperty('--desk-scale');
    }
  }

  if ('ResizeObserver' in window && afSurface) {
    new ResizeObserver(syncDesktopScale).observe(afSurface);
  }

  function applyViewportMode(vp: string) {
    activeVp = vp;
    for (const o of vpBtns) o.setAttribute('aria-pressed', String(o.dataset.vp === vp));
    atelierFrame!.classList.toggle('is-mobile', vp === 'mobile');
    if (afRatio) afRatio.textContent = vp === 'mobile' ? '9:19.5' : '16:10';
    if (afScroll) afScroll.scrollTop = 0;
    requestAnimationFrame(syncDesktopScale);
  }

  function showScopedToast(msg: string) {
    afToast!.textContent = msg;
    afToast!.classList.add('is-open');
    if (afToastTimer) clearTimeout(afToastTimer);
    afToastTimer = window.setTimeout(() => afToast!.classList.remove('is-open'), 2200);
  }

  function applyBrandOverrides(moodKey: MoodKey) {
    const t = THEMES[moodKey];
    const sw = t.swatches[colorIdxByMood[moodKey]] ?? t.swatches[0];
    const fn = t.fonts[fontIdxByMood[moodKey]] ?? t.fonts[0];
    atelierFrame!.style.setProperty('--t-primary', sw.hex);
    atelierFrame!.style.setProperty('--t-on-primary', sw.on);
    atelierFrame!.style.setProperty('--t-heading', fn.css);
    atelierFrame!.style.setProperty('--t-weight', String(fn.weight));
  }

  function renderCustomizerControls(moodKey: MoodKey) {
    const t = THEMES[moodKey];
    const curColor = colorIdxByMood[moodKey];
    const curFont = fontIdxByMood[moodKey];

    acColors!.innerHTML = t.swatches
      .map(
        (sw, idx) => `
      <button type="button" class="ac-color-btn${idx === curColor ? ' is-on' : ''}" role="radio"
        aria-checked="${idx === curColor}" data-color-idx="${idx}"
        aria-label="${en ? sw.en : sw.th}" title="${en ? sw.en : sw.th}">
        <span style="background:${sw.hex}"></span>
      </button>`,
      )
      .join('');

    acFonts!.innerHTML = t.fonts
      .map(
        (fn, idx) => `
      <button type="button" class="ac-font-btn${idx === curFont ? ' is-on' : ''}" role="radio"
        aria-checked="${idx === curFont}" data-font-idx="${idx}" style="font-family:${fn.css}">
        ${en ? fn.en : fn.th}
      </button>`,
      )
      .join('');
  }

  function updateThemeCartCount(moodKey: MoodKey) {
    const el = document.getElementById('af-cart-count');
    if (!el) return;

    const count = cartByMood[moodKey];
    if (moodKey === 'luxe' || moodKey === 'boutique') el.textContent = `(${count})`;
    else if (moodKey === 'street') el.textContent = `[${count}]`;
    else el.textContent = String(count);

    el.classList.remove('is-bump');
    void el.offsetWidth;
    el.classList.add('is-bump');
  }

  function renderAtelier(moodKey: MoodKey, animate = true) {
    const t = THEMES[moodKey];
    activeMood = moodKey;

    for (const b of swatchBtns) {
      const on = b.dataset.mood === moodKey;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    }

    const paint = () => {
      atelierFrame!.dataset.mood = moodKey;
      applyBrandOverrides(moodKey);
      renderCustomizerControls(moodKey);
      afUrl!.textContent = `${t.slug}.risemart.shop`;
      afMoodTag!.textContent = en ? t.tagEn : t.tagTh;
      afToast!.classList.remove('is-open');

      afCanvas!.innerHTML = `${buildThemeMarkup(moodKey, t, cartByMood[moodKey])}
        <footer class="af-shop-footer">
          <span>${en ? t.shopEn : t.shopTh} · ${en ? t.provEn : t.provTh}</span>
          <span>${en ? 'Direct PromptPay · Powered by Risemart' : 'พร้อมเพย์ตรงเข้าบัญชีร้าน · Powered by Risemart'}</span>
        </footer>`;

      if (afScroll) afScroll.scrollTop = 0;
      requestAnimationFrame(syncDesktopScale);
    };

    if (animate && !reducedMotion) {
      afCanvas!.classList.add('is-fade');
      setTimeout(() => {
        paint();
        afCanvas!.classList.remove('is-fade');
      }, 140);
    } else {
      paint();
    }
  }

  for (const b of swatchBtns) {
    b.addEventListener('click', () => renderAtelier((b.dataset.mood as MoodKey) || 'luxe', true));
  }

  for (const b of vpBtns) {
    b.addEventListener('click', () => {
      userPickedVp = true;
      applyViewportMode(b.dataset.vp ?? 'desktop');
    });
  }

  addEventListener(
    'resize',
    () => {
      if (!userPickedVp) {
        const desired = innerWidth <= 820 ? 'mobile' : 'desktop';
        if (desired !== activeVp) applyViewportMode(desired);
      }
      syncDesktopScale();
    },
    { passive: true },
  );

  acColors.addEventListener('click', (e) => {
    const btn = (e.target as Element | null)?.closest<HTMLButtonElement>('[data-color-idx]');
    if (!btn) return;
    colorIdxByMood[activeMood] = Number(btn.dataset.colorIdx);
    applyBrandOverrides(activeMood);
    renderCustomizerControls(activeMood);
  });

  acFonts.addEventListener('click', (e) => {
    const btn = (e.target as Element | null)?.closest<HTMLButtonElement>('[data-font-idx]');
    if (!btn) return;
    fontIdxByMood[activeMood] = Number(btn.dataset.fontIdx);
    applyBrandOverrides(activeMood);
    renderCustomizerControls(activeMood);
  });

  afCanvas.addEventListener('click', (e) => {
    const target = e.target as Element | null;
    const addBtn = target?.closest<HTMLButtonElement>('[data-add]');

    if (addBtn) {
      const t = THEMES[activeMood];
      const prod = t.products[Number(addBtn.dataset.add)];
      cartByMood[activeMood] += 1;
      updateThemeCartCount(activeMood);
      showScopedToast(en ? `Added ${prod.en} (${formatBaht(prod.price)})` : `เพิ่ม ${prod.th} (${formatBaht(prod.price)}) แล้ว`);
      return;
    }

    if (target?.closest('[data-cart-btn]')) {
      const t = THEMES[activeMood];
      const count = cartByMood[activeMood];
      showScopedToast(en ? `${count} items in ${t.shopEn} demo cart` : `ตะกร้าตัวอย่าง ${t.shopTh} มี ${count} ชิ้น`);
      return;
    }

    if (target?.closest('[data-scroll-prods]')) {
      const prods = afCanvas.querySelector<HTMLElement>('[data-prods]');
      if (prods && afScroll) {
        afScroll.scrollTo({ top: Math.max(0, prods.offsetTop - 8), behavior: reducedMotion ? 'instant' : 'smooth' });
      }
    }
  });

  applyViewportMode(activeVp);
  renderAtelier('luxe', false);
}

function initPlatform() {
  const mktCats = [...document.querySelectorAll<HTMLButtonElement>('[data-cat]')];
  const mktGrid = document.getElementById('mkt-grid');
  const boTabs = [...document.querySelectorAll<HTMLButtonElement>('[data-bo]')];
  const boList = document.getElementById('bo-list');

  function renderMarket(cat: string) {
    for (const b of mktCats) {
      const on = b.dataset.cat === cat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    }

    if (!mktGrid) return;
    const items = cat === 'all' ? MARKET.slice(0, 4) : MARKET.filter((m) => m.cat === cat);
    const visitTxt = en ? 'Sample shop ↗' : 'ดูร้านตัวอย่าง ↗';

    mktGrid.innerHTML = items
      .map(
        (m, i) => `
      <article class="mkt-card" style="--d:${i * 50}ms">
        <div class="mkt-img photo-frame">
          <img src="${imgUrl(m.img)}" alt="${en ? m.en : m.th}" width="320" height="320" loading="lazy" decoding="async"${m.pos ? ` style="object-position:${m.pos}"` : ''}>
          <span class="mkt-visit" aria-hidden="true">${visitTxt}</span>
        </div>
        <h3 class="mkt-title">${en ? m.en : m.th}</h3>
        <div class="mkt-price num">${formatBaht(m.price)}</div>
        <div class="mkt-shop">${m.shop} · ${en ? m.provEn : m.provTh}</div>
      </article>`,
      )
      .join('');
  }

  function renderBackOffice(filter: string) {
    for (const b of boTabs) {
      const on = b.dataset.bo === filter;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    }

    if (!boList) return;
    const rows = filter === 'all' ? ORDERS : ORDERS.filter((o) => o.status === filter);

    boList.innerHTML = rows
      .map(
        (o) => `
      <div class="bo-row">
        <img src="${imgUrl(o.img)}" alt="" width="46" height="46" loading="lazy" decoding="async">
        <div class="bo-row-info">
          <strong class="bo-row-title">${en ? o.en : o.th}</strong>
          <span class="bo-row-meta"><span class="num">${o.id}</span> · ${en ? o.metaEn : o.metaTh}</span>
        </div>
        <div class="bo-row-right">
          <span class="bo-row-price num">${formatBaht(o.price)}</span>
          <span class="bo-pill bo-pill--${o.status}">${en ? o.badgeEn : o.badgeTh}</span>
        </div>
      </div>`,
      )
      .join('');
  }

  for (const b of mktCats) b.addEventListener('click', () => renderMarket(b.dataset.cat ?? 'all'));
  for (const b of boTabs) b.addEventListener('click', () => renderBackOffice(b.dataset.bo ?? 'all'));

  renderMarket('all');
  renderBackOffice('all');
}

function initReveals() {
  requestAnimationFrame(() => root.classList.add('is-ready'));

  const nodes = document.querySelectorAll('[data-reveal]');
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    );

    for (const el of nodes) io.observe(el);
  } else {
    for (const el of nodes) el.classList.add('is-visible');
  }
}

initHeader();
initHero();
initScrollAndJourney();
initAtelier();
initPlatform();
initReveals();
