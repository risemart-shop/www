export type MoodKey = 'luxe' | 'boutique' | 'minimal' | 'soft' | 'nature' | 'craft' | 'pop' | 'street';

export type ThemeProduct = {
  img: string;
  pos?: string;
  noteTh: string;
  noteEn: string;
  th: string;
  en: string;
  price: number;
};

export type ThemeConfig = {
  tagTh: string;
  tagEn: string;
  slug: string;
  shopTh: string;
  shopEn: string;
  subTh: string;
  subEn: string;
  eyebrowTh: string;
  eyebrowEn: string;
  headlineTh: string;
  headlineEn: string;
  bioTh: string;
  bioEn: string;
  ctaTh: string;
  ctaEn: string;
  provTh: string;
  provEn: string;
  mark: string;
  cover: string;
  coverPos?: string;
  polaroidTh?: string;
  polaroidEn?: string;
  swatches: { hex: string; on: string; th: string; en: string }[];
  fonts: { key: string; th: string; en: string; css: string; weight: number }[];
  products: ThemeProduct[];
};

export const THEMES: Record<MoodKey, ThemeConfig> = {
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
    mark: 'kadkokoa-1',
    cover: 'kadkokoa-9',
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
      { img: 'kadkokoa-1', noteTh: 'กล่อง 9 ชิ้น · สตูดิโอกรุงเทพฯ', noteEn: '9 pieces · Bangkok studio', th: 'Chocolate Bonbons (9 ชิ้น)', en: 'Chocolate Bonbons (9 pcs)', price: 590 },
      { img: 'kadkokoa-8', noteTh: 'รวมรสท้องถิ่นไทย 16 ชิ้น', noteEn: '16 Thai origin squares', th: 'Thai Flavours Napolitains', en: 'Thai Flavours Napolitains', price: 380 },
      { img: 'kadkokoa-0', noteTh: 'แมคคาเดเมียเคลือบโกโก้ 130g', noteEn: 'Cacao-coated macadamia 130g', th: 'Chocolate-Coated Macadamia', en: 'Chocolate-Coated Macadamia', price: 380 },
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
    mark: 'pipatchara-6',
    cover: 'pipatchara-6',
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
      { img: 'pipatchara-7', noteTh: 'Infinitude · วัสดุรีไซเคิลประกอบมือ', noteEn: 'Infinitude · Hand-linked upcycled', th: 'Infinitude Party Bag (Copper)', en: 'Infinitude Party Bag (Copper)', price: 22900 },
      { img: 'pipatchara-4', noteTh: 'Infinitude · สีขาวมุก', noteEn: 'Infinitude · Pearl white', th: 'Infinitude Party Bag (White)', en: 'Infinitude Party Bag (White)', price: 22900 },
      { img: 'pipatchara-5', noteTh: 'งานถักมาคราเม่ · กรุงเทพฯ', noteEn: 'Hand-knotted macrame · BKK', th: 'Sama Box Bag (Painted)', en: 'Sama Box Bag (Painted)', price: 22900 },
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
    mark: 'copenn-0',
    cover: 'copenn-1',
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
      { img: 'copenn-oil', noteTh: 'ออยล์บำรุงผิวกลิ่นสดชื่น 210 ml', noteEn: 'Hydrating body oil · 210 ml', th: 'COIL Hydrating Body Oil', en: 'COIL Hydrating Body Oil', price: 1300 },
      { img: 'copenn-parfum', noteTh: 'น้ำหอมกลิ่นไม้และเครื่องเทศ 12 ml', noteEn: 'Eau de parfum · 12 ml', th: 'Past Motif Eau de Parfum', en: 'Past Motif Eau de Parfum', price: 1200 },
      { img: 'copenn-incense', noteTh: 'แท่นจุดธูปสเตนเลสทรงสถาปัตย์', noteEn: 'Stainless steel incense holder', th: 'Horizontal Incense Holder', en: 'Horizontal Incense Holder', price: 4500 },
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
    mark: 'herhyness-0',
    cover: 'herhyness-blush',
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
      { img: 'herhyness-0', noteTh: 'เซรั่มเติมความชุ่มชื้น 30 ml', noteEn: 'Barrier renewal serum · 30 ml', th: 'Hydra Glow Skin Booster', en: 'Hydra Glow Skin Booster', price: 1070 },
      { img: 'herhyness-peptide', noteTh: 'เซรั่มเปปไทด์ลดริ้วรอย 30 ml', noteEn: 'Smart peptide serum · 30 ml', th: 'Smart Peptide Longevity Serum', en: 'Smart Peptide Longevity Serum', price: 1420 },
      { img: 'herhyness-water', noteTh: 'น้ำตบปรับสมดุลผิว 100 ml', noteEn: 'Royal jelly balancing essence · 100 ml', th: 'Royale+ Rebalancing Water', en: 'Royale+ Rebalancing Water', price: 650 },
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
    mark: 'akhaama-0',
    cover: 'akhaama-1',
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
      { img: 'akhaama-0', noteTh: 'โพรเซสฮันนี · คั่วอ่อน', noteEn: 'Honey process · Light roast', th: 'Ader Sunda Honey', en: 'Ader Sunda Honey', price: 400 },
      { img: 'akhaama-2', noteTh: 'เนเชอรัล · ขนาด 1 กก.', noteEn: 'Natural process · 1 kg bag', th: 'Candy Crash 1 kg', en: 'Candy Crash 1 kg', price: 1000 },
      { img: 'akhaama-4', noteTh: 'ชาใบเอิร์ลเกรย์ดอยสูง', noteEn: 'Highland Earl Grey tea', th: 'Earl Grey Tea ชาเอิร์ลเกรย์', en: 'Akha Ama Earl Grey Tea', price: 250 },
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
    mark: 'kadkokoa-2',
    cover: 'kadkokoa-2',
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
      { img: 'kadkokoa-5', noteTh: 'ไวต์ช็อกโกแลต 36% · 250g', noteEn: '36% white couverture · 250g', th: 'Kaimook 36% Couverture', en: 'Kaimook 36% Couverture', price: 515 },
      { img: 'kadkokoa-6', noteTh: 'มิลก์ช็อกโกแลต 40% · 250g', noteEn: '40% milk couverture · 250g', th: '40% Milk Couverture', en: '40% Milk Couverture', price: 430 },
      { img: 'kadkokoa-7', noteTh: 'ดาร์กช็อกโกแลต 70% · 250g', noteEn: '70% dark couverture · 250g', th: 'Rattikarn 70% Dark', en: 'Rattikarn 70% Dark', price: 430 },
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
    mark: 'lookbook-1',
    cover: 'lookbook-3',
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
      { img: 'lookbook-2', pos: '50% 14%', noteTh: 'ผ้าถักนุ่ม ใส่สบายทุกวัน', noteEn: 'Soft everyday striped knit', th: 'Striped Knit Polo Top', en: 'Striped Knit Polo Top', price: 1590 },
      { img: 'lookbook-1', pos: '50% 6%', noteTh: 'ทรงครอปแมตช์ง่าย', noteEn: 'Signature boxy crop top', th: 'Estelle Top', en: 'Estelle Top', price: 1450 },
      { img: 'lookbook-4', pos: '50% 16%', noteTh: 'คาร์ดิแกนกระดุมหน้า', noteEn: 'Lightweight knit cardigan', th: 'Jennie Cardigan', en: 'Jennie Cardigan', price: 1890 },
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
    mark: 'rubberkiller-0',
    cover: 'rubberkiller-0',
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
      { img: 'rubberkiller-4', noteTh: 'JERSEY // MESH BREATHABLE', noteEn: 'JERSEY // MESH BREATHABLE', th: 'RK Longsleeve Jersey', en: 'RK Longsleeve Jersey', price: 1580 },
      { img: 'rubberkiller-2', noteTh: 'HEAVYWEIGHT TEE // 240 GSM', noteEn: 'HEAVYWEIGHT TEE // 240 GSM', th: 'RK Skeleton Rider Tee', en: 'RK Skeleton Rider Tee', price: 950 },
      { img: 'rubberkiller-3', noteTh: 'WATERPROOF TECHWEAR // CNX', noteEn: 'WATERPROOF TECHWEAR // CNX', th: 'RK Stormy Poncho', en: 'RK Stormy Poncho', price: 890 },
    ],
  },
};

