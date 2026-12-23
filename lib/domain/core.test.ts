import test from 'node:test';
import assert from 'node:assert/strict';
import { productRepository } from '../catalog/repository';
import {
  calculateCartPricing,
  filterAndSortProducts,
  formatCurrency,
  isValidEmail,
} from './pricing';
import { createDownloadToken, verifyDownloadToken } from './downloadToken';
import { CartObserverStore } from './cartStore';
import { dictionaries, normalizeLocale } from '../i18n/dictionaries';

test('catalog repository returns exactly 10 bilingual multimedia products', () => {
  const all = productRepository.getAll();
  assert.equal(all.length, 10);

  for (const product of all) {
    assert.ok(product.id);
    assert.ok(product.slug);
    assert.ok(product.priceCommercialCents > product.pricePersonalCents);
    assert.ok(product.i18n.en.title.length > 0);
    assert.ok(product.i18n.fr.title.length > 0);
    assert.ok(product.i18n.en.highlights.length >= 3);
    assert.ok(product.i18n.fr.highlights.length >= 3);
  }
});

test('pricing applies automatic 15% bundle discount when 2 or more kits are in cart', () => {
  const resolve = (id: string) => productRepository.getById(id);

  const single = calculateCartPricing([{ productId: 'ds-01', license: 'personal', quantity: 1 }], resolve);
  assert.equal(single.itemCount, 1);
  assert.equal(single.bundleDiscountCents, 0);
  assert.equal(single.totalCents, 2900);

  const bundle = calculateCartPricing(
    [
      { productId: 'ds-01', license: 'personal', quantity: 1 },
      { productId: 'ds-02', license: 'commercial', quantity: 1 },
    ],
    resolve
  );
  assert.equal(bundle.itemCount, 2);
  assert.equal(bundle.subtotalCents, 2900 + 6400);
  assert.equal(bundle.bundleDiscountRate, 0.15);
  assert.equal(bundle.bundleDiscountCents, Math.round(9300 * 0.15));
  assert.equal(bundle.totalCents, 9300 - Math.round(9300 * 0.15));
});

test('filter and sort works cleanly across English and French queries', () => {
  const all = productRepository.getAll();

  const videoOnly = filterAndSortProducts(all, {
    locale: 'en',
    category: 'video',
    query: '',
    sort: 'price-asc',
  });
  assert.ok(videoOnly.length >= 2);
  assert.ok(videoOnly[0].pricePersonalCents <= videoOnly[1].pricePersonalCents);

  const frenchSearch = filterAndSortProducts(all, {
    locale: 'fr',
    category: 'all',
    query: 'pique-nique',
    sort: 'featured',
  });
  assert.equal(frenchSearch.length, 1);
  assert.equal(frenchSearch[0].slug, 'sunday-picnic-memories');
});

test('email validation and locale normalization behave strictly', () => {
  assert.equal(isValidEmail('buyer@dailycious.studio'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail(''), false);
  assert.equal(normalizeLocale('fr-CA'), 'fr');
  assert.equal(normalizeLocale('en-US'), 'en');
  assert.equal(normalizeLocale(null), 'en');
  assert.ok(formatCurrency(2900, 'en').includes('29'));
  assert.ok(formatCurrency(2900, 'fr').includes('29'));
  assert.equal(dictionaries.en.docs.faqs.length, dictionaries.fr.docs.faqs.length);
});

test('HMAC download token verifies validly and rejects tampering or expiry', () => {
  const secret = 'test-secret-with-plenty-of-entropy-123456';
  const now = 1_700_000_000;
  const token = createDownloadToken(
    {
      orderId: 'ord_test_1',
      productId: 'ds-01',
      license: 'commercial',
      buyerEmail: 'guest@example.com',
      locale: 'fr',
      ttlSeconds: 3600,
      nowSeconds: now,
    },
    secret
  );

  const valid = verifyDownloadToken(token, secret, now + 60);
  assert.equal(valid.valid, true);
  if (valid.valid) {
    assert.equal(valid.payload.orderId, 'ord_test_1');
    assert.equal(valid.payload.locale, 'fr');
    assert.equal(valid.payload.license, 'commercial');
  }

  const expired = verifyDownloadToken(token, secret, now + 7200);
  assert.deepEqual(expired, { valid: false, reason: 'expired' });

  const tampered = `${token.slice(0, -2)}AA`;
  const invalid = verifyDownloadToken(tampered, secret, now + 60);
  assert.deepEqual(invalid, { valid: false, reason: 'invalid_signature' });

  const wrongSecret = verifyDownloadToken(token, 'another-secret-with-enough-length-9876', now + 60);
  assert.deepEqual(wrongSecret, { valid: false, reason: 'invalid_signature' });
});

test('CartObserverStore notifies listeners on add, update, remove, and clear', () => {
  const store = new CartObserverStore();
  let calls = 0;
  const unsub = store.subscribe(() => {
    calls += 1;
  });

  store.addItem('ds-01', 'personal');
  store.addItem('ds-01', 'personal');
  assert.equal(store.getItems().length, 1);
  assert.equal(store.getItems()[0].quantity, 2);

  store.updateQuantity('ds-01', 'personal', 1);
  assert.equal(store.getItems()[0].quantity, 1);

  store.removeItem('ds-01', 'personal');
  assert.equal(store.getItems().length, 0);

  store.addItem('ds-02', 'commercial');
  store.clear();
  assert.equal(store.getItems().length, 0);
  assert.equal(calls, 6);

  unsub();
  store.addItem('ds-03', 'personal');
  assert.equal(calls, 6);
});
