const assert = require('node:assert/strict');
const { test } = require('node:test');
const model = require('../tour-search/results-model.js');
const widget = require('../tour-search/widget.js');

test('supports all 13 countries including China, Qatar, and Azerbaijan in widget and results model', () => {
  for (const [label, code] of [
    ['Китай', 'china'], ['Хайнань', 'china'], ['Xitoy', 'china'],
    ['Катар', 'qatar'], ['Азербайджан', 'azerbaijan'], ['Малайзия', 'malaysia'],
    ['Египет', 'egypt'], ['Мальдивы', 'maldives']
  ]) {
    const q = widget.makeQuery({ country: label, date: 'Даты гибкие', nights: '6–8 ночей', passengers: '2 взрослых' }, new Date('2026-12-14T10:00:00Z'));
    assert.equal(q.country, code);
    const params = model.searchParams(q, false);
    const parsed = model.readSearch(params);
    assert.equal(parsed.country, code);
    assert.equal(parsed.nightsFrom, 6);
    assert.equal(parsed.nightsTo, 8);
  }
});

test('parses single date, exact nights, and children ages cleanly', () => {
  const q = widget.makeQuery({
    country: 'Таиланд',
    date: '15 мая 2027',
    nights: '7 ночей',
    passengers: '2 взрослых + 1 ребёнок',
    childAges: [6]
  });
  assert.deepEqual(q, {
    country: 'thailand',
    dateFrom: '2027-05-15',
    dateTo: '2027-05-15',
    nightsFrom: 7,
    nightsTo: 7,
    adults: 2,
    children: [6]
  });
  assert.deepEqual(model.readSearch(model.searchParams(q)), q);
});

test('filters offers accurately when USD budget is converted to UZS', () => {
  const rate = 12200;
  const offers = [
    { hotel: 'Budget Hotel 4*', priceDisplay: '15 000 K UZS' }, // ~$1230
    { hotel: 'Luxury Hotel 5*', priceDisplay: '35 000 K UZS' }  // ~$2869
  ];
  const budgetUsd = 1500;
  const matched = model.selectOffers(offers, { budget: budgetUsd * rate, sort: 'price-asc' });
  assert.equal(matched.length, 1);
  assert.equal(matched[0].hotel, 'Budget Hotel 4*');
});

test('formats Uzbek date ranges with real month names instead of M01/M12', () => {
  assert.equal(model.dateRangeLabel('2027-01-10', '2027-01-20', 'uz-UZ'), '10–20 yan 2027');
  assert.equal(model.dateRangeLabel('2026-12-28', '2027-01-05', 'uz-UZ'), '28 dek 2026 – 5 yan 2027');
  assert.equal(model.dateRangeLabel('2027-05-15', '2027-05-15', 'uz-UZ'), '15 may 2027');
});

test('resort-catalog.json covers all 13 countries in results-model.js', () => {
  const catalog = require('../tour-search/resort-catalog.json');
  for (const code of Object.keys(model.countries)) {
    assert.ok(Array.isArray(catalog.countries[code]) && catalog.countries[code].length > 0, `Missing resorts for ${code}`);
    assert.ok(Array.isArray(catalog.popular[code]) && catalog.popular[code].length > 0, `Missing popular resorts for ${code}`);
  }
});