export const MARKET = [
  { cat: 'chocolate', img: 'kadkokoa-1', th: 'Chocolate Bonbons (9 ชิ้น)', en: 'Chocolate Bonbons (9 pcs)', shop: 'Kad Kokoa', provTh: 'กรุงเทพฯ', provEn: 'Bangkok', price: 590 },
  { cat: 'fashion', img: 'lookbook-1', pos: '50% 6%', th: 'Estelle Top', en: 'Estelle Top', shop: 'LOOKBOOKLOOKBOOK', provTh: 'กรุงเทพฯ', provEn: 'Bangkok', price: 1450 },
  { cat: 'beauty', img: 'copenn-0', th: 'Portable Scent Keychain', en: 'Portable Scent Keychain', shop: 'Copenn.', provTh: 'กรุงเทพฯ', provEn: 'Bangkok', price: 750 },
  { cat: 'fashion', img: 'pipatchara-7', th: 'Infinitude Party Bag (Copper)', en: 'Infinitude Party Bag (Copper)', shop: 'PIPATCHARA', provTh: 'กรุงเทพฯ', provEn: 'Bangkok', price: 22900 },
  { cat: 'chocolate', img: 'kadkokoa-8', th: 'Thai Flavours Napolitains (16 ชิ้น)', en: 'Thai Flavours Napolitains (16 pcs)', shop: 'Kad Kokoa', provTh: 'กรุงเทพฯ', provEn: 'Bangkok', price: 380 },
  { cat: 'beauty', img: 'herhyness-0', th: 'Hydra Glow Skin Booster Serum', en: 'Hydra Glow Skin Booster Serum', shop: 'Her Hyness', provTh: 'กรุงเทพฯ', provEn: 'Bangkok', price: 1070 },
];

