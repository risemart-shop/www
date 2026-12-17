import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const origin = 'https://risemart.shop';
const slugs = [
  'create-online-store',
  'storefront-examples',
  'promptpay-checkout',
  'online-store-cost',
  'shop-link-from-social',
];
const read = (path) => readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8');
const html = (path) => read(`${path.slice(1)}index.html`);

test('landing pages offer a real link to the other language', () => {
  for (const [locale, other] of [['th', 'en'], ['en', 'th']]) {
    const document = html(`/${locale}/`);
    for (const control of ['lang-toggle', 'lang-mobile-link']) {
      const link = new RegExp(`<a\\b(?=[^>]*${control})(?=[^>]*href="/${other}/")[^>]*>`);
      assert.ok(link.test(document), `${locale}: missing ${control} link to ${other}`);
    }
  }
});

test('each guide is discoverable and points to its equivalent translation', () => {
  const sitemap = read('sitemap-0.xml');
  const llms = read('llms.txt');
  for (const slug of slugs) {
    const th = `/th/guides/${slug}/`;
    const en = `/en/guides/${slug}/`;
    for (const [locale, path, other] of [['th', th, en], ['en', en, th]]) {
      const document = html(path);
      assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`), path);
      assert.ok(llms.includes(`(${origin}${path})`), path);
      assert.ok(html(`/${locale}/`).includes(`href="${path}"`), path);
      assert.ok(document.includes(`<html lang="${locale}"`), path);
      assert.ok(document.includes(`rel="canonical" href="${origin}${path}"`), path);
      assert.ok(document.includes(`hreflang="th" href="${origin}${th}"`), path);
      assert.ok(document.includes(`hreflang="en" href="${origin}${en}"`), path);
      assert.ok(document.includes(`<a href="${other}"`), path);
    }
  }
});

for (const locale of ['th', 'en']) {
  test(`${locale}: example guides show storefront layouts and a worked budget`, () => {
    const examples = html(`/${locale}/guides/storefront-examples/`);
    assert.equal([...examples.matchAll(/class="storefront-example"/g)].length, 2);
    const cost = html(`/${locale}/guides/online-store-cost/`);
    assert.ok(cost.includes('7,800'));
    assert.ok(cost.includes(locale === 'th' ? 'ตัวเลขสมมติ' : 'hypothetical'));
  });
}
