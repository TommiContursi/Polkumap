#!/usr/bin/env node
// The pages' own checks: the rules no existing tool knows. Run on a built site: `node tools/check.mjs [public]`.
// `--weights` also prints what each page loads before Poju plays. Each finding is printed as "rule: file: what's wrong", and any finding exits 1. Node's standard library only.
//
//   one-h1     every page has exactly one <h1>
//   long-word  no word of the <h1> is over 18 letters without a soft hyphen: on a phone it's wider than the screen
//   canonical  every page's canonical is its own address
//   hreflang   a page names itself and each translation, each of them exists and names it back, and x-default is there
//   sitemap    /_p/sitemap.xml lists every page with the same pairs as the page
//   private    no link to the private repository or github.io, and every file a page loads comes from the pages' prefix
//   inline     no inline script or event handler, no javascript: link (a JSON or JSON-LD data block is fine): the map's CSP allows none
//   numbers    every number in a section marked data-figures is in data/facts.json, the same in every language, and no page shows a {key} instead of its number
//   credits    a page marked data-credits names every source in data/credits.json, in its language, with its link and licence, and so
//              does each of its translations; some page is one
//   json-ld    every JSON or JSON-LD block parses, Poju's device has its steps, and the front page (its tally) has a featureList
//              that is data/features.json's
//   switch     a page links to each of its translations with hreflang, and a link on the site with hreflang goes to the
//              page's own translation in that language
//   open-link  every link into the map is "/" with the entry-link format, every other link on the site goes to a built page,
//              and no link is empty
//   entry      every link into the map opens it in the page's language (?lang=fi from a Finnish page, none or en from an
//              English one), with only the sports and layers in data/entry.json, each key once, and a view only as
//              #zoom/lat/lon, or with its turn and tilt, #zoom/lat/lon/bearing/pitch (a bearing from -180 to 180); from a sport page or a guide (<main data-layout>) it opens a sport, or a shared route (?r=);
//              and every screenshot (a .screen's or a .shot's picture) is such a link
//   name       the footer's "Polku (polkumap.com)" links to the map, https://polkumap.com/
//   redirects  /_p/redirects is there, and each of its lines is "<from> <to> 301": <to> a built page, <from> neither a
//              built page nor a path the map uses
//   paths      nothing is built outside the pages' prefix, the pages' own folders or the map's reserved paths
//   image      no picture a page loads is over 250 kB (a picture's sharpness comes first, up to there)
//   weight     what a page loads on a phone before Poju plays stays under 110 kB, compressed as it's served (260 kB on the front page, whose film comes after)
//   slot       What's new (/en/changelog/, /fi/muutosloki/) is built with one empty slot for the map's build to fill, and no other page has one
//   claims     every claim in data/features.json (one of the firsts, a section, an item, a leg of the front page's trip, a place, a sport) has its proof: a section of Polku's README and a phrase
//              from it, never a path or a link (Polku's tests check the phrase stands in that section); and each item a
//              selling line and an exact line in every language
//   catalog    both feature reference pages render every item, the detail-only ones too, as HTML (the firsts are the front page's)
//   readme     README.md's feature section is data/features.json's, as `node tools/check.mjs --readme` writes it
import { readFileSync, readdirSync, statSync, existsSync, realpathSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';

const PREFIX = '/_p/';
const RESERVED = ['js', 'css', 'img', 'data', 'fonts', 'profiles', 'sw.js', 'index.html', 'sitemap.xml', 'robots.txt',
  'llms.txt', 'tdmrep.json', 'manifest.webmanifest', 'LICENSE', '_headers', '_redirects'];
const PRIVATE = /github(?:usercontent)?\.com\/TommiContursi\/Polku(?![\w-])|(?<!\/eccc-msc)\.github\.io/i; // the private repository, and pages outside polkumap.com (Canada's weather service keeps its data licence on github.io)
const IMAGE_MAX = 250 * 1024;
const BUDGET = 110 * 1024, FRONT = 260 * 1024; // the front page's first picture is its film's still, as sharp as a picture may be
const SLOT = /<div\b[^>]*\sdata-slot="whats-new"[^>]*>/g, WHATS_NEW = ['/en/changelog/index.html', '/fi/muutosloki/index.html']; // filled by the map's build
const NAME = /Pol(?:ku|u)[a-zäö]*/; // Polku, and Finnish forms such as Polusta
const linked = (s) => { const i = s.search(NAME); return i < 0 || /<a [^>]*href="https:\/\/polkumap\.com\/"[^>]*>[^<]*$/.test(s.slice(0, i)); };
const VIEW = /^#\d+(\.\d+)?\/-?\d+(\.\d+)?\/-?\d+(\.\d+)?(\/-?\d+(\.\d+)?\/\d+(\.\d+)?)?$/; // the map's view: #zoom/lat/lon[/bearing/pitch]
const PHONE = { width: 412, dpr: 1.75, rem: 16 }; // Lighthouse's phone

export function check(site, { data = 'data', base = 'https://polkumap.com', readme = join(data, '..', 'README.md') } = {}) {
  const found = [];
  found.weights = new Map(); // page → bytes before Poju plays, for `--weights`
  const fail = (rule, file, msg) => found.push({ rule, file, msg });
  const facts = JSON.parse(readFileSync(join(data, 'facts.json'), 'utf8'));
  const features = JSON.parse(readFileSync(join(data, 'features.json'), 'utf8'));
  const entry = JSON.parse(readFileSync(join(data, 'entry.json'), 'utf8'));
  for (const [where, o, item] of claims(features)) {
    const p = o.proof || {};
    if (![p.readme, p.anchor].every((v) => typeof v === 'string' && v.trim()) || /\/|\.md\b|https?:/.test(p.readme + p.anchor)) fail('claims', 'data/features.json', `${where}: no proof as {readme, anchor}, or a path or link in it`);
    if (item) for (const l of ['en', 'fi']) if (!o[l]?.sell || !o[l]?.exact) fail('claims', 'data/features.json', `${where}: no selling line and exact line in ${l}`);
  }
  if (!existsSync(readme) || !readFileSync(readme, 'utf8').includes(readmeSection(features, facts))) fail('readme', 'README.md', 'its feature section isn\'t data/features.json\'s: run node tools/check.mjs --readme');
  const credits = existsSync(join(data, 'credits.json')) ? JSON.parse(readFileSync(join(data, 'credits.json'), 'utf8')) : null;
  const files = walk(site).map((f) => '/' + relative(site, f).split(sep).join('/'));
  const pages = new Map(); // address → { file, html, lang, alts }
  for (const f of files.filter((f) => f.endsWith('/index.html'))) {
    const html = readFileSync(join(site, f), 'utf8');
    const url = base + f.replace(/index\.html$/, '');
    pages.set(url, { file: f, html, lang: attr(tag(html, 'html'), 'lang'), alts: alternates(html) });
  }

  for (const f of files) {
    const top = f.split('/')[1];
    if (f.startsWith(PREFIX)) continue;
    if (!f.endsWith('/index.html') || f === '/index.html' || RESERVED.includes(top)) fail('paths', f, 'outside the pages\' prefix and folders, or on a path the map uses');
  }

  const redirects = join(site, '_p', 'redirects.txt');
  if (!existsSync(redirects)) fail('redirects', '/_p/redirects.txt', 'missing');
  else for (const line of readFileSync(redirects, 'utf8').split('\n').filter((l) => l.trim())) {
    const [from, to, code, ...rest] = line.trim().split(/\s+/);
    const top = from.split('/')[1];
    if (code !== '301' || rest.length || !from.startsWith('/') || !pages.has(base + to)) fail('redirects', '/_p/redirects.txt', `${line}: not "<from> <a built page> 301"`);
    else if (pages.has(base + from) || pages.has(base + from + '/') || RESERVED.includes(top) || from === '/') fail('redirects', '/_p/redirects.txt', `${line}: from a page or a path the map uses`);
  }

  for (const [url, p] of pages) {
    const { file, html } = p;
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) fail('one-h1', file, `${h1} <h1> elements`);
    for (const word of (html.match(/<h1\b[\s\S]*?<\/h1>/)?.[0] ?? '').replace(/<[^>]*>|&shy;/g, '\u00ad').match(/\p{L}{19,}/gu) || []) fail('long-word', file, `${word} in the heading has no soft hyphen`);
    for (const [key] of html.replace(/<(script|style)\b[\s\S]*?<\/\1>|\sdata-[\w-]+=("[^"]*"|'[^']*')/gi, '').matchAll(/\{[a-z]\w*\}/g)) fail('numbers', file, `${key} is on the page instead of its number`);
    const part = (re) => (html.match(re) || [])[1];
    const foot = part(/<footer[^>]*>([\s\S]*?)<\/footer>/);
    if (foot && !linked(foot)) fail('name', file, "the footer's Polku isn't a link to https://polkumap.com/");
    const canon = tags(html, 'link').find((t) => attr(t, 'rel') === 'canonical');
    if (!canon || attr(canon, 'href') !== url) fail('canonical', file, `canonical ${canon ? attr(canon, 'href') : 'missing'}, not ${url}`);

    if (p.alts.get(p.lang) !== url) fail('hreflang', file, `no hreflang="${p.lang}" to itself`);
    if (!p.alts.has('x-default')) fail('hreflang', file, 'no x-default');
    for (const [lang, href] of p.alts) {
      const other = pages.get(href);
      if (!other) { fail('hreflang', file, `hreflang="${lang}" goes to ${href}, which isn't built`); continue; }
      if (lang !== 'x-default' && other.alts.get(p.lang) !== url) fail('hreflang', file, `${href} doesn't name it back as hreflang="${p.lang}"`);
    }

    const needsSport = ['sport', 'guide'].includes(attr(tag(html, 'main'), 'data-layout'));
    const switched = new Set();
    for (const t of tags(html, 'a')) {
      const href = attr(t, 'href') || '';
      if (attr(t, 'href') === '') fail('open-link', file, `an empty link: ${t.slice(0, 60)}`);
      if (PRIVATE.test(href)) fail('private', file, `links to ${href}`);
      if (/^javascript:/i.test(href.trim())) fail('inline', file, `a javascript: link`);
      const to = attr(t, 'hreflang'), u = new URL(href, url);
      u.hash = '';
      if (to && u.origin === new URL(base).origin) {
        if (u.href === p.alts.get(to)) switched.add(to);
        else fail('switch', file, `the ${to} link goes to ${href}, not this page in ${to}`);
      }
      if (!href.startsWith('/') || href.startsWith('//')) continue;
      const path = href.split(/[?#]/)[0];
      if (path === '/') {
        if (!/^\/(\?[a-z]+=[^&#\s]*(&[a-z]+=[^&#\s]*)*)?(#[\w.\/-]*)?$/.test(href)) fail('open-link', file, `${href} isn't the entry-link format`);
        const { searchParams: q, hash } = new URL(href, base), bad = (msg) => fail('entry', file, `${href}: ${msg}`);
        for (const k of new Set(q.keys())) if (q.getAll(k).length > 1) bad(`${k} given twice`);
        if ((q.get('lang') ?? 'en') !== p.lang) bad(`not in the page's language, ${p.lang}`);
        if (q.has('sport') && !entry.sports.includes(q.get('sport'))) bad(`no sport ${q.get('sport')} in data/entry.json`);
        for (const id of (q.get('layers') ?? '').split(',').filter(Boolean)) if (!entry.layers.includes(id)) bad(`no layer ${id} in data/entry.json`);
        if (hash && (!VIEW.test(hash) || Math.abs(Number(hash.split('/')[3] || 0)) > 180)) bad('a view that isn\'t #zoom/lat/lon[/bearing/pitch]'); // (MapLibre ignores a bearing past 180)
        if (needsSport && !q.has('sport') && !q.has('r')) bad('opens no sport from a sport page or a guide');
      }
      else if (!pages.has(base + path) && !files.includes(path)) fail('open-link', file, `${href} isn't built`);
    }
    // (Markdown's [words](/?…) is written as /fi/?…, which opens the front page, so there it's https://polkumap.com/?…)
    for (const [, to] of html.matchAll(/<a\b[^>]*\shref="?(\/(?:[a-z]{2}\/)\?[^"\s>]*)/g)) fail('entry', file, `${to}: opens a front page, not the map`);
    for (const m of html.matchAll(/<(?:div|figure) class="(?:screen|shot)\b[^"]*">(?!\s*<a class="shot-open")/g)) fail('entry', file, `a screenshot that isn't a link into the map: ${m[0]}`);
    for (const lang of p.alts.keys()) if (lang !== 'x-default' && lang !== p.lang && !switched.has(lang)) fail('switch', file, `no link to this page in ${lang}`);
    for (const u of loads(html)) {
      if (PRIVATE.test(u)) fail('private', file, `loads ${u}`);
      else if (!u.startsWith(PREFIX)) fail('private', file, `loads ${u}, not from ${PREFIX}`);
      else if (!files.includes(u.split(/[?#]/)[0])) fail('private', file, `loads ${u}, which isn't built`);
    }
    for (const t of html.match(/<[a-z][^>]*>/gi) || []) if (/\son[a-z]+\s*=/i.test(t.replace(/"[^"]*"|'[^']*'/g, '""'))) fail('inline', file, `an event handler: ${t.slice(0, 60)}`);
    for (const s of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
      const type = attr(`<script${s[1]}>`, 'type');
      if (!attr(`<script${s[1]}>`, 'src') && !['application/json', 'application/ld+json'].includes(type)) fail('inline', file, 'an inline script');
      if (type === 'application/json' || type === 'application/ld+json') {
        let ld;
        try { ld = JSON.parse(s[2]); } catch (e) { fail('json-ld', file, `doesn't parse: ${e.message}`); continue; }
        if (ld.featureList) {
          const want = expectedFeatures(features, p.lang), got = ld.featureList.map(numbersOut);
          if (got.length !== want.length || want.some((name, i) => name !== got[i])) fail('json-ld', file, 'featureList isn\'t data/features.json');
        }
      }
    }

    if (credits && html.includes('data-credits')) {
      const text = html.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&'), plain = text.replace(/<[^>]+>/g, '');
      for (const row of credits.rows) {
        if (!text.includes(`>${row[p.lang]}<`)) fail('credits', file, `no heading "${row[p.lang]}"`);
        for (const s of row.sources) {
          const name = s[p.lang] || s.name;
          if (!text.includes(s.url ? `<a href="${s.url}">${name}</a>` : name)) fail('credits', file, `doesn't credit ${name}${s.url ? ` with its link ${s.url}` : ''}`);
          else if (s.licence && !plain.includes(`${name}, ${s.licence}`)) fail('credits', file, `gives ${name} without its licence, ${s.licence}`);
        }
      }
      for (const [lang, href] of p.alts) if (pages.get(href) && !pages.get(href).html.includes('data-credits')) fail('credits', file, `its ${lang} page lists no credits`);
    }
    if (html.includes('data-device') && !/<script type="application\/json" id="opas">/.test(html)) fail('json-ld', file, 'Poju\'s device has no steps (#opas)');
    if (['/en/features/index.html', '/fi/ominaisuudet/index.html'].includes(file)) {
      const expected = [...features.sections, ...features.cards].reduce((n, group) => n + group.items.length, 0);
      const rendered = (html.match(/<li\b[^>]*\sdata-feature-item(?:\s|=|>)/g) || []).length;
      if (!html.includes('data-feature-reference') || rendered !== expected) fail('catalog', file, `${rendered} features rendered, expected ${expected}`);
    }
    if (html.includes('class="tally"') && !html.includes('"featureList"')) fail('json-ld', file, 'the front page has no featureList');

    const shown = figures(html, p.lang);
    const known = new Set(Object.entries(facts).filter(([k]) => !k.startsWith('_')).map(([, f]) => f.value));
    for (const n of shown) if (!known.has(n)) fail('numbers', file, `${n} isn't in data/facts.json`);
    for (const [lang, href] of p.alts) {
      const other = pages.get(href);
      if (lang === 'x-default' || lang === p.lang || !other) continue;
      if (shown.join() !== figures(other.html, lang).join()) fail('numbers', file, `shows other numbers than its ${lang} page`);
    }

    const slots = [...html.matchAll(SLOT)];
    if (WHATS_NEW.includes(file) ? slots.length !== 1 || !html.slice(slots[0].index + slots[0][0].length).startsWith('</div>') : slots.length)
      fail('slot', file, WHATS_NEW.includes(file) ? `${slots.length} slots, or one that isn't empty: the map's build fills exactly one empty <div data-slot="whats-new">` : 'a What\'s new slot outside its own pages');

    let bytes = gzipSync(html).length;
    for (const u of eager(html)) {
      const f = u.split(/[?#]/)[0];
      if (!files.includes(f)) continue;
      const body = readFileSync(join(site, f));
      bytes += /\.(js|css|svg|json|xml|html)$/.test(f) ? gzipSync(body).length : body.length;
      if (/\.(css)$/.test(f)) for (const font of String(body).matchAll(/url\(["']?([^"')]+\.woff2)/g)) if (files.includes(font[1])) bytes += statSync(join(site, font[1])).size;
    }
    for (const font of html.matchAll(/url\(["']?([^"')]+\.woff2)/g)) if (files.includes(font[1]) && !html.includes(`href="${font[1]}"`)) bytes += statSync(join(site, font[1])).size;
    found.weights.set(file, bytes);
    const most = html.includes('data-film=') ? FRONT : BUDGET;
    if (bytes > most) fail('weight', file, `${Math.round(bytes / 1024)} kB before Poju plays, over ${most / 1024} kB`);
    for (const u of images(html)) if (files.includes(u) && statSync(join(site, u)).size > IMAGE_MAX) fail('image', file, `${u} is ${Math.round(statSync(join(site, u)).size / 1024)} kB, over ${IMAGE_MAX / 1024} kB`);
  }

  for (const page of WHATS_NEW) if (!files.includes(page)) fail('slot', page, 'not built: the map\'s build fills it with the newest highlights');
  if (credits && ![...pages.values()].some((p) => p.html.includes('data-credits'))) fail('credits', '/', 'no page lists the credits');

  const map = existsSync(join(site, '_p/sitemap.xml')) ? readFileSync(join(site, '_p/sitemap.xml'), 'utf8') : '';
  if (!map) fail('sitemap', '/_p/sitemap.xml', 'missing');
  const listed = new Map([...map.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, u]) => [
    (u.match(/<loc>([^<]+)<\/loc>/) || [])[1],
    new Map([...u.matchAll(/<xhtml:link[^>]*>/g)].map(([t]) => [attr(t, 'hreflang'), attr(t, 'href')])),
  ]));
  for (const [url, p] of pages) {
    const alts = listed.get(url);
    if (!alts) { fail('sitemap', p.file, 'not in the sitemap'); continue; }
    if ([...p.alts].sort().join() !== [...alts].sort().join()) fail('sitemap', p.file, 'its pairs in the sitemap differ from the page\'s');
  }
  for (const url of listed.keys()) if (!pages.has(url)) fail('sitemap', '/_p/sitemap.xml', `${url} isn't built`);
  return found;
}

// what a page's names for its features and their items should be, as the front page template makes them
function expectedFeatures(features, lang) {
  const out = (features.firsts || []).map((f) => f[lang]?.exact);
  for (const s of features.sections) out.push(s[lang]?.name, ...s.items.filter((i) => !i.detailOnly).map((i) => i[lang]?.exact));
  for (const c of features.cards) out.push(...c.items.filter((i) => !i.detailOnly).map((i) => i[lang]?.exact));
  return out.map((s) => numbersOut(s ?? ''));
}
/** Every claim in data/features.json as [where, object, is it an item]: each of the firsts, each section and each item, the sport pages' too. */
const claims = (features) => [...(features.firsts || []).map((f, i) => [`firsts[${i}]`, f, true]), ...features.sections.flatMap((s, i) => [[`sections[${i}]`, s, false], ...s.items.map((it, j) => [`sections[${i}].items[${j}]`, it, true])]),
  ...features.cards.flatMap((c, i) => c.items.map((it, j) => [`cards[${i}].items[${j}]`, it, true])),
  ...['world', 'ways'].flatMap((k) => (features[k] || []).map((f, i) => [`${k}[${i}]`, f, false])), ...(features.worldwide ? [['worldwide', features.worldwide, false]] : []), ...(features.trip ? [...features.trip.legs.map((f, i) => [`trip.legs[${i}]`, f, false]), ...['along', 'leave', 'take'].map((k) => [`trip.${k}`, features.trip[k], false])] : []),
  ...Object.entries(features.sports || {}).flatMap(([k, ss]) => ss.flatMap((s, i) => [[`sports.${k}[${i}]`, s, false], ...s.items.map((it, j) => [`sports.${k}[${i}].items[${j}]`, it, true])]))];

const README_START = '<!-- features: made from data/features.json by node tools/check.mjs --readme; change that file, not this list -->', README_END = '<!-- /features -->';
/** README.md's feature section, in English, with data/facts.json's numbers as the pages print them in English. */
export function readmeSection(features, facts) {
  const fill = (s) => s.replace(/\{(\w+)\}/g, (_, k) => { const v = facts[k].value, p = (String(v).split('.')[1] || '').length; return v.toLocaleString('en-US', { minimumFractionDigits: p, maximumFractionDigits: p }); });
  const list = (items) => items.map((i) => `- **${fill(i.en.sell)}.** ${fill(i.en.exact)}`).join('\n');
  const out = [README_START, '', ...(features.firsts || []).flatMap((f) => [`### ${fill(f.en.sell)}`, '', fill(f.en.exact), '']), ...features.sections.flatMap((s) => [`### ${s.en.name}`, '', fill(s.en.line), '', list(s.items), '']),
    ...features.cards.flatMap((c) => [`### ${c.en.name}`, '', list(c.items), '']), README_END];
  return out.join('\n');
}
// a feature's words with its numbers taken out, so "{timeline_h}-hour" and "48-hour" compare equal
const numbersOut = (s) => s.replace(/\{\w+\}/g, '#').replace(/\d(?:[\d   .,]*\d)?/g, '#');

/** The numbers people read in the sections marked data-figures, made comparable ("1 900" and "1,900" → 1900). */
// (a digit straight after a letter is a name's: Galaxy S26)
export function figures(html, lang) {
  const secs = [...html.matchAll(/<section[^>]*data-figures[^>]*>([\s\S]*?)<\/section>/g)].map((m) => m[1]).join(' ');
  let text = secs.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ');
  // the language's own separators; a group may be any kind of space, as pages print it
  const parts = new Intl.NumberFormat(lang).formatToParts(12345.6), sep = (t) => parts.find((p) => p.type === t).value;
  const group = sep('group').trim() ? sep('group') : '\\s\\u00a0\\u202f', dec = sep('decimal');
  text = text.replace(new RegExp(`(\\d)[${group}](\\d{3})(?!\\d)`, 'g'), '$1$2');
  return [...text.matchAll(new RegExp(`(?<![A-Za-z]\\d*)\\d+(?:\\${dec}\\d+)?`, 'g'))].map((m) => Number(m[0].replace(dec, '.'))).sort((a, b) => a - b);
}

function walk(dir) {
  return readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));
}
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi')) || [];
const tag = (html, name) => tags(html, name)[0] || '';
function attr(t, name) {
  const m = t.match(new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[1] ?? m[2] ?? m[3]).replace(/&amp;/g, '&') : null;
}
function alternates(html) {
  return new Map(tags(html, 'link').filter((t) => attr(t, 'rel') === 'alternate' && attr(t, 'hreflang')).map((t) => [attr(t, 'hreflang'), attr(t, 'href')]));
}
const srcset = (t) => (attr(t, 'srcset') || '').split(',').map((c) => c.trim().split(/\s+/)).filter((c) => c[0]).map(([u, w]) => ({ u, w: parseInt(w, 10) || 0 }));
/** Every file a page loads, now or later: images, scripts, stylesheets, icons, preloads, Poju's sheet and scenes. */
function loads(html) {
  const out = [];
  for (const t of tags(html, 'img')) out.push(attr(t, 'src'), ...srcset(t).map((c) => c.u));
  for (const t of tags(html, 'source')) out.push(...srcset(t).map((c) => c.u));
  for (const t of tags(html, 'script')) out.push(attr(t, 'src'));
  for (const t of tags(html, 'link')) if (rels(t, ['stylesheet', 'icon', 'preload', 'modulepreload', 'manifest'])) out.push(attr(t, 'href'));
  for (const name of ['iframe', 'video', 'audio', 'source', 'embed']) for (const t of tags(html, name)) out.push(attr(t, 'src'));
  for (const t of html.match(/<[a-z]+\b[^>]*\sdata-(?:src|still|atlas)=[^>]*>/gi) || []) for (const a of ['data-src', 'data-still', 'data-atlas']) out.push(attr(t, a));
  for (const m of html.matchAll(/url\(["']?([^"')]+)["']?\)/g)) if (!m[1].startsWith('data:')) out.push(m[1]);
  return out.filter(Boolean);
}
const images = (html) => tags(html, 'img').flatMap((t) => [attr(t, 'src'), ...srcset(t).map((c) => c.u)]).filter(Boolean);
/** What a phone loads before anyone touches Poju: scripts, stylesheets, preloads, eager images at the width it picks, Poju's still. */
const rels = (t, wanted) => (attr(t, 'rel') || '').split(/\s+/).some((r) => wanted.includes(r));
function eager(html) {
  const out = [];
  for (const t of tags(html, 'script')) out.push(attr(t, 'src'));
  for (const t of tags(html, 'link')) if (rels(t, ['stylesheet', 'icon', 'preload'])) out.push(attr(t, 'href'));
  for (const t of tags(html, 'img')) if (attr(t, 'loading') !== 'lazy') out.push(pick(t));
  for (const t of tags(html, 'canvas')) out.push(attr(t, 'data-still'));
  for (const m of html.matchAll(/url\(["']?([^"')]+\.svg)["']?\)/g)) out.push(m[1]);
  return [...new Set(out.filter(Boolean))];
}
/** The srcset candidate a phone picks: its slot from sizes (media queries by max-width, vw, rem, px, calc of them). */
export function pick(t, phone = PHONE) {
  const set = srcset(t);
  if (!set.length) return attr(t, 'src');
  let slot = phone.width;
  for (const part of (attr(t, 'sizes') || '100vw').split(/,(?![^(]*\))/).map((s) => s.trim())) {
    const m = part.match(/^\((max|min)-width:\s*([\d.]+(?:px|rem|em))\)\s+(.+)$/);
    if (m && (m[1] === 'max' ? phone.width > length(m[2], phone) : phone.width < length(m[2], phone))) continue;
    slot = length(m ? m[3] : part, phone);
    break;
  }
  const want = slot * phone.dpr;
  const sorted = set.sort((a, b) => a.w - b.w);
  return (sorted.find((c) => c.w >= want) || sorted[sorted.length - 1]).u;
}
function length(expr, phone) {
  const one = (v) => {
    const m = v.trim().match(/^(-?[\d.]+)(vw|rem|px|em)$/);
    if (!m) throw new Error(`can't read the size ${v}`);
    return Number(m[1]) * { vw: phone.width / 100, rem: phone.rem, em: phone.rem, px: 1 }[m[2]];
  };
  const calc = expr.match(/^calc\((.+)\)$/);
  if (!calc) return one(expr);
  return calc[1].split(/\s+(?=[+-]\s)/).reduce((sum, term) => {
    const m = term.match(/^([+-])\s+(.+)$/);
    return m ? sum + (m[1] === '-' ? -1 : 1) * one(m[2]) : one(term);
  }, 0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  if (process.argv.includes('--readme')) {
    const read = (f) => JSON.parse(readFileSync(join('data', f), 'utf8')), md = readFileSync('README.md', 'utf8');
    const [a, b] = [md.indexOf(README_START), md.indexOf(README_END)];
    if (a < 0 || b < a) { console.error(`README.md has no ${README_START} … ${README_END} to fill`); process.exit(1); }
    writeFileSync('README.md', md.slice(0, a) + readmeSection(read('features.json'), read('facts.json')) + md.slice(b + README_END.length));
    process.exit(0);
  }
  const site = process.argv.slice(2).find((a) => !a.startsWith('--')) || 'public';
  const found = check(site);
  for (const f of found) console.log(`${f.rule}: ${f.file}: ${f.msg}`);
  if (process.argv.includes('--weights')) for (const [f, b] of found.weights) console.log(`${(b / 1024).toFixed(1)} kB ${f}`);
  console.log(found.length ? `${found.length} finding(s)` : `${site}: every check passes`);
  process.exit(found.length ? 1 : 0);
}