export const ORDERS = [
  { status: 'ship', id: '#RM-24058', img: 'kadkokoa-1', th: 'Chocolate Bonbons (9 ชิ้น) × 1', en: 'Chocolate Bonbons (9 pcs) × 1', metaTh: 'คุณพ*** · ตรวจสลิปแล้ว · กรุงเทพฯ', metaEn: 'K. P*** · Slip verified · Bangkok', badgeTh: 'ต้องจัดส่ง', badgeEn: 'To ship', price: 590 },
  { status: 'review', id: '#RM-24057', img: 'kadkokoa-8', th: 'Thai Flavours Napolitains × 2', en: 'Thai Flavours Napolitains × 2', metaTh: 'คุณน*** · รอร้านยืนยันสลิป · เชียงใหม่', metaEn: 'K. N*** · Shop confirm needed · Chiang Mai', badgeTh: 'รอตรวจสลิป', badgeEn: 'Slip review', price: 760 },
  { status: 'unpaid', id: '#RM-24056', img: 'kadkokoa-0', th: 'Chocolate-Coated Macadamia × 1', en: 'Chocolate-Coated Macadamia × 1', metaTh: 'คุณก*** · ล็อกสต็อกเหลือ 12 นาที · นนทบุรี', metaEn: 'K. K*** · Stock held 12m · Nonthaburi', badgeTh: 'รอจ่าย', badgeEn: 'Unpaid', price: 380 },
  { status: 'done', id: '#RM-24055', img: 'kadkokoa-2', th: 'Single-Origin Cacao Bar × 2', en: 'Single-Origin Cacao Bar × 2', metaTh: 'คุณม*** · ส่งเลขพัสดุแล้ว · ภูเก็ต', metaEn: 'K. M*** · Tracking sent · Phuket', badgeTh: 'ส่งแล้ว', badgeEn: 'Shipped', price: 520 },
  { status: 'cancel', id: '#RM-24054', img: 'kadkokoa-7', th: 'Rattikarn 70% Dark Couverture × 1', en: 'Rattikarn 70% Dark Couverture × 1', metaTh: 'คุณอ*** · หมดเวลา 15 นาที คืนสต็อกแล้ว · ขอนแก่น', metaEn: 'K. A*** · 15m expired, stock released · Khon Kaen', badgeTh: 'ยกเลิก', badgeEn: 'Cancelled', price: 430 },
];
