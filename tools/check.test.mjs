// node --test tools/check.test.mjs: check.mjs passes a clean two-language site, and finds each of five planted faults by its rule,
// alone and all together, and each other rule's own faults.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { check, pick, readmeSection, figures } from './check.mjs';

const B = 'https://polkumap.com';
const facts = { _note: '', lakes: { value: 1900 }, days: { value: 10 } };
const features = { sections: [], cards: [] };
const credits = { licences: {}, rows: [{ en: 'Maps', fi: 'Kartat', sources: [{ name: '© OSM', url: 'https://osm.example/', licence: 'ODbL' }, { name: 'Esri', fi: 'Esrin' }] }] };
const entry = { sports: ['mtb', 'paddle'], layers: ['depthAreas', 'fairways'] };
const creditsList = (lang) => `<div data-credits><h3>${lang === 'fi' ? 'Kartat' : 'Maps'}</h3><ul><li><a href="https://osm.example/">© OSM</a>, <a href="https://odbl.example/">ODbL</a></li><li>${lang === 'fi' ? 'Esrin' : 'Esri'}</li></ul></div>`;

function page({ lang, url, other, otherLang, h1 = '<h1><a href="https://polkumap.com/">Polku</a></h1>', body = '', foot = '<a href="https://polkumap.com/">Polku (polkumap.com)</a> is free.', noSwitch = false, noFeatures = false, list = creditsList(lang), layout = '' }) {
  return `<!doctype html><html lang="${lang}"><head><title>Polku</title>
<link rel="canonical" href="${B}${url}">
<link rel="alternate" hreflang="${lang}" href="${B}${url}">
${other ? `<link rel="alternate" hreflang="${otherLang}" href="${B}${other}">` : ''}
<link rel="alternate" hreflang="x-default" href="${B}/about/">
${noFeatures ? '' : '<script type="application/ld+json">{"featureList":[]}</script>'}
<script src="/_p/pages.js" defer></script></head>
<body><main${layout ? ` data-layout="${layout}"` : ''}>${h1}<a href="${lang === 'fi' ? '/?lang=fi' : '/'}">Open the map</a>${other && !noSwitch ? `<a href="${other}" hreflang="${otherLang}">${otherLang}</a>` : ''}
<section data-figures><b>${lang === 'fi' ? '1 900' : '1,900'}</b> lakes, <b>10</b></section>
<img src="/_p/shot.webp" width="10" height="10" alt="A map">${list}${body}</main><footer><span>${foot}</span></footer></body></html>`;
}
const pages = {
  '/about/index.html': { lang: 'en', url: '/about/', other: '/fi/', otherLang: 'fi' },
  '/fi/index.html': { lang: 'fi', url: '/fi/', other: '/about/', otherLang: 'en' },
  '/en/changelog/index.html': { lang: 'en', url: '/en/changelog/', body: '<div class="prose" data-slot="whats-new"></div>' },
  '/fi/muutosloki/index.html': { lang: 'fi', url: '/fi/muutosloki/', body: '<div data-slot="whats-new"></div>' },
};
const sitemap = (entries) => `<urlset>${entries.map(([loc, alts]) => `<url><loc>${B}${loc}</loc>${alts.map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${B}${h}"/>`).join('')}</url>`).join('')}</urlset>`;

/** A built site in a temp folder: the clean one, with `faults` changing a page's options or adding files. */
function site(faults = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'pages-'));
  const put = (f, body) => { mkdirSync(dirname(join(dir, f)), { recursive: true }); writeFileSync(join(dir, f), body); };
  put('data/facts.json', JSON.stringify(facts));
  put('data/features.json', JSON.stringify(faults.features ?? features));
  put('README.md', faults.readme ?? `# Polkumap\n\n${readmeSection(features, facts)}\n`);
  put('data/credits.json', JSON.stringify(credits));
  put('data/entry.json', JSON.stringify(entry));
  const site = join(dir, 'public');
  for (const [f, p] of Object.entries(pages)) put(join('public', f), page({ ...p, ...(faults[f] || {}) }));
  const alts = (p) => [[p.lang, p.url], ...(p.other ? [[p.otherLang, p.other]] : []), ['x-default', '/about/']];
  put('public/_p/sitemap.xml', sitemap(Object.values(pages).map((p, i) => [p.url, alts({ ...p, ...(faults[Object.keys(pages)[i]] || {}) })])));
  put('public/_p/pages.js', '"use strict";');
  put('public/_p/redirects.txt', faults.redirects ?? '/en/ /about/ 301\n/fi/about /fi/ 301\n');
  put('public/_p/shot.webp', Buffer.alloc(faults.bigImage ? 300 * 1024 : 2 * 1024));
  return { site, data: join(dir, 'data') };
}
const rules = (s) => [...new Set(check(s.site, { data: s.data }).map((f) => f.rule))].sort();

