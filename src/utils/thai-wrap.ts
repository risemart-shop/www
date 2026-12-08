const THAI_COMPOUNDS = [
  'เว็บร้าน', 'หน้าร้าน', 'หลังร้าน', 'พร้อมเพย์', 'พร้อมส่ง', 'สต็อก', 'ออเดอร์', 'ลิงก์', 'สลิป', 'แจ้งเตือน',
  'ตะกร้า', 'ผู้ซื้อ', 'ผู้ขาย', 'บัญชีร้าน', 'สินค้า', 'ตัวอย่าง', 'คอลเลกชัน', 'เมล็ดโกโก้', 'ช็อกโกแลต',
  'คราฟต์', 'บูติก', 'มินิมอล', 'สตรีท', 'นุ่มนวล', 'ธรรมชาติ', 'หรูหรา', 'ทำมือ', 'เดสก์ท็อป', 'มือถือ',
  'แบรนด์', 'ทดลอง', 'เปิดร้าน', 'สมัครสมาชิก', 'อัตโนมัติ', 'ตรวจสอบ', 'จัดส่ง', 'ติดตาม', 'พัสดุ',
  'โปร่งใส', 'ชัดเจน', 'ครบวงจร', 'อิสระ', 'ยอดโอน', 'เศษสตางค์', 'คูเวอร์เจอร์', 'หน้าแรก', 'ผิวแพ้ง่าย',
  'เร็ว ๆ นี้', 'เร็ว\u00A0ๆ\u00A0นี้', '4 แหล่งปลูก', '4\u00A0แหล่งปลูก', 'LINE OA', 'LINE\u00A0OA',
  'Risemart', 'PromptPay', 'Pilot', 'PDPA', 'IG', 'Facebook', 'LINE',
];

const COMPOUND_RE = new RegExp(
  THAI_COMPOUNDS.slice()
    .sort((a, b) => b.length - a.length)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|'),
  'g',
);

const thaiSegmenter = typeof Intl !== 'undefined' && 'Segmenter' in Intl
  ? new Intl.Segmenter('th', { granularity: 'word' })
  : null;

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function segmentPlainThai(chunk: string): string {
  if (!thaiSegmenter || !/[\u0E00-\u0E7F]/.test(chunk)) {
    return escapeHtml(chunk);
  }

  const out: string[] = [];

  for (const { segment, isWordLike } of thaiSegmenter.segment(chunk)) {
    const escaped = escapeHtml(segment);

    if (isWordLike && /[\u0E00-\u0E7F]/.test(segment)) {
      out.push(`${escaped}<wbr>`);
    } else {
      out.push(escaped);
    }
  }

  return out.join('');
}

export function wrapThaiHtml(text: string): string {
  if (!text) return '';

  const parts: string[] = [];
  let cursor = 0;

  COMPOUND_RE.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = COMPOUND_RE.exec(text)) !== null) {
    if (match.index > cursor) {
      parts.push(segmentPlainThai(text.slice(cursor, match.index)));
    }

    const locked = escapeHtml(match[0]).replace(/ /g, '&nbsp;');
    parts.push(`<span class="nw">${locked}</span>`);
    cursor = match.index + match[0].length;
  }

  if (cursor < text.length) {
    parts.push(segmentPlainThai(text.slice(cursor)));
  }

  return parts.join('');
}
