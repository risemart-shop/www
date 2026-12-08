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
    'ทุกลุค', 'ประจำวัน', 'ประจวบฯ', 'แหล่งปลูก', 'หน้าแรก', 'แพ้ง่าย', 'ผิวแพ้ง่าย',
    'เฉพาะตัว', 'โครงสร้าง', 'บล็อกหน้าแรก', 'หลังร้าน', 'คูเวอร์เจอร์'
  ];

  function setSafeText(el, text) {
    if (!isEn() && thaiSegmenter && /[\u0E00-\u0E7F]/.test(text)) {
      const normalized = text
        .replace(/เร็ว\s*ๆ\s*นี้/g, 'เร็ว\u00A0ๆ\u00A0นี้')
        .replace(/Single-Origin/g, 'Single\u2011Origin')
        .replace(/LINE\s+OA/g, 'LINE\u00A0OA')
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
        } else if (seg === 'LINE' && i + 2 < tokens.length && tokens[i + 2].segment === 'OA') {
          seg = 'LINE\u00A0OA';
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
      tagTh: 'ธีมหรูหรา · ลุคบุ๊ก',
      tagEn: 'Luxe · Lookbook',
      slug: 'kadkokoa',
      shopTh: 'Kad Kokoa',
      shopEn: 'Kad Kokoa',
      subTh: 'ช็อกโกแลตคราฟต์ Single-Origin · กรุงเทพฯ',
      subEn: 'Thai Single-Origin Craft Chocolate · Bangkok',
      eyebrowTh: 'COLLECTION · 03',
      eyebrowEn: 'COLLECTION · 03',
      headlineTh: 'ช็อกโกแลตคราฟต์จากเมล็ดโกโก้ไทย 4 แหล่งปลูก',
      headlineEn: 'Bean-to-bar craft chocolate from Thai cacao origins',
      bioTh: 'คัดสรรเมล็ดโกโก้จากเชียงใหม่ จันทบุรี ชุมพร และประจวบฯ แปรรูปสดในสตูดิโอกรุงเทพฯ',
      bioEn: 'Single-origin cacao from Chiang Mai, Chanthaburi, Chumphon, and Prachuap crafted in Bangkok.',
      ctaTh: 'เลือกชมคอลเลกชัน',
      ctaEn: 'Explore collection',
      provTh: 'กรุงเทพฯ',
      provEn: 'Bangkok',
      mark: '/assets/brands/kadkokoa-1.jpg',
      cover: '/assets/brands/kadkokoa-9.jpg',
      swatches: [
        { hex: '#c8a96a', on: '#14110b', th: 'ทองแชมเปญ', en: 'Champagne Gold' },
        { hex: '#e09b72', on: '#14110b', th: 'โรสบรอนซ์', en: 'Bronze Rose' },
        { hex: '#82c9ab', on: '#0e1612', th: 'หยกซิลก์', en: 'Jade Silk' },
        { hex: '#e8dfd0', on: '#14110b', th: 'งาช้าง', en: 'Ivory Pearl' },
      ],
      fonts: [
        { key: 'fahkwang', th: 'ฟ้ากว้าง', en: 'Fahkwang', css: '"Fahkwang", "Cormorant Garamond", serif', weight: 300 },
        { key: 'trirong', th: 'ไตรรงค์', en: 'Trirong', css: '"Trirong", serif', weight: 300 },
        { key: 'noto', th: 'มีเชิง', en: 'Noto Serif', css: '"Noto Serif Thai", serif', weight: 500 },
      ],
      products: [
        { img: '/assets/brands/kadkokoa-1.jpg', noteTh: 'กล่อง 9 ชิ้น · สตูดิโอกรุงเทพฯ', noteEn: '9 pieces · Bangkok studio', th: 'Chocolate Bonbons (9 ชิ้น)', en: 'Chocolate Bonbons (9 pcs)', price: 590 },
        { img: '/assets/brands/kadkokoa-8.jpg', noteTh: 'รวมรสท้องถิ่นไทย 16 ชิ้น', noteEn: '16 Thai origin squares', th: 'Thai Flavours Napolitains', en: 'Thai Flavours Napolitains', price: 380 },
        { img: '/assets/brands/kadkokoa-0.jpg', noteTh: 'แมคคาเดเมียเคลือบโกโก้ 130g', noteEn: 'Cacao-coated macadamia 130g', th: 'Chocolate-Coated Macadamia', en: 'Chocolate-Coated Macadamia', price: 380 },
      ],
    },
    boutique: {
      tagTh: 'ธีมบูติก · นิตยสาร',
      tagEn: 'Boutique · Editorial',
      slug: 'pipatchara',
      shopTh: 'PIPATCHARA',
      shopEn: 'PIPATCHARA',
      subTh: 'กระเป๋าและงานออกแบบแฟชั่นไทย · กรุงเทพฯ',
      subEn: 'Thai Designer Handbags · Bangkok',
      eyebrowTh: '01 · PIPATCHARA',
      eyebrowEn: '01 · PIPATCHARA',
      headlineTh: 'กระเป๋างานถักและวัสดุรีไซเคิลดีไซน์เฉพาะตัว',
      headlineEn: 'Sculptural Thai handbags and Infinitude craft',
      bioTh: 'งานถักมือและคอลเลกชัน Infinitude จากวัสดุรีไซเคิล ออกแบบและประกอบโดยช่างฝีมือไทย',
      bioEn: 'Hand-assembled Infinitude pieces crafted from upcycled materials by Thai artisans.',
      ctaTh: 'ดูคอลเลกชัน',
      ctaEn: 'View collection',
      provTh: 'กรุงเทพฯ',
      provEn: 'Bangkok',
      mark: '/assets/brands/pipatchara-6.jpg',
      cover: '/assets/brands/pipatchara-6.jpg',
      swatches: [
        { hex: '#8a3b2a', on: '#ffffff', th: 'ดินเผา', en: 'Terracotta' },
        { hex: '#1d1a16', on: '#ffffff', th: 'เอสเปรสโซ', en: 'Espresso Ink' },
        { hex: '#2f5a44', on: '#ffffff', th: 'เขียวอาเตอลิเยร์', en: 'Atelier Green' },
        { hex: '#28498a', on: '#ffffff', th: 'น้ำเงินโคบอลต์', en: 'Cobalt Linen' },
      ],
      fonts: [
        { key: 'trirong', th: 'ไตรรงค์', en: 'Trirong', css: '"Trirong", "Cormorant Garamond", serif', weight: 300 },
        { key: 'fahkwang', th: 'ฟ้ากว้าง', en: 'Fahkwang', css: '"Fahkwang", serif', weight: 300 },
        { key: 'anuphan', th: 'อนุพันธ์', en: 'Anuphan', css: '"Anuphan", sans-serif', weight: 500 },
      ],
      products: [
        { img: '/assets/brands/pipatchara-7.jpg', noteTh: 'Infinitude · วัสดุรีไซเคิลประกอบมือ', noteEn: 'Infinitude · Hand-linked upcycled', th: 'Infinitude Party Bag (Copper)', en: 'Infinitude Party Bag (Copper)', price: 22900 },
        { img: '/assets/brands/pipatchara-4.jpg', noteTh: 'Infinitude · สีขาวมุก', noteEn: 'Infinitude · Pearl white', th: 'Infinitude Party Bag (White)', en: 'Infinitude Party Bag (White)', price: 22900 },
        { img: '/assets/brands/pipatchara-5.jpg', noteTh: 'งานถักมาคราเม่ · กรุงเทพฯ', noteEn: 'Hand-knotted macrame · BKK', th: 'Sama Box Bag (Painted)', en: 'Sama Box Bag (Painted)', price: 22900 },
      ],
    },
    minimal: {
      tagTh: 'ธีมมินิมอล · แกลเลอรี',
      tagEn: 'Minimal · Gallery',
      slug: 'copenn',
      shopTh: 'Copenn.',
      shopEn: 'Copenn.',
      subTh: 'เครื่องหอมและของแต่งบ้านดีไซน์ไทย · กรุงเทพฯ',
      subEn: 'Contemporary Thai Fragrance & Objects · Bangkok',
      eyebrowTh: 'Copenn. · กรุงเทพฯ',
      eyebrowEn: 'Copenn. · Bangkok',
      headlineTh: 'เครื่องหอมและของใช้ดีไซน์มินิมอลสำหรับพื้นที่ส่วนตัว',
      headlineEn: 'Architectural Thai scents and minimal objects',
      bioTh: 'กลิ่นหอมแนวไม้ ดิน และเครื่องเทศ ออกแบบคู่กับบรรจุภัณฑ์เรียบเท่สำหรับใช้ประจำวัน',
      bioEn: 'Earthy, botanical scents paired with calm architectural objects for daily spaces.',
      ctaTh: 'เลือกชมคอลเลกชัน',
      ctaEn: 'Explore objects',
      provTh: 'กรุงเทพฯ',
      provEn: 'Bangkok',
      mark: '/assets/brands/copenn-0.jpg',
      cover: '/assets/brands/copenn-1.jpg',
      swatches: [
        { hex: '#111111', on: '#ffffff', th: 'ดำคาร์บอน', en: 'Carbon Black' },
        { hex: '#28498a', on: '#ffffff', th: 'น้ำเงินแกลเลอรี', en: 'Gallery Blue' },
        { hex: '#2f5a44', on: '#ffffff', th: 'เขียวไซเปรส', en: 'Cypress Green' },
        { hex: '#7a2e2e', on: '#ffffff', th: 'แดงออกซ์บลัด', en: 'Oxblood' },
      ],
      fonts: [
        { key: 'anuphan', th: 'อนุพันธ์', en: 'Anuphan', css: '"Anuphan", sans-serif', weight: 400 },
        { key: 'noto', th: 'มีเชิง', en: 'Noto Serif', css: '"Noto Serif Thai", serif', weight: 400 },
        { key: 'trirong', th: 'ไตรรงค์', en: 'Trirong', css: '"Trirong", serif', weight: 400 },
      ],
      products: [
        { img: '/assets/brands/copenn-oil.jpg', noteTh: 'ออยล์บำรุงผิวกลิ่นสดชื่น 210 ml', noteEn: 'Hydrating body oil · 210 ml', th: 'COIL Hydrating Body Oil', en: 'COIL Hydrating Body Oil', price: 1300 },
        { img: '/assets/brands/copenn-parfum.jpg', noteTh: 'น้ำหอมกลิ่นไม้และเครื่องเทศ 12 ml', noteEn: 'Eau de parfum · 12 ml', th: 'Past Motif Eau de Parfum', en: 'Past Motif Eau de Parfum', price: 1200 },
        { img: '/assets/brands/copenn-incense.jpg', noteTh: 'แท่นจุดธูปสเตนเลสทรงสถาปัตย์', noteEn: 'Stainless steel incense holder', th: 'Horizontal Incense Holder', en: 'Horizontal Incense Holder', price: 4500 },
      ],
    },
    soft: {
      tagTh: 'ธีมนุ่มนวล · การ์ดกระจกฝ้า',
      tagEn: 'Soft · Frosted Glow',
      slug: 'herhyness',
      shopTh: 'Her Hyness',
      shopEn: 'Her Hyness',
      subTh: 'สกินแคร์คลีนบิวตี้ไทย · กรุงเทพฯ',
      subEn: 'Thai Clean Beauty Skincare · Bangkok',
      eyebrowTh: 'CLEAN BEAUTY · BANGKOK',
      eyebrowEn: 'CLEAN BEAUTY · BANGKOK',
      headlineTh: 'สกินแคร์สูตรอ่อนโยนสำหรับผิวแพ้ง่าย',
      headlineEn: 'Gentle Thai clean-beauty formulations',
      bioTh: 'สูตรคลีนบิวตี้ปราศจากสารระคายเคือง เน้นเนื้อสัมผัสบางเบาเหมาะกับอากาศเมืองไทย',
      bioEn: 'Clean-beauty skincare designed with breathable textures for sensitive skin.',
      ctaTh: 'เลือกดูสกินแคร์',
      ctaEn: 'Explore skincare',
      provTh: 'กรุงเทพฯ',
      provEn: 'Bangkok',
      mark: '/assets/brands/herhyness-0.jpg',
      cover: '/assets/brands/herhyness-blush.jpg',
      swatches: [
        { hex: '#8c4b4f', on: '#ffffff', th: 'กุหลาบหม่น', en: 'Dusty Rose' },
        { hex: '#6b4c7a', on: '#ffffff', th: 'ม่วงพลัม', en: 'Plum Mist' },
        { hex: '#3d5e59', on: '#ffffff', th: 'เขียวชาเซจ', en: 'Sage Tea' },
        { hex: '#7c4d3a', on: '#ffffff', th: 'โกโก้ละมุน', en: 'Cocoa Blush' },
      ],
      fonts: [
        { key: 'taviraj', th: 'ทวิราช', en: 'Taviraj', css: '"Taviraj", serif', weight: 400 },
        { key: 'mitr', th: 'มิตร', en: 'Mitr', css: '"Mitr", sans-serif', weight: 400 },
        { key: 'anuphan', th: 'อนุพันธ์', en: 'Anuphan', css: '"Anuphan", sans-serif', weight: 500 },
      ],
      products: [
        { img: '/assets/brands/herhyness-0.jpg', noteTh: 'เซรั่มเติมความชุ่มชื้น 30 ml', noteEn: 'Barrier renewal serum · 30 ml', th: 'Hydra Glow Skin Booster', en: 'Hydra Glow Skin Booster', price: 1070 },
        { img: '/assets/brands/herhyness-peptide.jpg', noteTh: 'เซรั่มเปปไทด์ลดริ้วรอย 30 ml', noteEn: 'Smart peptide serum · 30 ml', th: 'Smart Peptide Longevity Serum', en: 'Smart Peptide Longevity Serum', price: 1420 },
        { img: '/assets/brands/herhyness-water.jpg', noteTh: 'น้ำตบปรับสมดุลผิว 100 ml', noteEn: 'Royal jelly balancing essence · 100 ml', th: 'Royale+ Rebalancing Water', en: 'Royale+ Rebalancing Water', price: 650 },
      ],
    },
    nature: {
      tagTh: 'ธีมธรรมชาติ · ซุ้มโค้ง',
      tagEn: 'Nature · Botanical Arch',
      slug: 'akhaama',
      shopTh: 'Akha Ama Coffee',
      shopEn: 'Akha Ama Coffee',
      subTh: 'กาแฟออร์แกนิกจากดอยช้าง · เชียงใหม่',
      subEn: 'Sustainable Hill-Grown Coffee · Chiang Mai',
      eyebrowTh: 'CHIANG MAI · SHADE-GROWN',
      eyebrowEn: 'CHIANG MAI · SHADE-GROWN',
      headlineTh: 'กาแฟปลูกใต้ร่มไม้โดยเกษตรกรอาข่า เชียงใหม่',
      headlineEn: 'Shade-grown Thai coffee from Chiang Mai',
      bioTh: 'เมล็ดกาแฟคั่วสดจากไร่เกษตรอินทรีย์บนดอยสูง คัดแยกตามโปรไฟล์การคั่วและแหล่งปลูก',
      bioEn: 'Freshly roasted single-origin beans harvested by Akha farming communities in Chiang Mai.',
      ctaTh: 'เลือกเมล็ดกาแฟ',
      ctaEn: 'Explore harvest',
      provTh: 'เชียงใหม่',
      provEn: 'Chiang Mai',
      mark: '/assets/brands/akhaama-0.jpg',
      cover: '/assets/brands/akhaama-1.jpg',
      swatches: [
        { hex: '#3e5a3a', on: '#ffffff', th: 'เขียวป่าสน', en: 'Forest Leaf' },
        { hex: '#6d4c2c', on: '#ffffff', th: 'เมล็ดคั่ว', en: 'Roasted Bean' },
        { hex: '#2e595e', on: '#ffffff', th: 'หมอกดอย', en: 'Pine Mist' },
        { hex: '#7c3c2e', on: '#ffffff', th: 'ดินเผาดอย', en: 'Earth Clay' },
      ],
      fonts: [
        { key: 'pridi', th: 'ปรีดี', en: 'Pridi', css: '"Pridi", serif', weight: 300 },
        { key: 'taviraj', th: 'ทวิราช', en: 'Taviraj', css: '"Taviraj", serif', weight: 400 },
        { key: 'anuphan', th: 'อนุพันธ์', en: 'Anuphan', css: '"Anuphan", sans-serif', weight: 500 },
      ],
      products: [
        { img: '/assets/brands/akhaama-0.jpg', noteTh: 'โพรเซสฮันนี · คั่วอ่อน', noteEn: 'Honey process · Light roast', th: 'Ader Sunda Honey', en: 'Ader Sunda Honey', price: 400 },
        { img: '/assets/brands/akhaama-2.jpg', noteTh: 'เนเชอรัล · ขนาด 1 กก.', noteEn: 'Natural process · 1 kg bag', th: 'Candy Crash 1 kg', en: 'Candy Crash 1 kg', price: 1000 },
        { img: '/assets/brands/akhaama-4.jpg', noteTh: 'ชาใบเอิร์ลเกรย์ดอยสูง', noteEn: 'Highland Earl Grey tea', th: 'Earl Grey Tea ชาเอิร์ลเกรย์', en: 'Akha Ama Earl Grey Tea', price: 250 },
      ],
    },
    craft: {
      tagTh: 'ธีมทำมือ · โพลารอยด์แปะเทป',
      tagEn: 'Craft · Taped Polaroid',
      slug: 'kadkokoa-pantry',
      shopTh: 'Kad Kokoa Pantry',
      shopEn: 'Kad Kokoa Pantry',
      subTh: 'วัตถุดิบช็อกโกแลตคราฟต์ไทย · กรุงเทพฯ',
      subEn: 'Thai Couverture & Craft Cacao · Bangkok',
      eyebrowTh: 'SMALL BATCH · 3 รายการ',
      eyebrowEn: 'SMALL BATCH · 3 ITEMS',
      headlineTh: 'ช็อกโกแลตคูเวอร์เจอร์และบาร์โกโก้ไทยทำมือ',
      headlineEn: 'Handcrafted Thai couverture & cacao bars',
      bioTh: 'วัตถุดิบโกโก้แท้สำหรับเบเกอรี่และคาเฟ่ บรรจุสดตามล็อตเพื่อคงกลิ่นหอมจากต้นทาง',
      bioEn: 'Small-batch Thai couverture and craft cacao bars packed fresh for bakers and cafes.',
      ctaTh: 'เลือกวัตถุดิบสด',
      ctaEn: 'Shop pantry batch',
      provTh: 'กรุงเทพฯ',
      provEn: 'Bangkok',
      mark: '/assets/brands/kadkokoa-2.jpg',
      cover: '/assets/brands/kadkokoa-2.jpg',
      polaroidTh: 'ล็อตสดจากสตูดิโอ · กทม.',
      polaroidEn: 'Fresh studio batch · BKK',
      swatches: [
        { hex: '#8b4a24', on: '#ffffff', th: 'คาราเมลคราฟต์', en: 'Caramel Kraft' },
        { hex: '#3f5734', on: '#ffffff', th: 'หมึกมัทฉะ', en: 'Matcha Ink' },
        { hex: '#7a2b34', on: '#ffffff', th: 'ครั่งเบอร์รี', en: 'Berry Wax' },
        { hex: '#2b4466', on: '#ffffff', th: 'ครามย้อมมือ', en: 'Indigo Dye' },
      ],
      fonts: [
        { key: 'sriracha', th: 'ศรีราชา', en: 'Sriracha', css: '"Sriracha", "Anuphan", cursive', weight: 400 },
        { key: 'pridi', th: 'ปรีดี', en: 'Pridi', css: '"Pridi", serif', weight: 400 },
        { key: 'mitr', th: 'มิตร', en: 'Mitr', css: '"Mitr", sans-serif', weight: 500 },
      ],
      products: [
        { img: '/assets/brands/kadkokoa-5.jpg', noteTh: 'ไวต์ช็อกโกแลต 36% · 250g', noteEn: '36% white couverture · 250g', th: 'Kaimook 36% Couverture', en: 'Kaimook 36% Couverture', price: 515 },
        { img: '/assets/brands/kadkokoa-6.jpg', noteTh: 'มิลก์ช็อกโกแลต 40% · 250g', noteEn: '40% milk couverture · 250g', th: '40% Milk Couverture', en: '40% Milk Couverture', price: 430 },
        { img: '/assets/brands/kadkokoa-7.jpg', noteTh: 'ดาร์กช็อกโกแลต 70% · 250g', noteEn: '70% dark couverture · 250g', th: 'Rattikarn 70% Dark', en: 'Rattikarn 70% Dark', price: 430 },
      ],
    },
    pop: {
      tagTh: 'ธีมป๊อป · สติกเกอร์เงาทึบ',
      tagEn: 'Pop · Comic Sticker',
      slug: 'lookbooklookbook',
      shopTh: 'LOOKBOOKLOOKBOOK',
      shopEn: 'LOOKBOOKLOOKBOOK',
      subTh: 'แฟชั่นแบรนด์ไทยสำหรับทุกวัน · กรุงเทพฯ',
      subEn: 'Everyday Thai Fashion · Bangkok',
      eyebrowTh: 'NEW DROP ✦ 3 ITEMS',
      eyebrowEn: 'NEW DROP ✦ 3 ITEMS',
      headlineTh: 'แฟชั่นแบรนด์ไทยใส่ง่าย สนุกกับทุกลุคประจำวัน',
      headlineEn: 'Playful Thai fashion made for daily looks',
      bioTh: 'เสื้อผ้าและคาร์ดิแกนดีไซน์สดใส มิกซ์แอนด์แมตช์ได้ทุกโอกาสสำหรับวันสบาย ๆ',
      bioEn: 'Bright everyday silhouettes, breezy knits, and signature Thai fashion drops.',
      ctaTh: 'ช็อปดรอปใหม่',
      ctaEn: 'Shop new drop',
      provTh: 'กรุงเทพฯ',
      provEn: 'Bangkok',
      mark: '/assets/brands/lookbook-1.jpg',
      cover: '/assets/brands/lookbook-3.jpg',
      coverPos: '50% 14%',
      swatches: [
        { hex: '#ff5a36', on: '#141414', th: 'ส้มป๊อป', en: 'Pop Coral' },
        { hex: '#2b59ff', on: '#ffffff', th: 'น้ำเงินอิเล็กทริก', en: 'Electric Blue' },
        { hex: '#0d7a4f', on: '#ffffff', th: 'เขียวอาร์เคด', en: 'Arcade Green' },
        { hex: '#b5179e', on: '#ffffff', th: 'บับเบิลกัม', en: 'Bubblegum' },
      ],
      fonts: [
        { key: 'kanit', th: 'คณิต', en: 'Kanit', css: '"Kanit", "Anuphan", sans-serif', weight: 800 },
        { key: 'mitr', th: 'มิตร', en: 'Mitr', css: '"Mitr", sans-serif', weight: 600 },
        { key: 'chakra', th: 'จักรเพชร', en: 'Chakra Petch', css: '"Chakra Petch", sans-serif', weight: 700 },
      ],
      products: [
        { img: '/assets/brands/lookbook-2.jpg', pos: '50% 14%', noteTh: 'ผ้าถักนุ่ม ใส่สบายทุกวัน', noteEn: 'Soft everyday striped knit', th: 'Striped Knit Polo Top', en: 'Striped Knit Polo Top', price: 1590 },
        { img: '/assets/brands/lookbook-1.jpg', pos: '50% 6%', noteTh: 'ทรงครอปแมตช์ง่าย', noteEn: 'Signature boxy crop top', th: 'Estelle Top', en: 'Estelle Top', price: 1450 },
        { img: '/assets/brands/lookbook-4.jpg', pos: '50% 16%', noteTh: 'คาร์ดิแกนกระดุมหน้า', noteEn: 'Lightweight knit cardigan', th: 'Jennie Cardigan', en: 'Jennie Cardigan', price: 1890 },
      ],
    },
    street: {
      tagTh: 'ธีมสตรีท · รายการแถบวิ่ง',
      tagEn: 'Street · Index Wipe',
      slug: 'rubberkiller',
      shopTh: 'RUBBER KILLER',
      shopEn: 'RUBBER KILLER',
      subTh: 'CNX // สตรีทแวร์และอุปกรณ์ลุยเมือง',
      subEn: 'CNX // Thai Urban Streetwear & Gear',
      eyebrowTh: 'DROP 01 // CHIANG MAI',
      eyebrowEn: 'DROP 01 // CHIANG MAI',
      headlineTh: 'สตรีทแวร์และอุปกรณ์ลุยเมืองดีไซน์ดิบเท่จากเชียงใหม่',
      headlineEn: 'Bold Thai streetwear and upcycled urban gear',
      bioTh: 'เสื้อเจอร์ซีย์ เสื้อยืดลายกราฟิก และเสื้อกันฝนเทคแวร์ออกแบบเพื่อสายลุยจากเชียงใหม่',
      bioEn: 'Graphic tees, technical jerseys, and durable urban gear born in Chiang Mai.',
      ctaTh: 'ดูรายการดรอป',
      ctaEn: 'Browse drop list',
      provTh: 'เชียงใหม่',
      provEn: 'Chiang Mai',
      mark: '/assets/brands/rubberkiller-0.jpg',
      cover: '/assets/brands/rubberkiller-0.jpg',
      swatches: [
        { hex: '#c6ff3d', on: '#0f1012', th: 'มะนาวนีออน', en: 'Acid Lime' },
        { hex: '#ff7849', on: '#0f1012', th: 'ส้มซิกแนล', en: 'Signal Orange' },
        { hex: '#63d8ff', on: '#0f1012', th: 'ฟ้าไซเบอร์', en: 'Cyber Cyan' },
        { hex: '#f2f2f2', on: '#0f1012', th: 'ขาวชอล์ก', en: 'Chalk White' },
      ],
      fonts: [
        { key: 'chakra', th: 'จักรเพชร', en: 'Chakra Petch', css: '"Chakra Petch", "Anuphan", sans-serif', weight: 700 },
        { key: 'kanit', th: 'คณิต', en: 'Kanit', css: '"Kanit", sans-serif', weight: 700 },
        { key: 'anuphan', th: 'อนุพันธ์', en: 'Anuphan', css: '"Anuphan", sans-serif', weight: 700 },
      ],
      products: [
        { img: '/assets/brands/rubberkiller-4.jpg', noteTh: 'JERSEY // MESH BREATHABLE', noteEn: 'JERSEY // MESH BREATHABLE', th: 'RK Longsleeve Jersey', en: 'RK Longsleeve Jersey', price: 1580 },
        { img: '/assets/brands/rubberkiller-2.jpg', noteTh: 'HEAVYWEIGHT TEE // 240 GSM', noteEn: 'HEAVYWEIGHT TEE // 240 GSM', th: 'RK Skeleton Rider Tee', en: 'RK Skeleton Rider Tee', price: 950 },
        { img: '/assets/brands/rubberkiller-3.jpg', noteTh: 'WATERPROOF TECHWEAR // CNX', noteEn: 'WATERPROOF TECHWEAR // CNX', th: 'RK Stormy Poncho', en: 'RK Stormy Poncho', price: 890 },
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
  const langDd = document.getElementById('lang-dd');
  const langDdBtn = document.getElementById('lang-dd-btn');
  const langDdMenu = document.getElementById('lang-dd-menu');
  const langDdItems = [...document.querySelectorAll('[data-set-lang]')];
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
  const cartByMood = { luxe: 0, boutique: 0, minimal: 0, soft: 0, nature: 0, craft: 0, pop: 0, street: 0 };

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

    langToggle.setAttribute('aria-checked', String(en));
    langToggle.setAttribute('aria-label', en ? 'เปลี่ยนเป็นภาษาไทย' : 'Switch to English');
    for (const item of langDdItems) {
      item.setAttribute('aria-checked', String(item.dataset.setLang === root.lang));
    }
    themeToggle.setAttribute('aria-label', en ? (dark ? 'Light mode' : 'Dark mode') : (dark ? 'สลับโหมดสว่าง' : 'สลับโหมดมืด'));
    themeToggle.setAttribute('aria-pressed', String(dark));

    renderAtelier(activeMood, false);
    renderSlipSim(activeSim);
    renderMarket(activeCat);
    renderBackOffice(activeBo);
    updateJourneyHud();
    if (typeof updateHbCartUI === 'function') updateHbCartUI(false);
    if (typeof filterHbCatalog === 'function') filterHbCatalog(hbActiveCat);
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

  function setLangDdOpen(open) {
    if (!langDdBtn || !langDdMenu) return;
    langDdBtn.setAttribute('aria-expanded', String(open));
    langDdMenu.classList.toggle('is-open', open);
    langDdMenu.setAttribute('aria-hidden', String(!open));
    langDdMenu.inert = !open;
  }

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.inert = !open;
  }

  langToggle.addEventListener('click', () => {
    root.lang = root.lang === 'th' ? 'en' : 'th';
    saveSettings();
  });

  if (langDdBtn && langDdMenu) {
    langDdBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = !langDdMenu.classList.contains('is-open');
      if (next) setDrawerOpen(false);
      setLangDdOpen(next);
    });
    for (const item of langDdItems) {
      item.addEventListener('click', () => {
        if (root.lang !== item.dataset.setLang) {
          root.lang = item.dataset.setLang;
          saveSettings();
        }
        setLangDdOpen(false);
      });
    }
  }

  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const next = !mobileDrawer.classList.contains('is-open');
    if (next) setLangDdOpen(false);
    setDrawerOpen(next);
  });

  for (const link of mobileDrawer.querySelectorAll('a')) {
    link.addEventListener('click', () => setDrawerOpen(false));
  }

  document.addEventListener('click', (e) => {
    if (langDdMenu && langDdMenu.classList.contains('is-open') && langDd && !langDd.contains(e.target)) {
      setLangDdOpen(false);
    }
    if (mobileDrawer && mobileDrawer.classList.contains('is-open') && !mobileDrawer.contains(e.target) && !menuToggle.contains(e.target)) {
      setDrawerOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (langDdMenu && langDdMenu.classList.contains('is-open')) {
      setLangDdOpen(false);
      langDdBtn.focus();
    } else if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
      setDrawerOpen(false);
      menuToggle.focus();
    }
  });

  /* ==================== LIVE SHOP-ADDRESS COMPOSER ==================== */

  const heroSlugInput = document.getElementById('hero-slug-input');
  const heroLiveUrl = document.getElementById('hero-live-url');
  const hbFootUrl = document.getElementById('hb-foot-url');
  const heroLiveName = document.getElementById('hero-live-name');
  const finaleSlugReadout = document.getElementById('finale-slug-readout');
  const finaleTryBtn = document.getElementById('finale-try-btn');
  const hbScroll = document.getElementById('hb-scroll');
  const hbScrollCue = document.getElementById('hb-scroll-cue');
  const hbCartCount = document.getElementById('hb-cart-count');
  const hbCartSum = document.getElementById('hb-cart-sum');
  const hbCartBar = document.getElementById('hb-cart-bar');
  const hbCartBarCopy = document.getElementById('hb-cart-bar-copy');
  const hbItemCount = document.getElementById('hb-item-count');
  const hbCatBtns = [...document.querySelectorAll('[data-hb-cat]')];
  const hbItems = [...document.querySelectorAll('[data-hb-item]')];
  let hbCartQty = 1;
  let hbCartTotal = 590;
  let hbHasAdded = false;
  let hbActiveCat = 'all';

  function updateHbCartUI(bump) {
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
        const en = isEn();
        hbCartBarCopy.textContent = en
          ? `In cart · ${hbCartQty} items · ${formatBaht(hbCartTotal)}`
          : `ในตะกร้า ${hbCartQty} ชิ้น · ${formatBaht(hbCartTotal)}`;
        if (hbScrollCue) hbScrollCue.classList.add('is-hidden');
      }
    }
  }

  function filterHbCatalog(cat) {
    hbActiveCat = cat;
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
      hbItemCount.textContent = isEn() ? `${shown} items in stock` : `พร้อมส่ง ${shown} รายการ`;
    }
  }

  for (const btn of hbCatBtns) {
    btn.addEventListener('click', () => filterHbCatalog(btn.dataset.hbCat));
  }

  function sanitizeSlug(raw) {
    return raw.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24);
  }

  function syncShopSlug() {
    const typed = sanitizeSlug(heroSlugInput.value);
    const heroSlug = typed || 'kadkokoa';
    const finaleSlug = typed || 'yourshop';
    heroLiveUrl.textContent = `${heroSlug}.risemart.shop`;
    if (hbFootUrl) hbFootUrl.textContent = `${heroSlug}.risemart.shop`;
    finaleSlugReadout.textContent = `${finaleSlug}.risemart.shop`;
    if (!typed) {
      heroLiveName.textContent = 'Kad Kokoa';
    } else {
      heroLiveName.textContent = typed.split('-').filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
    }
  }

  heroSlugInput.addEventListener('input', syncShopSlug);

  const hbNavBtns = [...document.querySelectorAll('.hb-shop-nav [data-hb-jump]')];
  const hbJumpBtns = [...document.querySelectorAll('[data-hb-jump]')];
  const hbSecs = hbNavBtns.map((btn) => document.getElementById(btn.dataset.hbJump)).filter(Boolean);

  function hbSecOffset(el) {
    return el.getBoundingClientRect().top - hbScroll.getBoundingClientRect().top + hbScroll.scrollTop;
  }

  function syncHbNav() {
    if (!hbScroll || !hbNavBtns.length) return;
    if (hbScrollCue) hbScrollCue.classList.toggle('is-hidden', hbHasAdded || hbScroll.scrollTop > 36);
    const topBarH = hbScroll.querySelector('.hb-shop-top')?.offsetHeight || 60;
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
  }

  if (hbScroll) {
    hbScroll.addEventListener('scroll', syncHbNav, { passive: true });
    for (const btn of hbJumpBtns) {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.hbJump);
        if (!target) return;
        const topBarH = hbScroll.querySelector('.hb-shop-top')?.offsetHeight || 60;
        const top = btn.dataset.hbJump === 'hb-sec-hero' ? 0 : Math.max(0, hbSecOffset(target) - topBarH - 12);
        for (const navBtn of hbNavBtns) navBtn.classList.toggle('is-on', navBtn.dataset.hbJump === btn.dataset.hbJump);
        hbScroll.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
      });
    }
    hbScroll.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hb-add]');
      if (!btn || !hbCartCount) return;
      const price = Number(btn.dataset.hbPrice) || 380;
      hbCartQty += 1;
      hbCartTotal += price;
      hbHasAdded = true;
      updateHbCartUI(true);
      if (btn.classList.contains('hb-mini-add')) {
        const orig = isEn() ? '+ Add' : '+ ใส่ตะกร้า';
        btn.classList.add('is-added');
        btn.textContent = isEn() ? 'Added ✓' : 'เพิ่มแล้ว ✓';
        clearTimeout(btn._addedTimer);
        btn._addedTimer = setTimeout(() => {
          btn.classList.remove('is-added');
          btn.textContent = orig;
        }, 900);
      }
    });
  }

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

  /* ==================== ACT 2: STICKY SCROLL-PINNED COMMERCE JOURNEY + DOT-MATRIX CANVAS ==================== */

  const jTrack = document.getElementById('journey-track');
  const jPin = document.getElementById('journey-pin');
  const jItems = [...document.querySelectorAll('.j-item')];
  const jRails = [...document.querySelectorAll('.j-rail-seg')];
  const jPanels = [0, 1, 2, 3].map((i) => document.getElementById(`jpanel-${i}`));
  const jStepBadge = document.getElementById('journey-step-badge');
  const jScrollHint = document.getElementById('journey-scroll-hint');
  const jStage = document.getElementById('journey-stage');
  const matrixCanvas = document.getElementById('matrix-canvas');

  let jStep = 0;
  let jScrollProgress = 0;

  function isJourneyPinned() {
    if (!jTrack || !jPin || reducedMotion) return false;
    return getComputedStyle(jPin).position === 'sticky' && jTrack.offsetHeight > innerHeight + 40;
  }

  function updateJourneyHud() {
    const en = isEn();
    if (jStepBadge) jStepBadge.textContent = `0${jStep + 1} / 04`;
    if (jScrollHint) {
      if (!isJourneyPinned()) {
        jScrollHint.textContent = en ? 'Select a step' : 'เลือกดูแต่ละขั้น';
      } else if (jStep >= 3) {
        jScrollHint.textContent = en ? 'Scroll to 8 shop themes' : 'เลื่อนต่อเพื่อดู 8 ธีมร้าน';
      } else {
        jScrollHint.textContent = en ? 'Scroll for next step' : 'เลื่อนลงเพื่อดูขั้นถัดไป';
      }
    }
  }

  function setJourneyStep(idx) {
    jStep = idx;
    jItems.forEach((item, i) => {
      const on = i === idx;
      item.classList.toggle('is-active', on);
      item.classList.toggle('is-done', i < idx);
      item.querySelector('.j-trigger').setAttribute('aria-selected', String(on));
      if (!isJourneyPinned()) {
        const fill = item.querySelector('.j-bar-fill');
        if (fill) fill.style.transform = `scaleX(${on ? 1 : 0})`;
      }
    });
    jPanels.forEach((panel, i) => {
      const on = i === idx;
      panel.classList.toggle('is-active', on);
      panel.setAttribute('aria-hidden', String(!on));
      panel.inert = !on;
    });
    updateJourneyHud();
  }

  function syncJourneyScroll() {
    if (!isJourneyPinned()) return;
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
      const fill = item.querySelector('.j-bar-fill');
      if (fill) {
        const val = i < step ? 1 : (i === step ? localPct : 0);
        fill.style.transform = `scaleX(${val.toFixed(4)})`;
      }
    });
    jRails.forEach((seg, i) => {
      const bar = seg.querySelector('i');
      if (!bar) return;
      const val = i < step ? 1 : (i === step ? localPct : 0);
      bar.style.transform = `scaleX(${val.toFixed(4)})`;
    });
  }

  jItems.forEach((item, i) => {
    item.querySelector('.j-trigger').addEventListener('click', () => {
      if (!isJourneyPinned()) {
        setJourneyStep(i);
        return;
      }
      const travel = jTrack.offsetHeight - innerHeight;
      const trackTop = jTrack.getBoundingClientRect().top + scrollY;
      const targetY = trackTop + ((i + 0.14) / 4) * travel;
      window.scrollTo({ top: Math.round(targetY), behavior: 'smooth' });
    });
  });

  addEventListener('scroll', () => {
    syncJourneyScroll();
    if (!rafId) rafId = requestAnimationFrame(tickScroll);
  }, { passive: true });
  addEventListener('resize', () => {
    syncJourneyScroll();
    updateJourneyHud();
  }, { passive: true });
  tickScroll();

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
    }, { threshold: 0.1 }).observe(jStage);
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
  syncJourneyScroll();

  /* ==================== ACT 3: OFFICIAL 8-THEME ATELIER (8 DISTINCT ARCHITECTURES + LIVE BRAND CUSTOMIZER) ==================== */

  const swatchBtns = [...document.querySelectorAll('.swatch-btn')];
  const vpBtns = [...document.querySelectorAll('[data-vp]')];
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

  let activeVp = innerWidth <= 820 ? 'mobile' : 'desktop';
  let userPickedVp = false;

  function syncDesktopScale() {
    if (!afSurface || !afScroll) return;
    // Only scale virtual desktop layout on narrow viewports (<= 820px); desktop screens always render 1:1
    if (activeVp === 'mobile' || innerWidth > 820) {
      afScroll.classList.remove('is-scaled');
      afScroll.style.removeProperty('--desk-scale');
      return;
    }
    const avail = afSurface.clientWidth;
    if (avail > 0 && avail < 1020) {
      const scale = avail / 1080;
      afScroll.classList.add('is-scaled');
      afScroll.style.setProperty('--desk-scale', scale.toFixed(4));
    } else {
      afScroll.classList.remove('is-scaled');
      afScroll.style.removeProperty('--desk-scale');
    }
  }

  if ('ResizeObserver' in window && afSurface) {
    new ResizeObserver(syncDesktopScale).observe(afSurface);
  }

  function applyViewportMode(vp) {
    activeVp = vp;
    for (const o of vpBtns) o.setAttribute('aria-pressed', String(o.dataset.vp === vp));
    atelierFrame.classList.toggle('is-mobile', vp === 'mobile');
    if (afRatio) afRatio.textContent = vp === 'mobile' ? '9:19.5' : '16:10';
    if (afScroll) afScroll.scrollTop = 0;
    requestAnimationFrame(syncDesktopScale);
  }

  const colorIdxByMood = { luxe: 0, boutique: 0, minimal: 0, soft: 0, nature: 0, craft: 0, pop: 0, street: 0 };
  const fontIdxByMood = { luxe: 0, boutique: 0, minimal: 0, soft: 0, nature: 0, craft: 0, pop: 0, street: 0 };

  let afToastTimer = null;
  function showScopedToast(msg) {
    afToast.textContent = msg;
    afToast.classList.add('is-open');
    clearTimeout(afToastTimer);
    afToastTimer = setTimeout(() => afToast.classList.remove('is-open'), 2200);
  }

  function applyBrandOverrides(moodKey) {
    const t = THEMES[moodKey] || THEMES.luxe;
    const sw = t.swatches[colorIdxByMood[moodKey] || 0] || t.swatches[0];
    const fn = t.fonts[fontIdxByMood[moodKey] || 0] || t.fonts[0];
    atelierFrame.style.setProperty('--t-primary', sw.hex);
    atelierFrame.style.setProperty('--t-on-primary', sw.on);
    atelierFrame.style.setProperty('--t-heading', fn.css);
    atelierFrame.style.setProperty('--t-weight', String(fn.weight));
  }

  function renderCustomizerControls(moodKey) {
    const t = THEMES[moodKey] || THEMES.luxe;
    const en = isEn();
    const curColor = colorIdxByMood[moodKey] || 0;
    const curFont = fontIdxByMood[moodKey] || 0;

    acColors.innerHTML = t.swatches.map((sw, idx) => `
      <button type="button" class="ac-color-btn${idx === curColor ? ' is-on' : ''}" role="radio"
        aria-checked="${idx === curColor}" data-color-idx="${idx}"
        aria-label="${en ? sw.en : sw.th}" title="${en ? sw.en : sw.th}">
        <span style="background:${sw.hex}"></span>
      </button>
    `).join('');

    acFonts.innerHTML = t.fonts.map((fn, idx) => `
      <button type="button" class="ac-font-btn${idx === curFont ? ' is-on' : ''}" role="radio"
        aria-checked="${idx === curFont}" data-font-idx="${idx}" style="font-family:${fn.css}">
        ${en ? fn.en : fn.th}
      </button>
    `).join('');
  }

  function buildThemeMarkup(moodKey, t, en, count) {
    const shop = en ? t.shopEn : t.shopTh;
    const sub = en ? t.subEn : t.subTh;
    const eyebrow = en ? t.eyebrowEn : t.eyebrowTh;
    const headline = en ? t.headlineEn : t.headlineTh;
    const bio = en ? t.bioEn : t.bioTh;
    const cta = en ? t.ctaEn : t.ctaTh;
    const prov = en ? t.provEn : t.provTh;
    const cartWord = en ? 'Cart' : 'ตะกร้า';
    const addLabel = en ? 'Add' : 'ใส่ตะกร้า';
    const itemsLabel = en ? '3 items' : 'สินค้า 3 รายการ';

    if (moodKey === 'luxe') {
      return `
        <div class="th-luxe">
          <div class="lx-hairline" aria-hidden="true"></div>
          <header class="lx-top">
            <span class="lx-origin">${en ? 'THAI CACAO · BKK' : 'โกโก้ไทย · กรุงเทพฯ'}</span>
            <strong class="lx-brand">${shop}</strong>
            <button type="button" class="lx-cart" data-cart-btn>
              <span>${cartWord}</span>
              <span class="num" id="af-cart-count">(${count})</span>
            </button>
          </header>
          <section class="lx-hero">
            <img class="lx-hero-bg" src="${t.cover}" alt="${shop}" width="960" height="460">
            <div class="lx-hero-veil" aria-hidden="true"></div>
            <div class="lx-hero-inner">
              <p class="lx-eyebrow num">${eyebrow}</p>
              <h3 class="lx-h3" data-safe-text>${headline}</h3>
              <span class="lx-rule" aria-hidden="true"></span>
              <p class="lx-bio" data-safe-text>${bio}</p>
              <button type="button" class="lx-cta" data-scroll-prods>${cta}</button>
            </div>
          </section>
          <section class="lx-list" data-prods>
            <div class="lx-list-head">
              <span class="lx-sec-title">${en ? 'Signature Selection' : 'คอลเลกชันแนะนำ'}</span>
              <span class="lx-sec-count num">${itemsLabel}</span>
            </div>
            <div class="lx-grid">
              ${t.products.map((p, idx) => `
                <article class="lx-card">
                  <div class="lx-frame">
                    <img src="${p.img}" alt="${en ? p.en : p.th}" width="320" height="320">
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
                </article>
              `).join('')}
            </div>
          </section>
        </div>
      `;
    }

    if (moodKey === 'boutique') {
      const [p0, p1, p2] = t.products;
      return `
        <div class="th-boutique">
          <header class="bt-top">
            <strong class="bt-brand">${shop}</strong>
            <span class="bt-sub">${sub}</span>
            <button type="button" class="bt-cart" data-cart-btn>
              <span>${cartWord}</span>
              <span class="num" id="af-cart-count">(${count})</span>
            </button>
          </header>
          <section class="bt-hero">
            <div class="bt-hero-copy">
              <div class="bt-index">
                <span class="num">${eyebrow}</span>
                <span class="bt-index-line" aria-hidden="true"></span>
              </div>
              <h3 class="bt-h3" data-safe-text>${headline}</h3>
              <p class="bt-bio" data-safe-text>${bio}</p>
              <div class="bt-hero-meta">
                <span>${itemsLabel} · ${prov}</span>
                <button type="button" class="bt-more" data-scroll-prods>${cta} <span aria-hidden="true">→</span></button>
              </div>
            </div>
            <div class="bt-hero-media">
              <img src="${t.cover}" alt="${shop}" width="640" height="440">
              <span class="bt-caption num">INFINITUDE · BANGKOK</span>
            </div>
          </section>
          <section class="bt-editorial" data-prods>
            <div class="bt-sec-head">
              <span class="bt-sec-title">${en ? 'Featured Pieces' : 'ชิ้นงานคัดสรร'}</span>
              <span class="num bt-sec-num">01 / 03</span>
            </div>
            <div class="bt-asym">
              <article class="bt-tall">
                <img src="${p0.img}" alt="${en ? p0.en : p0.th}" width="480" height="620">
                <div class="bt-tall-veil" aria-hidden="true"></div>
                <div class="bt-tall-over">
                  <span class="bt-no num">01</span>
                  <h4 class="bt-tall-title">${en ? p0.en : p0.th}</h4>
                  <p class="bt-tall-note">${en ? p0.noteEn : p0.noteTh}</p>
                  <div class="bt-tall-foot">
                    <span class="num bt-tall-price">${formatBaht(p0.price)}</span>
                    <button type="button" class="af-add bt-tall-add" data-add="0">${addLabel} →</button>
                  </div>
                </div>
              </article>
              <div class="bt-stack">
                ${[p1, p2].map((p, i) => `
                  <article class="bt-row-card">
                    <div class="bt-row-photo">
                      <img src="${p.img}" alt="${en ? p.en : p.th}" width="220" height="260">
                    </div>
                    <div class="bt-row-info">
                      <span class="bt-no num">0${i + 2}</span>
                      <h4 class="bt-row-title">${en ? p.en : p.th}</h4>
                      <p class="bt-row-note">${en ? p.noteEn : p.noteTh}</p>
                      <div class="bt-row-foot">
                        <span class="num bt-row-price">${formatBaht(p.price)}</span>
                        <button type="button" class="af-add bt-add" data-add="${i + 1}">+ ${addLabel}</button>
                      </div>
                    </div>
                  </article>
                `).join('')}
              </div>
            </div>
          </section>
        </div>
      `;
    }

    if (moodKey === 'minimal') {
      return `
        <div class="th-minimal">
          <header class="mn-top">
            <strong class="mn-brand">${shop}</strong>
            <button type="button" class="mn-cart" data-cart-btn>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                <path d="M6 8h12l-1 12H7L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              <span class="num" id="af-cart-count">${count}</span>
            </button>
          </header>
          <section class="mn-hero">
            <div class="mn-hero-mat">
              <img src="${t.cover}" alt="${shop}" width="520" height="400">
            </div>
            <div class="mn-hero-copy">
              <p class="mn-meta">${eyebrow}</p>
              <h3 class="mn-h3" data-safe-text>${headline}</h3>
              <p class="mn-bio" data-safe-text>${bio}</p>
              <button type="button" class="mn-more" data-scroll-prods>
                <span>${cta}</span>
                <span class="mn-more-arrow" aria-hidden="true">→</span>
              </button>
            </div>
          </section>
          <section class="mn-list" data-prods>
            <div class="mn-list-head">
              <span>${en ? 'All Objects' : 'สินค้าทั้งหมด'}</span>
              <span class="num">${itemsLabel}</span>
            </div>
            <div class="mn-grid">
              ${t.products.map((p, idx) => `
                <article class="mn-card">
                  <div class="mn-tile">
                    <img src="${p.img}" alt="${en ? p.en : p.th}" width="320" height="320">
                    <span class="mn-tile-arrow" aria-hidden="true">→</span>
                  </div>
                  <div class="mn-card-top">
                    <h4 class="mn-title">${en ? p.en : p.th}</h4>
                    <span class="mn-price num">${formatBaht(p.price)}</span>
                  </div>
                  <div class="mn-card-foot">
                    <span class="mn-note">${en ? p.noteEn : p.noteTh}</span>
                    <button type="button" class="af-add mn-add" data-add="${idx}">+ ${addLabel}</button>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
        </div>
      `;
    }

    if (moodKey === 'soft') {
      return `
        <div class="th-soft">
          <header class="sf-top">
            <div class="sf-brand-wrap">
              <span class="sf-dot" aria-hidden="true"></span>
              <strong class="sf-brand">${shop}</strong>
            </div>
            <button type="button" class="sf-cart" data-cart-btn>
              <span>${cartWord}</span>
              <span class="sf-cart-num num" id="af-cart-count">${count}</span>
            </button>
          </header>
          <section class="sf-hero">
            <div class="sf-stage">
              <img class="sf-stage-img" src="${t.cover}" alt="${shop}" width="460" height="460">
              <div class="sf-glass">
                <span class="sf-eyebrow">${eyebrow}</span>
                <h3 class="sf-h3" data-safe-text>${headline}</h3>
                <p class="sf-bio" data-safe-text>${bio}</p>
                <button type="button" class="sf-cta" data-scroll-prods>
                  <span>${cta}</span>
                  <span class="sf-cta-circle" aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </section>
          <section class="sf-list" data-prods>
            <div class="sf-grid">
              ${t.products.map((p, idx) => `
                <article class="sf-item">
                  <div class="sf-halo" aria-hidden="true"></div>
                  <div class="sf-card">
                    <div class="sf-thumb">
                      <img src="${p.img}" alt="${en ? p.en : p.th}" width="320" height="320">
                    </div>
                    <h4 class="sf-title">${en ? p.en : p.th}</h4>
                    <p class="sf-note">${en ? p.noteEn : p.noteTh}</p>
                    <div class="sf-foot">
                      <span class="sf-pill num">${formatBaht(p.price)}</span>
                      <button type="button" class="af-add sf-add" data-add="${idx}">${addLabel}</button>
                    </div>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
        </div>
      `;
    }

    if (moodKey === 'nature') {
      return `
        <div class="th-nature">
          <header class="nt-top">
            <div class="nt-brand-wrap">
              <span class="nt-leaf" aria-hidden="true"></span>
              <strong class="nt-brand">${shop}</strong>
            </div>
            <button type="button" class="nt-cart" data-cart-btn>
              <span>${cartWord}</span>
              <span class="nt-cart-num num" id="af-cart-count">${count}</span>
            </button>
          </header>
          <section class="nt-hero">
            <div class="nt-arch-wrap">
              <span class="nt-arch-stitch" aria-hidden="true"></span>
              <div class="nt-arch">
                <img src="${t.cover}" alt="${shop}" width="420" height="420">
              </div>
            </div>
            <div class="nt-hero-copy">
              <span class="nt-eyebrow">${eyebrow}</span>
              <h3 class="nt-h3" data-safe-text>${headline}</h3>
              <p class="nt-bio" data-safe-text>${bio}</p>
              <button type="button" class="nt-cta" data-scroll-prods>${cta} →</button>
            </div>
          </section>
          <section class="nt-list" data-prods>
            <div class="nt-grid">
              ${t.products.map((p, idx) => `
                <article class="nt-card">
                  <div class="nt-card-arch-wrap">
                    <span class="nt-trace" aria-hidden="true"></span>
                    <div class="nt-card-arch">
                      <img src="${p.img}" alt="${en ? p.en : p.th}" width="320" height="320">
                    </div>
                    <span class="nt-go" aria-hidden="true">→</span>
                  </div>
                  <h4 class="nt-title">${en ? p.en : p.th}</h4>
                  <p class="nt-note">${en ? p.noteEn : p.noteTh}</p>
                  <div class="nt-foot">
                    <span class="nt-pebble num">${formatBaht(p.price)}</span>
                    <button type="button" class="af-add nt-add" data-add="${idx}">${addLabel}</button>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
        </div>
      `;
    }

    if (moodKey === 'craft') {
      return `
        <div class="th-craft">
          <header class="cr-top">
            <span class="cr-prov">${prov}</span>
            <strong class="cr-brand">${shop}</strong>
            <button type="button" class="cr-cart" data-cart-btn>
              <span>${cartWord}</span>
              <span class="cr-cart-num num" id="af-cart-count">${count}</span>
            </button>
          </header>
          <section class="cr-hero">
            <div class="cr-polaroid-stage">
              <div class="cr-polaroid-back" aria-hidden="true"></div>
              <figure class="cr-polaroid">
                <span class="cr-tape" aria-hidden="true"></span>
                <img src="${t.cover}" alt="${shop}" width="340" height="340">
                <figcaption>${en ? t.polaroidEn : t.polaroidTh}</figcaption>
              </figure>
            </div>
            <div class="cr-hero-copy">
              <span class="cr-stamp">${eyebrow}</span>
              <h3 class="cr-h3" data-safe-text>${headline}</h3>
              <svg class="cr-scribble" viewBox="0 0 220 14" fill="none" aria-hidden="true">
                <path d="M2 10C48 2 92 14 142 6C174 1 198 8 218 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" pathLength="1" />
              </svg>
              <p class="cr-bio" data-safe-text>${bio}</p>
              <button type="button" class="cr-cta" data-scroll-prods>${cta}</button>
            </div>
          </section>
          <section class="cr-list" data-prods>
            <div class="cr-grid">
              ${t.products.map((p, idx) => `
                <article class="cr-card">
                  <div class="cr-photo-wrap">
                    <span class="cr-tape-corner" aria-hidden="true"></span>
                    <div class="cr-photo">
                      <img src="${p.img}" alt="${en ? p.en : p.th}" width="320" height="320">
                    </div>
                    <span class="cr-tag" aria-hidden="true">
                      <span class="cr-pin"></span>
                      <span class="cr-string"></span>
                      <span class="cr-label num">${formatBaht(p.price)}</span>
                    </span>
                  </div>
                  <h4 class="cr-title">${en ? p.en : p.th}</h4>
                  <p class="cr-note">${en ? p.noteEn : p.noteTh}</p>
                  <button type="button" class="af-add cr-add" data-add="${idx}">+ ${addLabel} · ${formatBaht(p.price)}</button>
                </article>
              `).join('')}
            </div>
          </section>
        </div>
      `;
    }

    if (moodKey === 'pop') {
      const stripTxt = `${shop} ✦ ${itemsLabel} ✦ ${en ? 'EVERYDAY THAI FASHION' : 'แฟชั่นแบรนด์ไทย'} ✦ `;
      return `
        <div class="th-pop">
          <header class="pp-top">
            <strong class="pp-brand">${shop}</strong>
            <button type="button" class="pp-cart" data-cart-btn>
              <span>${cartWord}</span>
              <span class="pp-cart-num num" id="af-cart-count">${count}</span>
            </button>
          </header>
          <section class="pp-hero-wrap">
            <div class="pp-hero-card">
              <span class="pp-sticker num">${eyebrow}</span>
              <div class="pp-hero-copy">
                <h3 class="pp-h3"><span class="pp-mark" data-safe-text>${headline}</span></h3>
                <p class="pp-bio" data-safe-text>${bio}</p>
                <button type="button" class="pp-cta" data-scroll-prods>${cta} ↗</button>
              </div>
              <div class="pp-hero-photo">
                <img src="${t.cover}" alt="${shop}" width="360" height="420" style="object-position:${t.coverPos || '50% 20%'}">
              </div>
            </div>
          </section>
          <div class="pp-ribbon" aria-hidden="true">
            <div class="pp-ribbon-track">${stripTxt.repeat(4)}</div>
          </div>
          <section class="pp-list" data-prods>
            <div class="pp-grid">
              ${t.products.map((p, idx) => `
                <article class="pp-card">
                  <div class="pp-photo">
                    <img src="${p.img}" alt="${en ? p.en : p.th}" width="320" height="360"${p.pos ? ` style="object-position:${p.pos}"` : ''}>
                  </div>
                  <div class="pp-body">
                    <h4 class="pp-title">${en ? p.en : p.th}</h4>
                    <div class="pp-foot">
                      <span class="pp-price num">${formatBaht(p.price)}</span>
                      <button type="button" class="af-add pp-add" data-add="${idx}">+ ${addLabel}</button>
                    </div>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
        </div>
      `;
    }

    // street (Rubber Killer) — Blueprint grid hero + acid-lime ticker + NUMBERED INDEX LIST WITH LIME WIPE!
    const tickerTxt = `${shop} ✦ 03 ITEMS ✦ ${en ? 'CHIANG MAI URBAN GEAR' : 'สตรีทแวร์เชียงใหม่'} ✦ PROMPTPAY DIRECT ✦ `;
    return `
      <div class="th-street">
        <header class="st-top">
          <div class="st-brand-wrap">
            <strong class="st-brand">${shop}</strong>
            <span class="st-coords num">CNX // 18.78°N</span>
          </div>
          <button type="button" class="st-cart" data-cart-btn>
            <span>${cartWord}</span>
            <span class="st-cart-num num" id="af-cart-count">[${count}]</span>
          </button>
        </header>
        <section class="st-hero">
          <div class="st-hero-copy">
            <span class="st-eyebrow num">${eyebrow}</span>
            <h3 class="st-h3" data-safe-text>${headline}</h3>
            <p class="st-bio" data-safe-text>${bio}</p>
            <button type="button" class="st-cta" data-scroll-prods>${cta} ↗</button>
          </div>
          <div class="st-hero-media">
            <img src="${t.cover}" alt="${shop}" width="420" height="420">
            <span class="st-tag num">ISSUE 01 // READY</span>
          </div>
        </section>
        <div class="st-ticker" aria-hidden="true">
          <div class="st-ticker-track num">${tickerTxt.repeat(4)}</div>
        </div>
        <section class="st-index" data-prods>
          <div class="st-index-head num">
            <span>${en ? 'INDEX // 03 DROPS' : 'รายการดรอป // 03 รายการ'}</span>
            <span>${en ? 'HOVER TO INSPECT' : 'แตะหรือชี้เพื่อเลือก'}</span>
          </div>
          <div class="st-rows">
            ${t.products.map((p, idx) => `
              <article class="st-row">
                <div class="st-row-inner">
                  <span class="st-no num">0${idx + 1}</span>
                  <div class="st-thumb">
                    <img src="${p.img}" alt="${en ? p.en : p.th}" width="120" height="120">
                  </div>
                  <div class="st-info">
                    <h4 class="st-title">${en ? p.en : p.th}</h4>
                    <span class="st-note num">${en ? p.noteEn : p.noteTh}</span>
                  </div>
                  <div class="st-right">
                    <span class="st-price num">${formatBaht(p.price)}</span>
                    <button type="button" class="af-add st-add" data-add="${idx}">${addLabel} <span class="st-arrow" aria-hidden="true">→</span></button>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function updateThemeCartCount(moodKey) {
    const el = document.getElementById('af-cart-count');
    if (!el) return;
    const count = cartByMood[moodKey] || 0;
    if (moodKey === 'luxe' || moodKey === 'boutique') el.textContent = `(${count})`;
    else if (moodKey === 'street') el.textContent = `[${count}]`;
    else el.textContent = String(count);
    el.classList.remove('is-bump');
    void el.offsetWidth;
    el.classList.add('is-bump');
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
      applyBrandOverrides(moodKey);
      renderCustomizerControls(moodKey);
      afUrl.textContent = `${t.slug}.risemart.shop`;
      afMoodTag.textContent = en ? t.tagEn : t.tagTh;
      afToast.classList.remove('is-open');

      afCanvas.innerHTML = `${buildThemeMarkup(moodKey, t, en, cartByMood[moodKey] || 0)}
        <footer class="af-shop-footer">
          <span>${en ? t.shopEn : t.shopTh} · ${en ? t.provEn : t.provTh}</span>
          <span>${en ? 'Direct PromptPay · Powered by Risemart' : 'พร้อมเพย์ตรงเข้าบัญชีร้าน · Powered by Risemart'}</span>
        </footer>`;
      if (afScroll) afScroll.scrollTop = 0;
      for (const el of afCanvas.querySelectorAll('[data-safe-text]')) {
        setSafeText(el, el.textContent);
      }
      requestAnimationFrame(syncDesktopScale);
    };

    if (animate && !reducedMotion) {
      afCanvas.classList.add('is-fade');
      setTimeout(() => { paint(); afCanvas.classList.remove('is-fade'); }, 140);
    } else {
      paint();
    }
  }

  for (const b of swatchBtns) b.addEventListener('click', () => renderAtelier(b.dataset.mood, true));
  for (const b of vpBtns) {
    b.addEventListener('click', () => {
      userPickedVp = true;
      applyViewportMode(b.dataset.vp);
    });
  }
  addEventListener('resize', () => {
    if (!userPickedVp) {
      const desired = innerWidth <= 820 ? 'mobile' : 'desktop';
      if (desired !== activeVp) applyViewportMode(desired);
    }
    syncDesktopScale();
  }, { passive: true });
  applyViewportMode(activeVp);

  acColors.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-color-idx]');
    if (!btn) return;
    colorIdxByMood[activeMood] = Number(btn.dataset.colorIdx);
    applyBrandOverrides(activeMood);
    renderCustomizerControls(activeMood);
  });

  acFonts.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-font-idx]');
    if (!btn) return;
    fontIdxByMood[activeMood] = Number(btn.dataset.fontIdx);
    applyBrandOverrides(activeMood);
    renderCustomizerControls(activeMood);
  });

  afCanvas.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      const t = THEMES[activeMood];
      const prod = t.products[Number(addBtn.dataset.add)];
      cartByMood[activeMood] = (cartByMood[activeMood] || 0) + 1;
      updateThemeCartCount(activeMood);
      showScopedToast(isEn()
        ? `Added ${prod.en} (${formatBaht(prod.price)})`
        : `เพิ่ม ${prod.th} (${formatBaht(prod.price)}) แล้ว`);
      return;
    }
    const cartBtn = e.target.closest('[data-cart-btn]');
    if (cartBtn) {
      const t = THEMES[activeMood];
      const count = cartByMood[activeMood] || 0;
      showScopedToast(isEn()
        ? `${count} items in ${t.shopEn} demo cart`
        : `ตะกร้าตัวอย่าง ${t.shopTh} มี ${count} ชิ้น`);
      return;
    }
    const scrollBtn = e.target.closest('[data-scroll-prods]');
    if (scrollBtn) {
      const target = afCanvas.querySelector('[data-prods]');
      if (target && afScroll) {
        afScroll.scrollTo({ top: Math.max(0, target.offsetTop - 8), behavior: reducedMotion ? 'instant' : 'smooth' });
      }
    }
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