const FAULTS = {
  hreflang: { '/fi/index.html': { other: null } }, // the Finnish page drops its pair: English names it, it doesn't name English back
  'one-h1': { '/about/index.html': { h1: '<h1>Polku</h1><h1>Again</h1>' } },
  private: { '/about/index.html': { body: '<a href="https://example.github.io/plan">plan</a>' } },
  numbers: { '/about/index.html': { body: '<section data-figures><b>37</b> services</section>' } },
  image: { bigImage: true },
};

test('the clean fixture passes every check', () => {
  const s = site();
  assert.deepEqual([...check(s.site, { data: s.data })], []);
});

for (const [rule, fault] of Object.entries(FAULTS)) {
  test(`a planted fault fails ${rule}`, () => {
    assert.ok(rules(site(fault)).includes(rule), rules(site(fault)).join());
  });
}

test('a claim without its proof or its two lines fails claims, and a README that isn\'t made from data/features.json fails readme', () => {
  const found = (f) => rules(site(f)).filter((r) => r !== 'json-ld'); // the fixture's pages list no features
  const water = (item) => ({ sections: [{ proof: { readme: 'Water routes', anchor: 'over water' }, en: { name: 'Water', line: 'Over water.' }, items: [item] }], cards: [] });
  const good = water({ en: { sell: 'Waves', exact: 'Waves {days} days ahead' }, fi: { sell: 'Aallot', exact: 'Aallot {days} päivää eteenpäin' }, proof: { readme: 'Water routes', anchor: 'Wave estimates' } });
  assert.match(readmeSection(good, facts), /^- \*\*Waves\.\*\* Waves 10 days ahead$/m);
  assert.deepEqual(found({ features: good, readme: readmeSection(good, facts) }), []);
  assert.deepEqual(found({ features: good }), ['readme']);
  assert.deepEqual(found({ features: water({ ...good.sections[0].items[0], proof: { readme: 'Water routes', anchor: 'a/b.md' } }), readme: readmeSection(good, facts) }), ['claims']);
  assert.deepEqual(found({ features: water({ ...good.sections[0].items[0], fi: { sell: 'Aallot' } }), readme: readmeSection(good, facts) }), ['claims']);
  assert.deepEqual(found({ features: water({ en: good.sections[0].items[0].en, proof: good.sections[0].items[0].proof }), readme: readmeSection(good, facts) }), ['claims']);
});

test('all five faults together fail all five rules', () => {
  const all = { bigImage: true, '/fi/index.html': { other: null }, '/about/index.html': {
    h1: '<h1>Polku</h1><h1>Again</h1>',
    body: '<a href="https://example.github.io/plan">plan</a><section data-figures><b>37</b> services</section>',
  } };
  const found = rules(site(all));
  for (const rule of Object.keys(FAULTS)) assert.ok(found.includes(rule), `${rule} not found in ${found.join()}`);
});

test('a guide whose device has no steps fails json-ld', () => {
  assert.ok(rules(site({ '/about/index.html': { body: '<aside data-device></aside>' } })).includes('json-ld'));
});

test('a front page (its tally) without a featureList fails json-ld; another page with figures needs none', () => {
  assert.ok(rules(site({ '/about/index.html': { noFeatures: true, body: '<ul class="tally"></ul>' } })).includes('json-ld'));
  assert.deepEqual([...check(site({ '/about/index.html': { noFeatures: true } }).site, { data: site().data })], []);
});

test('an event handler, a javascript: link or a link to a page that isn\'t built fails', () => {
  assert.ok(rules(site({ '/about/index.html': { body: '<button onclick="go()">Go</button>' } })).includes('inline'));
  assert.ok(rules(site({ '/about/index.html': { body: '<a href="javascript:go()">Go</a>' } })).includes('inline'));
  assert.ok(rules(site({ '/about/index.html': { body: '<a href="/route/abc">A route</a>' } })).includes('open-link'));
});

