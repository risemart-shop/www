(() => {
  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isEn = () => root.lang === 'en';
  const formatBaht = (n) => `฿${n.toLocaleString('en-US')}`;

  /* ==================== THAI WORD-BOUNDARY <wbr> ENGINE (ZERO MID-SYLLABLE TEARS) ==================== */

  const thaiSegmenter = typeof Intl !== 'undefined' && Intl.Segmenter
    ? new Intl.Segmenter('th', { granularity: 'word' })
    : null;

  const THAI_COMPOUNDS = [
    'ใส่ง่าย', 'ค้นเจอ', 'ขายง่าย', 'ขายง่ายขึ้น', 'เปิดง่าย', 'ใช้งานง่าย',
    'ซื้อซ้ำ', 'แจ้งเตือน', 'พร้อมใช้', 'ต้องจัดส่ง', 'รอตรวจสลิป',
    'แยกสิทธิ์', 'ลิงก์แรก', 'ทุกวัน', 'กลุ่มแรก', 'โดยตรง', 'ยอดขาย',
    'เมล็ดโกโก้', 'เมล็ดโกโก้ไทย', 'โกโก้ไทย', 'ประเทศไทย', 'ในประเทศไทย',
    'บัญชีร้าน', 'ชื่อร้าน', 'รอไว้ได้เลย', 'จองสต็อก', 'สัดส่วนภาพ', 'โทนละมุน',
    'ทุกลุค', 'ประจำวัน', 'ประจวบฯ', 'แหล่งปลูก'
  ];

  function setSafeText(el, text) {
    if (!isEn() && thaiSegmenter && /[\u0E00-\u0E7F]/.test(text)) {
      const normalized = text
        .replace(/เร็ว\s*ๆ\s*นี้/g, 'เร็ว\u00A0ๆ\u00A0นี้')
        .replace(/Single-Origin/g, 'Single\u2011Origin')
        .replace(/4\s+แหล่งปลูก/g, '4\u00A0แหล่งปลูก');
      const tokens = [...thaiSegmenter.segment(normalized)];
      const frag = document.createDocumentFragment();
      for (let i = 0; i < tokens.length; i += 1) {
        let seg = tokens[i].segment;
        let wordLike = tokens[i].isWordLike;
        let locked = false;
        if (i + 2 < tokens.length && tokens[i + 1].segment === '\u2011') {
          seg += '-' + tokens[i + 2].segment;
          wordLike = true;
          locked = true;
          i += 2;
        } else if (seg === '4' && i + 3 < tokens.length && tokens[i + 2].segment === 'แหล่ง' && tokens[i + 3].segment === 'ปลูก') {
          seg = '4\u00A0แหล่งปลูก';
          wordLike = true;
          locked = true;
          i += 3;
        } else if (seg === '4' && i + 2 < tokens.length && tokens[i + 2].segment === 'แหล่งปลูก') {
          seg = '4\u00A0แหล่งปลูก';
          wordLike = true;
          locked = true;
          i += 2;
        } else if (seg === 'เร็ว' && i + 4 < tokens.length && tokens[i + 2].segment === 'ๆ' && tokens[i + 4].segment === 'นี้') {
          seg = 'เร็ว\u00A0ๆ\u00A0นี้';
          wordLike = true;
          locked = true;
          i += 4;
        } else if (i + 2 < tokens.length && THAI_COMPOUNDS.includes(seg + tokens[i + 1].segment + tokens[i + 2].segment)) {
          seg += tokens[i + 1].segment + tokens[i + 2].segment;
          wordLike = true;
          locked = true;
          i += 2;
        } else if (i + 1 < tokens.length && THAI_COMPOUNDS.includes(seg + tokens[i + 1].segment)) {
          seg += tokens[i + 1].segment;
          wordLike = true;
          locked = true;
          i += 1;
        } else if (THAI_COMPOUNDS.includes(seg)) {
          locked = true;
        }
        if (locked) {
          const span = document.createElement('span');
          span.className = 'nw';
          span.textContent = seg;
          frag.appendChild(span);
        } else {
          frag.appendChild(document.createTextNode(seg));
        }
        if (wordLike) frag.appendChild(document.createElement('wbr'));
      }
      el.replaceChildren(frag);
    } else {
      el.textContent = text;
    }
  }

  /* ==================== OFFICIAL 8 RISEMART THEMES WITH REAL COHESIVE THAI BRANDS (VISUAL DEMO ONLY) ==================== */

  const THEMES = {
    luxe: {
      tagTh: 'ธีมหรูหรา',
      tagEn: 'Luxe',
      slug: 'kadkokoa',
      shopTh: 'Kad Kokoa',
      shopEn: 'Kad Kokoa',
      subTh: 'ช็อกโกแลตคราฟต์ Single-Origin · กรุงเทพฯ',
      subEn: 'Thai Single-Origin Craft Chocolate · Bangkok',
      headlineTh: 'ช็อกโกแลตคราฟต์จากเมล็ดโกโก้ไทย 4 แหล่งปลูก',
      headlineEn: 'Bean-to-bar craft chocolate from Thai cacao origins',
      bioTh: 'คัดสรรเมล็ดโกโก้จากเชียงใหม่ จันทบุรี ชุมพร และประจวบฯ แปรรูปสดในสตูดิโอกรุงเทพฯ',
      bioEn: 'Single-origin cacao from Chiang Mai, Chanthaburi, Chumphon, and Prachuap crafted in Bangkok.',
      provTh: 'กรุงเทพฯ',
      provEn: 'Bangkok',
      mark: '/assets/brands/kadkokoa-1.jpg',
      cover: '/assets/brands/kadkokoa-9.jpg',
      products: [
        { img: '/assets/brands/kadkokoa-1.jpg', th: 'Chocolate Bonbons (9 ชิ้น)', en: 'Chocolate Bonbons (9 pcs)', price: 590 },
        { img: '/assets/brands/kadkokoa-8.jpg', th: 'Thai Flavours Napolitains (16 ชิ้น)', en: 'Thai Flavours Napolitains (16 pcs)', price: 380 },
        { img: '/assets/brands/kadkokoa-0.jpg', th: 'Chocolate-Coated Macadamia 130g', en: 'Chocolate-Coated Macadamia 130g', price: 380 },
      ],
    },
    boutique: {
      tagTh: 'ธีมบูติก',
      tagEn: 'Boutique',
      slug: 'pipatchara',
      shopTh: 'PIPATCHARA',
      shopEn: 'PIPATCHARA',
      subTh: 'กระเป๋าและงานออกแบบแฟชั่นไทย · กรุงเทพฯ',
      subEn: 'Thai Designer Handbags · Bangkok',
      headlineTh: 'กระเป๋างานถักและวัสดุรีไซเคิลดีไซน์เฉพาะตัว',
      headlineEn: 'Sculptural Thai handbags and Infinitude craft',
      bioTh: 'งานถักมือและคอลเลกชัน Infinitude จากวัสดุรีไซเคิล ออกแบบและประกอบโดยช่างฝีมือไทย',
      bioEn: 'Hand-assembled Infinitude pieces crafted from upcycled materials by Thai artisans.',
      provTh: 'กรุงเทพฯ',
      provEn: 'Bangkok',
      mark: '/assets/brands/pipatchara-6.jpg',
      cover: '/assets/brands/pipatchara-6.jpg',
      products: [
        { img: '/assets/brands/pipatchara-7.jpg', th: 'Infinitude Party Beading Bag (Copper)', en: 'Infinitude Party Beading Bag (Copper)', price: 22900 },
        { img: '/assets/brands/pipatchara-4.jpg', th: 'Infinitude Party Beading Bag (White)', en: 'Infinitude Party Beading Bag (White)', price: 22900 },
        { img: '/assets/brands/pipatchara-5.jpg', th: 'Sama Box Bag (Painted)', en: 'Sama Box Bag (Painted)', price: 22900 },
      ],
    },
    minimal: {
      tagTh: 'ธีมมินิมอล',
      tagEn: 'Minimal',
      slug: 'copenn',
      shopTh: 'Copenn.',
      shopEn: 'Copenn.',
      subTh: 'เครื่องหอมและของแต่งบ้านดีไซน์ไทย · กรุงเทพฯ',
      subEn: 'Contemporary Thai Fragrance & Objects · Bangkok',
      headlineTh: 'เครื่องหอมและของใช้ดีไซน์มินิมอลสำหรับพื้นที่ส่วนตัว',
      headlineEn: 'Architectural Thai scents and minimal objects',
      bioTh: 'กลิ่นหอมแนวไม้ ดิน และเครื่องเทศ ออกแบบคู่กับบรรจุภัณฑ์เรียบเท่สำหรับใช้ประจำวัน',
      bioEn: 'Earthy, botanical scents paired with calm architectural objects for daily spaces.',
      provTh: 'กรุงเทพฯ',
      provEn: 'Bangkok',
      mark: '/assets/brands/copenn-0.jpg',
      cover: '/assets/brands/copenn-1.jpg',
      products: [
        { img: '/assets/brands/copenn-0.jpg', th: 'Portable Scent Keychain', en: 'Portable Scent Keychain', price: 750 },
        { img: '/assets/brands/copenn-2.jpg', th: 'Medium Gift Set B', en: 'Medium Gift Set B', price: 1750 },
        { img: '/assets/brands/copenn-4.jpg', th: 'Mini Scent Set', en: 'Mini Scent Set', price: 1150 },
      ],
    },
    soft: {
      tagTh: 'ธีมนุ่มนวล',
      tagEn: 'Soft',
      slug: 'herhyness',
      shopTh: 'Her Hyness',
      shopEn: 'Her Hyness',
      subTh: 'สกินแคร์คลีนบิวตี้ไทย · กรุงเทพฯ',
      subEn: 'Thai Clean Beauty Skincare · Bangkok',
      headlineTh: 'สกินแคร์สูตรอ่อนโยนสำหรับผิวแพ้ง่าย',
      headlineEn: 'Gentle Thai clean-beauty formulations',
      bioTh: 'สูตรคลีนบิวตี้ปราศจากสารระคายเคือง เน้นเนื้อสัมผัสบางเบาเหมาะกับอากาศเมืองไทย',
      bioEn: 'Clean-beauty skincare designed with breathable textures for sensitive skin.',
      provTh: 'กรุงเทพฯ',
      provEn: 'Bangkok',
      mark: '/assets/brands/herhyness-0.jpg',
      cover: '/assets/brands/herhyness-0.jpg',
      products: [
        { img: '/assets/brands/herhyness-0.jpg', th: 'Hydra Glow Skin Booster Serum 30 ml', en: 'Hydra Glow Skin Booster Serum 30 ml', price: 1070 },
        { img: '/assets/brands/herhyness-4.jpg', th: 'Smart Peptide Longevity Set', en: 'Smart Peptide Longevity Set', price: 2190 },
        { img: '/assets/brands/herhyness-1.jpg', th: 'Holiday Mask Collection (4 Masks)', en: 'Holiday Mask Collection (4 Masks)', price: 450 },
      ],
    },
    nature: {
      tagTh: 'ธีมธรรมชาติ',
      tagEn: 'Nature',
      slug: 'akhaama',
      shopTh: 'Akha Ama Coffee',
      shopEn: 'Akha Ama Coffee',
      subTh: 'กาแฟออร์แกนิกจากดอยช้าง · เชียงใหม่',
      subEn: 'Sustainable Hill-Grown Coffee · Chiang Mai',
      headlineTh: 'กาแฟปลูกใต้ร่มไม้โดยเกษตรกรอาข่า เชียงใหม่',
      headlineEn: 'Shade-grown Thai coffee from Chiang Mai',
      bioTh: 'เมล็ดกาแฟคั่วสดจากไร่เกษตรอินทรีย์บนดอยสูง คัดแยกตามโปรไฟล์การคั่วและแหล่งปลูก',
      bioEn: 'Freshly roasted single-origin beans harvested by Akha farming communities in Chiang Mai.',
      provTh: 'เชียงใหม่',
      provEn: 'Chiang Mai',
      mark: '/assets/brands/akhaama-0.jpg',
      cover: '/assets/brands/akhaama-1.jpg',
      products: [
        { img: '/assets/brands/akhaama-0.jpg', th: 'Ader Sunda Honey (คั่วอ่อน)', en: 'Ader Sunda Honey (Light Roast)', price: 400 },
        { img: '/assets/brands/akhaama-2.jpg', th: 'Candy Crash 1 kg (คั่วอ่อน)', en: 'Candy Crash 1 kg (Light Roast)', price: 1000 },
        { img: '/assets/brands/akhaama-4.jpg', th: 'Earl Grey Tea ชาเอิร์ลเกรย์', en: 'Akha Ama Earl Grey Tea', price: 250 },
      ],
    },
    craft: {
      tagTh: 'ธีมทำมือ',
      tagEn: 'Craft',
      slug: 'kadkokoa-pantry',
      shopTh: 'Kad Kokoa Pantry',
      shopEn: 'Kad Kokoa Pantry',
      subTh: 'วัตถุดิบช็อกโกแลตคราฟต์ไทย · กรุงเทพฯ',
      subEn: 'Thai Couverture & Craft Cacao · Bangkok',
      headlineTh: 'ช็อกโกแลตคูเวอร์เจอร์และบาร์โกโก้ไทยทำมือ',
      headlineEn: 'Handcrafted Thai couverture & cacao bars',
      bioTh: 'วัตถุดิบโกโก้แท้สำหรับเบเกอรี่และคาเฟ่ บรรจุสดตามล็อตเพื่อคงกลิ่นหอมจากต้นทาง',
      bioEn: 'Small-batch Thai couverture and craft cacao bars packed fresh for bakers and cafes.',
      provTh: 'กรุงเทพฯ',
      provEn: 'Bangkok',
      mark: '/assets/brands/kadkokoa-2.jpg',
      cover: '/assets/brands/kadkokoa-2.jpg',
      products: [
        { img: '/assets/brands/kadkokoa-5.jpg', th: 'Kaimook 36% White Couverture 250g', en: 'Kaimook 36% White Couverture 250g', price: 515 },
        { img: '/assets/brands/kadkokoa-6.jpg', th: '40% Milk Chocolate Couverture 250g', en: '40% Milk Chocolate Couverture 250g', price: 430 },
        { img: '/assets/brands/kadkokoa-7.jpg', th: 'Rattikarn 70% Dark Couverture 250g', en: 'Rattikarn 70% Dark Couverture 250g', price: 430 },
      ],
    },
    pop: {
      tagTh: 'ธีมป๊อป',
      tagEn: 'Pop',
      slug: 'lookbooklookbook',
      shopTh: 'LOOKBOOKLOOKBOOK',
      shopEn: 'LOOKBOOKLOOKBOOK',
      subTh: 'แฟชั่นแบรนด์ไทยสำหรับทุกวัน · กรุงเทพฯ',
      subEn: 'Everyday Thai Fashion · Bangkok',
      headlineTh: 'แฟชั่นแบรนด์ไทยใส่ง่าย สนุกกับทุกลุคประจำวัน',
      headlineEn: 'Playful Thai fashion made for daily looks',
      bioTh: 'เสื้อผ้าและคาร์ดิแกนดีไซน์สดใส มิกซ์แอนด์แมตช์ได้ทุกโอกาสสำหรับวันสบาย ๆ',
      bioEn: 'Bright everyday silhouettes, breezy knits, and signature Thai fashion drops.',
      provTh: 'กรุงเทพฯ',
      provEn: 'Bangkok',
      mark: '/assets/brands/lookbook-1.jpg',
      cover: '/assets/brands/lookbook-3.jpg',
      coverPos: '50% 14%',
      products: [
        { img: '/assets/brands/lookbook-2.jpg', pos: '50% 14%', th: 'Striped Knit Polo Top', en: 'Striped Knit Polo Top', price: 1590 },
        { img: '/assets/brands/lookbook-1.jpg', pos: '50% 6%', th: 'Estelle Top', en: 'Estelle Top', price: 1450 },
        { img: '/assets/brands/lookbook-4.jpg', pos: '50% 16%', th: 'Jennie Cardigan', en: 'Jennie Cardigan', price: 1890 },
      ],
    },
    street: {
      tagTh: 'ธีมสตรีท',
      tagEn: 'Street',
      slug: 'rubberkiller',
      shopTh: 'Rubber Killer',
      shopEn: 'Rubber Killer',
      subTh: 'สตรีทแวร์และกระเป๋ารีไซเคิล · เชียงใหม่',
      subEn: 'Thai Urban Streetwear & Gear · Chiang Mai',
      headlineTh: 'สตรีทแวร์และอุปกรณ์ลุยเมืองดีไซน์ดิบเท่จากเชียงใหม่',
      headlineEn: 'Bold Thai streetwear and upcycled urban gear',
      bioTh: 'เสื้อเจอร์ซีย์ เสื้อยืดลายกราฟิก และเสื้อกันฝนเทคแวร์ออกแบบเพื่อสายลุยจากเชียงใหม่',
      bioEn: 'Graphic tees, technical jerseys, and durable urban gear born in Chiang Mai.',
      provTh: 'เชียงใหม่',
      provEn: 'Chiang Mai',
      mark: '/assets/brands/rubberkiller-0.jpg',
      cover: '/assets/brands/rubberkiller-0.jpg',
      products: [
        { img: '/assets/brands/rubberkiller-4.jpg', th: 'RK Longsleeve Jersey', en: 'RK Longsleeve Jersey', price: 1580 },
        { img: '/assets/brands/rubberkiller-2.jpg', th: 'RK Skeleton Rider Tee', en: 'RK Skeleton Rider Tee', price: 950 },
        { img: '/assets/brands/rubberkiller-3.jpg', th: 'RK Stormy Poncho', en: 'RK Stormy Poncho', price: 890 },
      ],
    },
  };

  /* Real Thai Brands Marketplace Catalog — every filter returns 2 or 4 clean balanced editorial cards */
  const MARKET = [
    { cat: 'chocolate', img: '/assets/brands/kadkokoa-1.jpg', th: 'Chocolate Bonbons (9 ชิ้น)', en: 'Chocolate Bonbons (9 pcs)', shop: 'Kad Kokoa', provTh: 'กรุงเทพฯ', provEn: 'Bangkok', price: 590 },
    { cat: 'fashion', img: '/assets/brands/lookbook-1.jpg', pos: '50% 6%', th: 'Estelle Top', en: 'Estelle Top', shop: 'LOOKBOOKLOOKBOOK', provTh: 'กรุงเทพฯ', provEn: 'Bangkok', price: 1450 },
    { cat: 'beauty', img: '/assets/brands/copenn-0.jpg', th: 'Portable Scent Keychain', en: 'Portable Scent Keychain', shop: 'Copenn.', provTh: 'กรุงเทพฯ', provEn: 'Bangkok', price: 750 },
    { cat: 'fashion', img: '/assets/brands/pipatchara-7.jpg', th: 'Infinitude Party Bag (Copper)', en: 'Infinitude Party Bag (Copper)', shop: 'PIPATCHARA', provTh: 'กรุงเทพฯ', provEn: 'Bangkok', price: 22900 },
    { cat: 'chocolate', img: '/assets/brands/kadkokoa-8.jpg', th: 'Thai Flavours Napolitains (16 ชิ้น)', en: 'Thai Flavours Napolitains (16 pcs)', shop: 'Kad Kokoa', provTh: 'กรุงเทพฯ', provEn: 'Bangkok', price: 380 },
    { cat: 'beauty', img: '/assets/brands/herhyness-0.jpg', th: 'Hydra Glow Skin Booster Serum', en: 'Hydra Glow Skin Booster Serum', shop: 'Her Hyness', provTh: 'กรุงเทพฯ', provEn: 'Bangkok', price: 1070 },
  ];

  /* Coherent Single-Shop Back Office Demo (Kad Kokoa) across all 5 Risemart statuses */
  const ORDERS = [
    { status: 'ship', id: '#RM-24058', img: '/assets/brands/kadkokoa-1.jpg', th: 'Chocolate Bonbons (9 ชิ้น) × 1', en: 'Chocolate Bonbons (9 pcs) × 1', metaTh: 'คุณพ*** · ตรวจสลิปแล้ว · กรุงเทพฯ', metaEn: 'K. P*** · Slip verified · Bangkok', badgeTh: 'ต้องจัดส่ง', badgeEn: 'To ship', price: 590 },
    { status: 'review', id: '#RM-24057', img: '/assets/brands/kadkokoa-8.jpg', th: 'Thai Flavours Napolitains × 2', en: 'Thai Flavours Napolitains × 2', metaTh: 'คุณน*** · รอร้านยืนยันสลิป · เชียงใหม่', metaEn: 'K. N*** · Shop confirm needed · Chiang Mai', badgeTh: 'รอตรวจสลิป', badgeEn: 'Slip review', price: 760 },
    { status: 'unpaid', id: '#RM-24056', img: '/assets/brands/kadkokoa-0.jpg', th: 'Chocolate-Coated Macadamia × 1', en: 'Chocolate-Coated Macadamia × 1', metaTh: 'คุณก*** · ล็อกสต็อกเหลือ 12 นาที · นนทบุรี', metaEn: 'K. K*** · Stock held 12m · Nonthaburi', badgeTh: 'รอจ่าย', badgeEn: 'Unpaid', price: 380 },
    { status: 'done', id: '#RM-24055', img: '/assets/brands/kadkokoa-2.jpg', th: 'Single-Origin Cacao Bar × 2', en: 'Single-Origin Cacao Bar × 2', metaTh: 'คุณม*** · ส่งเลขพัสดุแล้ว · ภูเก็ต', metaEn: 'K. M*** · Tracking sent · Phuket', badgeTh: 'ส่งแล้ว', badgeEn: 'Shipped', price: 520 },
    { status: 'cancel', id: '#RM-24054', img: '/assets/brands/kadkokoa-7.jpg', th: 'Rattikarn 70% Dark Couverture × 1', en: 'Rattikarn 70% Dark Couverture × 1', metaTh: 'คุณอ*** · หมดเวลา 15 นาที คืนสต็อกแล้ว · ขอนแก่น', metaEn: 'K. A*** · 15m expired, stock released · Khon Kaen', badgeTh: 'ยกเลิก', badgeEn: 'Cancelled', price: 430 },
  ];

  /* ==================== SETTINGS & I18N ==================== */

  const themeToggle = document.getElementById('theme-toggle');
  const langToggle = document.getElementById('lang-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  const i18nNodes = [['en', 'textContent'], ['enLabel', 'aria-label'], ['enAlt', 'alt'], ['enPlaceholder', 'placeholder']].flatMap(([key, target]) => {
    const attr = 'data-' + key.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
    return [...document.querySelectorAll(`[${attr}]`)].map((el) => ({
      el,
      target,
      en: el.dataset[key],
      th: target === 'textContent' ? el.textContent.trim() : el.getAttribute(target),
    }));
  });

  let activeMood = 'luxe';
  let activeSim = 'valid';
  let activeCat = 'all';
  let activeBo = 'all';
  const cartByMood = { luxe: 1, boutique: 0, minimal: 0, soft: 0, nature: 0, craft: 0, pop: 0, street: 1 };

  function applySettings() {
    const en = isEn();
    const dark = root.dataset.theme === 'dark';

    for (const item of i18nNodes) {
      const val = en ? item.en : item.th;
      if (item.target === 'textContent') setSafeText(item.el, val);
      else item.el.setAttribute(item.target, val);
    }

    document.title = en
      ? 'Risemart | Your own shop website, ready from the first link'
      : 'Risemart | มีเว็บร้านของตัวเอง ขายง่ายขึ้นตั้งแต่ลิงก์แรก';
    if (metaTheme) metaTheme.content = dark ? '#09090b' : '#ffffff';

    langToggle.textContent = en ? 'ไทย' : 'EN';
    langToggle.setAttribute('aria-label', en ? 'เปลี่ยนเป็นภาษาไทย' : 'Switch to English');
    themeToggle.setAttribute('aria-label', en ? (dark ? 'Light mode' : 'Dark mode') : (dark ? 'สลับโหมดสว่าง' : 'สลับโหมดมืด'));
    themeToggle.setAttribute('aria-pressed', String(dark));

    renderAtelier(activeMood, false);
    renderSlipSim(activeSim);
    renderMarket(activeCat);
    renderBackOffice(activeBo);
    updateJourneyPauseLabel();
  }

  function saveSettings() {
    applySettings();
    try {
      localStorage.setItem('risemart', JSON.stringify({ lang: root.lang, theme: root.dataset.theme }));
    } catch {}
  }

  themeToggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    saveSettings();
  });

  langToggle.addEventListener('click', () => {
    root.lang = root.lang === 'th' ? 'en' : 'th';
    saveSettings();
  });

  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    mobileDrawer.hidden = open;
  });

  for (const link of mobileDrawer.querySelectorAll('a')) {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
    });
  }

  /* ==================== LIVE SHOP-ADDRESS COMPOSER ==================== */

  const heroSlugInput = document.getElementById('hero-slug-input');
  const heroLiveUrl = document.getElementById('hero-live-url');
  const heroLiveName = document.getElementById('hero-live-name');
  const finaleSlugReadout = document.getElementById('finale-slug-readout');
  const finaleTryBtn = document.getElementById('finale-try-btn');

  function sanitizeSlug(raw) {
    return raw.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24);
  }

  function syncShopSlug() {
    const typed = sanitizeSlug(heroSlugInput.value);
    const heroSlug = typed || 'kadkokoa';
    const finaleSlug = typed || 'yourshop';
    heroLiveUrl.textContent = `${heroSlug}.risemart.shop`;
    finaleSlugReadout.textContent = `${finaleSlug}.risemart.shop`;
    if (!typed) {
      heroLiveName.textContent = 'Kad Kokoa';
    } else {
      heroLiveName.textContent = typed.split('-').filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
    }
  }

  heroSlugInput.addEventListener('input', syncShopSlug);

  finaleTryBtn.addEventListener('click', () => {
    setTimeout(() => { heroSlugInput.focus(); heroSlugInput.select(); }, reducedMotion ? 10 : 480);
  });

  /* ==================== 60FPS SCROLL CHOREOGRAPHY & ADAPTIVE DARK HEADER ==================== */

  const navPill = document.getElementById('nav-pill');
  const darkSections = [...document.querySelectorAll('[data-header-dark]')];
  const heroStage = document.getElementById('hero-stage');

  let smoothY = scrollY;
  let rafId = null;

  function tickScroll() {
    const targetY = scrollY;
    smoothY += (targetY - smoothY) * (reducedMotion ? 1 : 0.18);
    if (Math.abs(targetY - smoothY) < 0.4) smoothY = targetY;

    let overDark = false;
    for (const sec of darkSections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= 44 && r.bottom >= 44) { overDark = true; break; }
    }
    navPill.classList.toggle('is-dark', overDark);

    if (!reducedMotion && innerWidth > 820 && heroStage) {
      const p = Math.min(1, Math.max(0, smoothY / 380));
      const ease = 1 - Math.pow(1 - p, 2);
      const scale = 0.962 + ease * 0.038;
      const ty = (1 - ease) * 10;
      heroStage.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    }

    if (Math.abs(targetY - smoothY) > 0.4) rafId = requestAnimationFrame(tickScroll);
    else rafId = null;
  }

  addEventListener('scroll', () => { if (!rafId) rafId = requestAnimationFrame(tickScroll); }, { passive: true });
  tickScroll();

  /* ==================== ACT 2: COMMERCE JOURNEY + DOT-MATRIX CANVAS ==================== */

  const jItems = [...document.querySelectorAll('.j-item')];
  const jPanels = [0, 1, 2, 3].map((i) => document.getElementById(`jpanel-${i}`));
  const jPauseBtn = document.getElementById('journey-pause');
  const jPauseText = document.getElementById('journey-pause-text');
  const jStage = document.getElementById('journey-stage');
  const matrixCanvas = document.getElementById('matrix-canvas');

  let jStep = 0;
  let jPaused = reducedMotion;
  let jStart = performance.now();
  const J_DUR = 5800;

  function updateJourneyPauseLabel() {
    const en = isEn();
    jPauseBtn.setAttribute('aria-pressed', String(jPaused));
    jPauseText.textContent = jPaused
      ? (en ? 'Resume auto-advance' : 'เล่นอัตโนมัติต่อ')
      : (en ? 'Pause auto-advance' : 'พักการสลับอัตโนมัติ');
  }

  function setJourneyStep(idx) {
    jStep = idx;
    jStart = performance.now();
    jItems.forEach((item, i) => {
      const on = i === idx;
      item.classList.toggle('is-active', on);
      item.querySelector('.j-trigger').setAttribute('aria-selected', String(on));
      const fill = item.querySelector('.j-bar-fill');
      if (fill) fill.style.transform = `scaleX(${on && jPaused ? 1 : 0})`;
    });
    jPanels.forEach((panel, i) => { panel.hidden = i !== idx; });
  }

  jItems.forEach((item, i) => {
    item.querySelector('.j-trigger').addEventListener('click', () => setJourneyStep(i));
  });

  jPauseBtn.addEventListener('click', () => {
    jPaused = !jPaused;
    jStart = performance.now();
    updateJourneyPauseLabel();
    const fill = jItems[jStep].querySelector('.j-bar-fill');
    if (fill && jPaused) fill.style.transform = 'scaleX(1)';
  });

  const j0Total = document.getElementById('j0-total');
  const optChips = [...document.querySelectorAll('[data-opt-price]')];
  for (const chip of optChips) {
    chip.addEventListener('click', () => {
      for (const c of optChips) c.classList.toggle('is-on', c === chip);
      j0Total.textContent = formatBaht(Number(chip.dataset.optPrice));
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

  const simBtns = [...document.querySelectorAll('[data-sim]')];
  const simList = document.getElementById('sim-list');
  const simVerdict = document.getElementById('sim-verdict');
  const slipScanMark = document.getElementById('slip-scan-mark');

  function renderSlipSim(mode) {
    activeSim = mode;
    const valid = mode === 'valid';
    const en = isEn();
    for (const b of simBtns) b.setAttribute('aria-pressed', String(b.dataset.sim === mode));
    if (slipScanMark) slipScanMark.classList.toggle('is-warn', !valid);

    simList.innerHTML = `
      <div class="sim-layer">
        <div class="sim-layer-head">
          <span class="sim-layer-title">${en ? 'Layer 1 · Bank slip QR verification' : 'ชั้นที่ 1 · ตรวจอัตโนมัติจาก QR สลิปธนาคาร'}</span>
          <span class="sim-badge ${valid ? 'sim-badge--ok' : 'sim-badge--fail'}">${valid ? (en ? 'Passed' : 'ผ่านอัตโนมัติ') : (en ? 'Mismatch' : 'ยอดไม่ตรง')}</span>
        </div>
        <div class="sim-pills">
          <span class="sim-mini-chip is-ok">${en ? 'Bank QR decoded' : 'อ่าน QR ธปท. ได้'}</span>
          <span class="sim-mini-chip ${valid ? 'is-ok' : 'is-fail'}">${valid ? (en ? 'Exact ฿590.18' : 'ตรง ฿590.18') : (en ? 'Paid ฿590.00' : 'โอน ฿590.00')}</span>
          <span class="sim-mini-chip ${valid ? 'is-ok' : ''}">${valid ? (en ? 'Shop account · Unique' : 'บัญชีร้านตรง · ไม่ซ้ำ') : (en ? 'Duplicate check flagged' : 'กันสลิปซ้ำแจ้งเตือน')}</span>
        </div>
      </div>
      <div class="sim-layer">
        <div class="sim-layer-head">
          <span class="sim-layer-title">${en ? 'Layer 2 · Manual shop review fallback' : 'ชั้นที่ 2 · ส่งร้านกดยืนยันเองเมื่อไม่แน่ใจ'}</span>
          <span class="sim-badge ${valid ? 'sim-badge--neutral' : 'sim-badge--warn'}">${valid ? (en ? 'Standby' : 'ไม่ต้องตรวจซ้ำ') : (en ? 'In Back Office' : 'รอร้านกดยืนยัน')}</span>
        </div>
        <p class="sim-layer-sub">${valid
          ? (en ? 'Only triggered when a slip is blurry, duplicate, or off by satang.' : 'ทำงานเฉพาะเมื่อสลิปไม่ชัด ยอดขาด หรือโอนซ้ำ เพื่อไม่ปฏิเสธลูกค้าผิดพลาด')
          : (en ? 'Held cleanly in Back Office so the merchant approves in 1 click after checking bank.' : 'พักสถานะไว้ในหลังร้านให้เจ้าของร้านเช็กยอดเข้าจริงแล้วกดยืนยันได้ใน 1 คลิก')}</p>
      </div>
    `;
    simVerdict.className = `sim-verdict ${valid ? 'is-ok' : 'is-warn'}`;
    setSafeText(simVerdict, valid
      ? (en ? 'Verified automatically. Money lands directly in your bank and order moves to To ship.' : 'ตรวจผ่านอัตโนมัติ เงินเข้าบัญชีร้านตรง พร้อมเปลี่ยนสถานะเป็นต้องจัดส่ง')
      : (en ? 'Never auto-rejects uncertain slips. Routed to Back Office for 1-click confirmation.' : 'ไม่ปฏิเสธลูกค้าอัตโนมัติ ส่งเข้าหลังร้านให้ร้านกดยืนยันได้ใน 1 คลิก'));
  }

  for (const b of simBtns) b.addEventListener('click', () => renderSlipSim(b.dataset.sim));

  const copyTrackBtn = document.getElementById('copy-track-btn');
  copyTrackBtn.addEventListener('click', async () => {
    try { if (navigator.clipboard) await navigator.clipboard.writeText('https://kadkokoa.risemart.shop/track/TH019284710K'); } catch {}
    const orig = isEn() ? 'Copy tracking link' : 'คัดลอกลิงก์ติดตาม';
    copyTrackBtn.textContent = isEn() ? 'Copied!' : 'คัดลอกแล้ว';
    setTimeout(() => { copyTrackBtn.textContent = orig; }, 1600);
  });

  let stageVisible = false;
  if ('IntersectionObserver' in window && jStage) {
    new IntersectionObserver((entries) => {
      stageVisible = entries[0].isIntersecting;
      if (stageVisible) jStart = performance.now();
    }, { threshold: 0.15 }).observe(jStage);
  }

  const ctx = matrixCanvas ? matrixCanvas.getContext('2d') : null;
  function drawMatrix(now) {
    if (ctx && stageVisible) {
      const w = matrixCanvas.clientWidth;
      const h = matrixCanvas.clientHeight;
      if (matrixCanvas.width !== w || matrixCanvas.height !== h) {
        matrixCanvas.width = w;
        matrixCanvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      const gap = 22;
      const t = reducedMotion ? 0 : now * 0.0009;
      for (let y = 14; y < h; y += gap) {
        for (let x = 14; x < w; x += gap) {
          const wave = Math.sin(x * 0.018 + t + jStep * 1.4) * Math.cos(y * 0.018 - t * 0.7 + jStep);
          const alpha = 0.08 + Math.max(0, wave) * 0.24;
          const dotRgb = root.dataset.theme === 'dark' ? '228, 228, 236' : '142, 185, 255';
          ctx.fillStyle = `rgba(${dotRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, wave > 0.55 ? 2.1 : 1.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!jPaused) {
        const elapsed = now - jStart;
        const pct = Math.min(1, elapsed / J_DUR);
        const fill = jItems[jStep].querySelector('.j-bar-fill');
        if (fill) fill.style.transform = `scaleX(${pct.toFixed(4)})`;
        if (elapsed >= J_DUR) setJourneyStep((jStep + 1) % 4);
      }
    }
    requestAnimationFrame(drawMatrix);
  }
  if (!reducedMotion) requestAnimationFrame(drawMatrix);
  else setJourneyStep(0);

  /* ==================== ACT 3: OFFICIAL 8-THEME ATELIER ==================== */

  const swatchBtns = [...document.querySelectorAll('.swatch-btn')];
  const vpBtns = [...document.querySelectorAll('[data-vp]')];
  const atelierFrame = document.getElementById('atelier-frame');
  const afBody = document.getElementById('af-body');
  const afUrl = document.getElementById('af-url');
  const afMoodTag = document.getElementById('af-mood-tag');
  const afMark = document.getElementById('af-mark');
  const afShop = document.getElementById('af-shop');
  const afSub = document.getElementById('af-sub');
  const afHeadline = document.getElementById('af-headline');
  const afBio = document.getElementById('af-bio');
  const afProv = document.getElementById('af-prov');
  const afCoverImg = document.getElementById('af-cover-img');
  const afGrid = document.getElementById('af-grid');
  const afCartCount = document.getElementById('af-cart-count');
  const afCartBtn = document.getElementById('af-cart-btn');
  const afToast = document.getElementById('af-toast');

  let afToastTimer = null;
  function showScopedToast(msg) {
    afToast.textContent = msg;
    afToast.classList.add('is-open');
    clearTimeout(afToastTimer);
    afToastTimer = setTimeout(() => afToast.classList.remove('is-open'), 2200);
  }

  function renderAtelier(moodKey, animate = true) {
    const t = THEMES[moodKey] || THEMES.luxe;
    activeMood = moodKey;
    const en = isEn();

    for (const b of swatchBtns) {
      const on = b.dataset.mood === moodKey;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    }

    const paint = () => {
      atelierFrame.dataset.mood = moodKey;
      afUrl.textContent = `${t.slug}.risemart.shop`;
      afMoodTag.textContent = en ? t.tagEn : t.tagTh;
      afMark.src = t.mark;
      afShop.textContent = en ? t.shopEn : t.shopTh;
      setSafeText(afSub, en ? t.subEn : t.subTh);
      setSafeText(afHeadline, en ? t.headlineEn : t.headlineTh);
      setSafeText(afBio, en ? t.bioEn : t.bioTh);
      afProv.textContent = en ? t.provEn : t.provTh;
      afCoverImg.src = t.cover;
      afCoverImg.style.objectPosition = t.coverPos || '50% 50%';
      afCartCount.textContent = String(cartByMood[moodKey] || 0);
      afToast.classList.remove('is-open');

      const addLabel = en ? 'Add' : 'ใส่ตะกร้า';
      afGrid.innerHTML = t.products.map((p, idx) => `
        <div class="af-card">
          <div class="af-card-img photo-frame"><img src="${p.img}" alt="${en ? p.en : p.th}" width="320" height="320"${p.pos ? ` style="object-position:${p.pos}"` : ''}></div>
          <div class="af-card-title">${en ? p.en : p.th}</div>
          <div class="af-card-foot">
            <span class="af-card-price num">${formatBaht(p.price)}</span>
            <button type="button" class="af-add" data-add="${idx}">${addLabel}</button>
          </div>
        </div>
      `).join('');
    };

    if (animate && !reducedMotion) {
      afBody.classList.add('is-fade');
      setTimeout(() => { paint(); afBody.classList.remove('is-fade'); }, 140);
    } else {
      paint();
    }
  }

  for (const b of swatchBtns) b.addEventListener('click', () => renderAtelier(b.dataset.mood, true));
  for (const b of vpBtns) {
    b.addEventListener('click', () => {
      for (const o of vpBtns) o.setAttribute('aria-pressed', String(o === b));
      atelierFrame.classList.toggle('is-mobile', b.dataset.vp === 'mobile');
    });
  }

  afGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add]');
    if (!btn) return;
    const t = THEMES[activeMood];
    const prod = t.products[Number(btn.dataset.add)];
    cartByMood[activeMood] = (cartByMood[activeMood] || 0) + 1;
    afCartCount.textContent = String(cartByMood[activeMood]);
    afCartCount.classList.remove('is-bump');
    void afCartCount.offsetWidth;
    afCartCount.classList.add('is-bump');
    showScopedToast(isEn()
      ? `Added ${prod.en} (${formatBaht(prod.price)})`
      : `เพิ่ม ${prod.th} (${formatBaht(prod.price)}) แล้ว`);
  });

  afCartBtn.addEventListener('click', () => {
    const t = THEMES[activeMood];
    const count = cartByMood[activeMood] || 0;
    showScopedToast(isEn()
      ? `${count} items in ${t.shopEn} demo cart`
      : `ตะกร้าตัวอย่าง ${t.shopTh} มี ${count} ชิ้น`);
  });

  /* ==================== ACT 4: MARKETPLACE + BACK OFFICE ==================== */

  const mktCats = [...document.querySelectorAll('[data-cat]')];
  const mktGrid = document.getElementById('mkt-grid');

  function renderMarket(cat) {
    activeCat = cat;
    const en = isEn();
    for (const b of mktCats) {
      const on = b.dataset.cat === cat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    }
    const items = cat === 'all' ? MARKET.slice(0, 4) : MARKET.filter((m) => m.cat === cat);
    const visitTxt = en ? 'Sample shop ↗' : 'ดูร้านตัวอย่าง ↗';
    mktGrid.innerHTML = items.map((m, i) => `
      <article class="mkt-card" style="--d:${i * 50}ms">
        <div class="mkt-img photo-frame">
          <img src="${m.img}" alt="${en ? m.en : m.th}" width="320" height="320"${m.pos ? ` style="object-position:${m.pos}"` : ''}>
          <span class="mkt-visit" aria-hidden="true">${visitTxt}</span>
        </div>
        <h3 class="mkt-title">${en ? m.en : m.th}</h3>
        <div class="mkt-price num">${formatBaht(m.price)}</div>
        <div class="mkt-shop">${m.shop} · ${en ? m.provEn : m.provTh}</div>
      </article>
    `).join('');
  }

  for (const b of mktCats) b.addEventListener('click', () => renderMarket(b.dataset.cat));

  const boTabs = [...document.querySelectorAll('[data-bo]')];
  const boList = document.getElementById('bo-list');

  function renderBackOffice(filter) {
    activeBo = filter;
    const en = isEn();
    for (const b of boTabs) {
      const on = b.dataset.bo === filter;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    }
    const rows = filter === 'all' ? ORDERS : ORDERS.filter((o) => o.status === filter);
    boList.innerHTML = rows.map((o) => `
      <div class="bo-row">
        <img src="${o.img}" alt="" width="46" height="46">
        <div class="bo-row-info">
          <strong class="bo-row-title">${en ? o.en : o.th}</strong>
          <span class="bo-row-meta"><span class="num">${o.id}</span> · ${en ? o.metaEn : o.metaTh}</span>
        </div>
        <div class="bo-row-right">
          <span class="bo-row-price num">${formatBaht(o.price)}</span>
          <span class="bo-pill bo-pill--${o.status}">${en ? o.badgeEn : o.badgeTh}</span>
        </div>
      </div>
    `).join('');
  }

  for (const b of boTabs) b.addEventListener('click', () => renderBackOffice(b.dataset.bo));

  /* ==================== REVEALS & BOOT ==================== */

  requestAnimationFrame(() => root.classList.add('is-ready'));

  if (!reducedMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    for (const el of document.querySelectorAll('[data-reveal]')) io.observe(el);
  } else {
    for (const el of document.querySelectorAll('[data-reveal]')) el.classList.add('is-visible');
  }

  applySettings();
  syncShopSlug();
})();
