import type { Locale } from '@/utils/i18n';

export const SEO_META: Record<Locale, { title: string; description: string; ogLocale: string; ogAltLocale: string }> = {
  th: {
    title: 'Risemart | มีเว็บร้านของตัวเอง ขายง่ายขึ้นตั้งแต่ลิงก์แรก',
    description:
      'เปิดเว็บร้านออนไลน์ของแบรนด์คุณเองที่ Risemart ดูตัวอย่างหน้าร้าน ส่งลิงก์เดียวจากแชต จองสต็อก 15 นาที รับชำระผ่านพร้อมเพย์ พร้อมตรวจสลิปในที่เดียว',
    ogLocale: 'th_TH',
    ogAltLocale: 'en_US',
  },
  en: {
    title: 'Risemart | Your own shop website, ready from the first link',
    description:
      'Launch your own brand storefront in Thailand on Risemart. Explore the storefront demos, share one link from IG, Facebook, or LINE, hold stock for 15 minutes, and receive PromptPayly with 2-layer slip verification.',
    ogLocale: 'en_US',
    ogAltLocale: 'th_TH',
  },
};

export const FAQ_ITEMS = [
  {
    qTh: 'ลูกค้าชำระผ่านพร้อมเพย์อย่างไร?',
    aTh: 'ลูกค้าสแกน QR พร้อมเพย์แล้วส่งสลิปจากหน้าออเดอร์ ระบบใช้ยอดที่มีเศษสตางค์เพื่อจับคู่สลิปกับออเดอร์ ร้านดูผลตรวจได้จากหลังร้าน',
    qEn: 'How do buyers pay via PromptPay?',
    aEn: 'Buyers scan the PromptPay QR code and submit the slip from the order page. Risemart uses the exact satang amount to match the slip to the order. Shops can see the result in their dashboard.',
  },
  {
    qTh: 'ถ้าสลิปโอนเงินไม่ชัดหรือยอดโอนขาดสตางค์ ระบบจะปฏิเสธลูกค้าทันทีหรือไม่?',
    aTh: 'ไม่ปฏิเสธอัตโนมัติ ระบบตรวจสลิปทำงาน 2 ชั้น ชั้นแรกตรวจ QR ธนาคาร ยอดโอน บัญชีรับเงิน และสลิปซ้ำ หากมีจุดไม่แน่ใจจะส่งเข้าสถานะรอตรวจสลิปในหลังร้านให้เจ้าของร้านกดยืนยันเองใน 1 คลิก',
    qEn: 'Does Risemart auto-reject blurry slips or satang mismatches?',
    aEn: 'No. Verification uses 2 layers: Layer 1 checks the Bank of Thailand Mini-QR, exact satang amount, receiver account, and duplicate slips. Uncertain slips route to Back Office for 1-click merchant review instead of auto-rejecting buyers.',
  },
  {
    qTh: 'ลูกค้าต้องสมัครสมาชิกก่อนสั่งซื้อจากลิงก์ใน IG หรือ LINE ไหม?',
    aTh: 'ไม่ต้องสมัครสมาชิก ลูกค้าเปิดลิงก์จากเบราว์เซอร์ใน IG, Facebook หรือ LINE เลือกสินค้าที่เห็นสต็อกจริง และสั่งซื้อแบบ 1 ตะกร้าต่อ 1 ร้านได้ทันที พร้อมจองสต็อกให้อัตโนมัติ 15 นาทีระหว่างโอน',
    qEn: 'Do buyers have to create an account before ordering?',
    aEn: 'No signup is required. Buyers open your store link inside IG, Facebook, or LINE, see live inventory, place a 1-cart-1-shop guest order, and receive an automatic 15-minute stock hold while paying.',
  },
  {
    qTh: 'ร้านปรับแต่งหน้าตาเว็บร้านของตัวเองได้มากแค่ไหน?',
    aTh: 'รอบ Pilot วางแผนให้เลือกจาก 2–3 เทมเพลตพื้นฐาน พร้อมใส่โลโก้และปรับสีแบรนด์ ส่วน 8 ธีมบนหน้านี้เป็นเดโมให้ลองดูรูปแบบหน้าร้าน',
    qEn: 'How much can a merchant customize their storefront?',
    aEn: 'The Pilot plan includes 2–3 basic templates, a shop logo, and a brand color. You can explore eight example themes in the demo on this page.',
  },
  {
    qTh: 'ตอนนี้ Risemart เปิดให้ใช้งานทั่วไปแล้วหรือยัง?',
    aTh: 'ขณะนี้ Risemart กำลังเตรียมเปิดรอบ Pilot สำหรับร้านค้ากลุ่มแรกในประเทศไทยเพื่อทดสอบการใช้งานและรับข้อเสนอแนะจริงก่อนเปิดให้สมัครใช้งานทั่วไป รายละเอียดรอบเปิดรับและแพ็กเกจจะประกาศให้ทราบเมื่อพร้อม',
    qEn: 'Is Risemart open for public registration yet?',
    aEn: 'Risemart is currently preparing its first Pilot cohort in Thailand to refine the storefront, PromptPay slip flow, and back office with early merchants before general public launch.',
  },
];