test('editorial mentions may be unlinked; the footer still identifies Polku with its map', () => {
  const lede = (s) => `<h1>Plan a route</h1><p class="lede">${s}</p>`;
  assert.ok(!rules(site({ '/about/index.html': { h1: '<h1>About Polku</h1>' } })).includes('name'));
  assert.ok(!rules(site({ '/fi/index.html': { h1: lede('Kun vedät, Polku laskee. <a href="https://polkumap.com/">Polku</a>') } })).includes('name'));
  assert.ok(rules(site({ '/about/index.html': { foot: 'Polku (polkumap.com) is free.' } })).includes('name'));
});

test('a language link to another page than the translation, or none, fails switch; an outside source with hreflang passes', () => {
  assert.ok(rules(site({ '/fi/index.html': { body: '<a href="/fi/" hreflang="en">In English</a>' } })).includes('switch'));
  assert.ok(rules(site({ '/fi/index.html': { noSwitch: true } })).includes('switch'));
  assert.deepEqual([...check(site({ '/fi/index.html': { body: '<a href="https://polkumap.com/about/#top" hreflang="en">x</a><a href="https://example.com/" hreflang="en">source</a>' } }).site, { data: site().data })], []);
});

test('a credits page that leaves a source, its link or its licence out, or whose translation lists none, fails credits', () => {
  assert.ok(rules(site({ '/fi/index.html': { list: '<div data-credits><h3>Kartat</h3><a href="https://osm.example/">© OSM</a></div>' } })).includes('credits'));
  assert.ok(rules(site({ '/about/index.html': { list: '<div data-credits><h3>Maps</h3>© OSM Esri</div>' } })).includes('credits'));
  assert.ok(rules(site({ '/about/index.html': { list: '<div data-credits><h3>Maps</h3><a href="https://osm.example/">© OSM</a> Esri</div>' } })).includes('credits'));
  assert.ok(rules(site({ '/fi/index.html': { list: '' } })).includes('credits'));
  assert.ok(rules(site({ '/fi/index.html': { list: '' }, '/about/index.html': { list: '' } })).includes('credits'));
});

test('the Canadian weather data licence is the one github.io page a page may link to', () => {
  assert.ok(!rules(site({ '/about/index.html': { body: '<a href="https://eccc-msc.github.io/open-data/en/licence/">licence</a>' } })).includes('private'));
});

test('an empty link fails open-link', () => {
  assert.ok(rules(site({ '/about/index.html': { body: '<a href="">MTB</a>' } })).includes('open-link'));
});

test('a redirect to a page that isn\'t built, from a built page or the map\'s path, or no list at all fails redirects', () => {
  for (const r of ['/en/ /gone/ 301\n', '/fi/ /about/ 301\n', '/js/ /about/ 301\n', '/ /about/ 301\n', '/en/ /about/ 302\n']) assert.deepEqual(rules(site({ redirects: r })), ['redirects'], r);
  assert.deepEqual(rules(site({ redirects: '' })), []);
});

test('the size a phone picks reads rem and min-width', () => {
  const t = '<img srcset="a.webp 480w, b.webp 960w" sizes="(min-width: 60rem) 40rem, (max-width: 30rem) 50vw, 100vw">';
  assert.equal(pick(t, { width: 400, dpr: 1, rem: 16 }), 'a.webp'); // max-width 30rem = 480px applies: 200px
  assert.equal(pick(t, { width: 1000, dpr: 1, rem: 16 }), 'b.webp'); // min-width applies: 640px
});

test('What\'s new without its one empty slot, or a slot on another page, fails slot', () => {
  assert.ok(rules(site({ '/en/changelog/index.html': { body: '' } })).includes('slot'));
  assert.ok(rules(site({ '/en/changelog/index.html': { body: '<div data-slot="whats-new"></div><div data-slot="whats-new"></div>' } })).includes('slot'));
  assert.ok(rules(site({ '/en/changelog/index.html': { body: '<div data-slot="whats-new"><h2>2026-12-10</h2></div>' } })).includes('slot'));
  assert.ok(rules(site({ '/about/index.html': { body: '<div data-slot="whats-new"></div>' } })).includes('slot'));
});

