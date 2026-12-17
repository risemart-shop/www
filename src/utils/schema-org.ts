import { FAQ_ITEMS, SEO_META } from '@/data/landing';
import { type Locale, SITE_URL, canonicalUrl } from '@/utils/i18n';

export function buildSchemaGraph(locale: Locale): Record<string, unknown> {
  const isEn = locale === 'en';
  const meta = SEO_META[locale];
  const pageUrl = canonicalUrl(locale);
  const orgId = `${SITE_URL}/#organization`;
  const siteId = `${SITE_URL}/#website`;
  const appId = `${SITE_URL}/#software`;

  const faqs = FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: isEn ? item.qEn : item.qTh,
    acceptedAnswer: {
      '@type': 'Answer',
      text: isEn ? item.aEn : item.aTh,
    },
  }));

  const howToSteps = isEn
    ? [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Open link and check out as guest',
          text: 'Buyers click your shop link from IG, Facebook, or LINE, pick product options with live stock, and place an order without creating an account.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: '15-minute atomic stock lock',
          text: 'Stock is reserved automatically for 15 minutes when an order is created and released if unpaid, preventing overselling the last item.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'PromptPay QR & 2-layer slip check',
          text: 'Risemart reads the transfer reference from the Mini-QR and uses Slip2Go to check the amount, recipient account, and duplicate slips. If the result is unclear, the shop reviews the slip in its dashboard.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Manage orders across 5 statuses',
          text: 'Manage orders and share a private tracking link with buyers. LINE OA alerts for new orders are planned for the Pilot.',
        },
      ]
    : [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'เปิดจากแชต สั่งได้เลยไม่ต้องสมัครสมาชิก',
          text: 'ลูกค้ากดลิงก์ร้านจาก IG, Facebook หรือ LINE เลือกตัวเลือกสินค้าที่เห็นสต็อกจริง และสั่งซื้อแบบ 1 ตะกร้าต่อ 1 ร้านได้ทันที',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'จองสต็อกอัตโนมัติ 15 นาที กันขายเกิน',
          text: 'ทันทีที่ลูกค้ากดสั่ง ระบบล็อกสต็อกไว้ให้ชั่วคราว 15 นาที และคืนสต็อกอัตโนมัติหากไม่โอน หมดปัญหาโอนชนชิ้นสุดท้าย',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'พร้อมเพย์ ตรวจสลิป 2 ชั้น',
          text: 'ระบบอ่านเลขอ้างอิงจาก Mini-QR แล้วตรวจยอดโอน บัญชีผู้รับ และสลิปซ้ำผ่าน Slip2Go ถ้ายืนยันผลไม่ได้ ระบบจะส่งให้ร้านตรวจในหลังร้าน',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'จัดการออเดอร์ 5 สถานะในหลังร้าน',
          text: 'จัดการออเดอร์และส่งลิงก์ติดตามพัสดุให้ลูกค้า รอบ Pilot วางแผนแจ้งเตือนออเดอร์ใหม่ผ่าน LINE OA',
        },
      ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: 'Risemart',
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/assets/risemart-symbol-navy-outline.svg`,
        },
        areaServed: { '@type': 'Country', name: 'Thailand' },
        knowsLanguage: ['th', 'en'],
      },
      {
        '@type': 'WebSite',
        '@id': siteId,
        url: SITE_URL,
        name: 'Risemart',
        inLanguage: isEn ? 'en-US' : 'th-TH',
        publisher: { '@id': orgId },
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: meta.title,
        description: meta.description,
        inLanguage: isEn ? 'en-US' : 'th-TH',
        isPartOf: { '@id': siteId },
        about: { '@id': appId },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': appId,
        name: 'Risemart',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: ['th', 'en'],
        url: pageUrl,
        image: `${SITE_URL}/assets/og.png`,
        description: meta.description,
        publisher: { '@id': orgId },
        featureList: isEn
          ? [
              'Custom .risemart.shop brand storefront URL',
              'Planned Pilot scope: 2–3 basic templates with shop logo and brand color',
              'Guest checkout with no account registration',
              '15-minute atomic stock hold',
              'PromptPay QR with satang matching and 2-layer slip check',
              '5-status back office and private order tracking, with LINE OA alerts planned for the Pilot',
              'Product discovery on Risemart Marketplace is planned for the Pilot',
            ]
          : [
              'ลิงก์เว็บร้านของแบรนด์เอง .risemart.shop',
              'แผนรอบ Pilot มีเทมเพลตพื้นฐาน 2–3 แบบ พร้อมใส่โลโก้และปรับสีแบรนด์',
              'ลูกค้าสั่งซื้อได้ทันทีโดยไม่ต้องสมัครสมาชิก',
              'จองสต็อกอัตโนมัติ 15 นาทีป้องกันการขายเกิน',
              'QR พร้อมเพย์พร้อมยอดเศษสตางค์และตรวจสลิป 2 ชั้น',
              'หลังร้าน 5 สถานะ พร้อมลิงก์ติดตามพัสดุและแผนแจ้งเตือนทาง LINE OA ในรอบ Pilot',
              'แผน Pilot มีหน้าค้นหาสินค้าบนตลาด Risemart',
            ],
      },
      {
        '@type': 'HowTo',
        name: isEn
          ? 'How Thai social-commerce orders work on Risemart'
          : 'ขั้นตอนการสั่งซื้อและตรวจสลิปพร้อมเพย์บน Risemart',
        step: howToSteps,
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs,
      },
    ],
  };
}
