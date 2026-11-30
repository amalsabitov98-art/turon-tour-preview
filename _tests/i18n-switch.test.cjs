const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../i18n-switch.js'), 'utf8');

function switchLanguage(url, language) {
  let address = new URL(url, 'https://example.test');
  const location = {
    get pathname() { return address.pathname; },
    get search() { return address.search; },
    get hash() { return address.hash; },
    set href(value) { address = new URL(value, address); },
  };
  let click;
  const button = {
    classList: { contains: name => language === 'ru' && name === 'js-uz' },
    closest: selector => selector === '.lang' ? {} : null,
    textContent: language === 'ru' ? 'UZ' : 'RU',
  };
  const document = {
    documentElement: { lang: language },
    addEventListener(type, listener) { if (type === 'click') click = listener; },
    querySelector: selector => selector === '.lang' ? {} : null,
    querySelectorAll: () => [],
  };
  vm.runInNewContext(source, { document, location, URL });
  click({
    target: { closest: selector => selector === 'button' ? button : null },
    stopImmediatePropagation() {},
    preventDefault() {},
  });
  return location.pathname + location.search + location.hash;
}

test('switches languages from an extensionless visa page and keeps its selection', () => {
  assert.equal(switchLanguage('/visas?direction=schengen#quiz', 'ru'), '/visas-uz.html?direction=schengen#quiz');
  assert.equal(switchLanguage('/visas-uz?direction=schengen#quiz', 'uz'), '/visas.html?direction=schengen#quiz');
});

test('switches languages on an extensionless blog article under a site prefix', () => {
  assert.equal(switchLanguage('/demo/blog/shengen-viza-uz#steps', 'uz'), '/demo/blog/shengen-viza.html#steps');
});

test('keeps explicit HTML links and the blog directory working', () => {
  assert.equal(switchLanguage('/blog/', 'ru'), '/blog/index-uz.html');
  assert.equal(switchLanguage('/terms-uz.html', 'uz'), '/terms.html');
});