test('a link into the map in another language than its page, or none from a Finnish page, fails entry', () => {
  assert.ok(rules(site({ '/fi/index.html': { body: '<a href="/?sport=mtb">Avaa kartta</a>' } })).includes('entry'));
  assert.ok(rules(site({ '/about/index.html': { body: '<a href="/?lang=fi">Open the map</a>' } })).includes('entry'));
  assert.deepEqual([...check(site({ '/about/index.html': { body: '<a href="/?lang=en">x</a>' }, '/fi/index.html': { body: '<a href="/?v=1&amp;r=abc&amp;lang=fi">x</a>' } }).site, { data: site().data })], []);
});

test('an unknown sport or layer, a key twice or a view that isn\'t #zoom/lat/lon[/bearing/pitch] fails entry; a good one passes', () => {
  for (const href of ['/?sport=kayak', '/?layers=depthAreas,depth', '/?sport=mtb&amp;sport=paddle', '/?sport=paddle#helsinki', '/?sport=paddle#11/61.0', '/?sport=mtb#15/62.2/25.6/330/60', '/?sport=mtb#15/62.2/25.6/30'])
    assert.deepEqual(rules(site({ '/about/index.html': { body: `<a href="${href}">x</a>` } })), ['entry'], href);
  assert.deepEqual(rules(site({ '/about/index.html': { body: '<a href="/?sport=paddle&amp;layers=depthAreas,fairways#11/61.0/25.6">x</a>' } })), []);
  assert.deepEqual(rules(site({ '/about/index.html': { body: '<a href="/?sport=mtb#15/62.258/25.69/-30/60">x</a>' } })), []);
});

test('a link meant for the map that opens a front page instead (/fi/?…) fails entry', () => {
  assert.ok(rules(site({ '/fi/index.html': { body: '<a href="/fi/?sport=mtb&amp;lang=fi">x</a>' } })).includes('entry'));
});

test('a sport page or a guide whose link into the map opens no sport (nor a shared route) fails entry', () => {
  assert.ok(rules(site({ '/about/index.html': { layout: 'sport' } })).includes('entry'));
  assert.ok(rules(site({ '/fi/index.html': { layout: 'guide' } })).includes('entry'));
  assert.deepEqual(rules(site({ '/about/index.html': { layout: 'front' } })), []);
});

test('a screenshot (in a .screen or .shot) that isn\'t a link into the map fails entry', () => {
  const img = '<img src="/_p/shot.webp" width="10" height="10" alt="A map">';
  assert.ok(rules(site({ '/about/index.html': { body: `<div class="shot">${img}</div>` } })).includes('entry'));
  assert.ok(rules(site({ '/about/index.html': { body: `<figure class="shot">${img}</figure>` } })).includes('entry'));
  assert.deepEqual(rules(site({ '/about/index.html': { body: `<div class="screen"><a class="shot-open" href="/">${img}</a></div>` } })), []);
});

test('a phone’s name isn’t a figure, a number beside it is', () => {
  assert.deepEqual(figures('<section data-figures><p>9–17 ms, Galaxy S26, 2026-12-09, 1,1 Mt</p></section>', 'fi'), [1.1, 9, 17]);
});

test('a number\'s key left on the page instead of its number fails numbers', () => {
  assert.deepEqual(rules(site({ '/about/index.html': { body: '<h3>Warnings from {warning_countries} countries</h3>' } })), ['numbers']);
  assert.deepEqual(rules(site({ '/about/index.html': { body: '<h3>Warnings from 9 countries</h3>' } })), []);
});

test('a heading\'s word too long for a phone fails long-word, unless it can break at a soft hyphen', () => {
  const h1 = (s) => ({ '/about/index.html': { h1: `<h1>${s}<span>.</span></h1>` } });
  assert.deepEqual(rules(site(h1('Maastopyöräilykartta ja reitit'))), ['long-word']);
  for (const s of ['Maastopyöräily\u00adkartta ja reitit', 'Maastopyöräily&shy;kartta', 'Polkujuoksukartta ja lenkkigeneraattori']) assert.deepEqual(rules(site(h1(s))), []);
});
