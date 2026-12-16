import test from 'node:test';
import assert from 'node:assert/strict';

const base = process.env.PORTFOLIO_URL || 'http://127.0.0.1:3118';
const html = async path => {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200);
  return (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
};

test('the server renders the full portfolio before hydration', async () => {
  const page = await html('/');
  assert.ok(!page.includes('opacity:0'));
  for (const text of ['View selected work','Experience','DevOps','Data/AI','All-Cures','Tata Consultancy Services','Tokenomics','Bengaluru','ask me','tel:+91','mailto:','Copy email']) {
    assert.ok(page.includes(text), text);
  }
  assert.ok(!/<a [^>]*>\s*<button/.test(page));
  assert.ok(!/Reglex|first career guidance|netlify\.app/.test(page));
  assert.ok(page.includes('rel="canonical" href="https://hamza-hamal.vercel.app"'));
});

test('every project has an accessible case study and canonical URL', async () => {
  const page = await html('/');
  const links = new Set([...page.matchAll(/href="(\/work\/[^"]+)"/g)].map(match => match[1]));
  assert.ok(links.has('/work/wolfx'));
  assert.ok(links.size === 8);
  const sitemap = await html('/sitemap.xml');
  for (const path of links) {
    const study = await html(path);
    assert.ok(study.includes('rel="canonical" href="https://hamza-hamal.vercel.app'+path+'"'));
    assert.ok(sitemap.includes(path));
    for (const label of ['Problem','What I built','Architecture','Outcome']) assert.ok(study.includes(label));
  }
});

test('unknown case studies return 404', async () => {
  assert.equal((await fetch(new URL('/work/not-a-project', base))).status, 404);
});

test('independent work has no unconfirmed dates or empty fields', async () => {
  const study = await html('/work/wolfx');
  assert.ok(study.includes('Independent project'));
  assert.ok(study.includes('Where fashion meets engineering.'));
  assert.ok(!/Aug – Nov 2026|undefined|Dates/.test(study));
});

test('case studies follow their product themes', async () => {
  for (const [slug, theme] of [['wolfx','wolfx'],['elite-chauffeurs','elite'],['all-cures','cures'],['college-dwarka','dwarka'],['inrdeals','portfolio']]) {
    assert.ok((await html('/work/' + slug)).includes('data-theme="' + theme + '"'), slug);
  }
});

test('case study screenshots and the share image load', async () => {
  const studies = await Promise.all(['wolfx','elite-chauffeurs','all-cures','college-dwarka'].map(slug => html('/work/' + slug)));
  const images = new Set(studies.flatMap(page => [...page.matchAll(/%2Fwork%2F([a-z-]+\.webp)/g)].map(match => match[1])));
  assert.ok(images.size >= 7);
  for (const image of images) assert.equal((await fetch(new URL('/work/' + image, base))).status, 200, image);
  const share = await fetch(new URL('/opengraph-image', base));
  assert.equal(share.headers.get('content-type'), 'image/png');
});

test('robots points at the primary sitemap', async () => {
  assert.ok((await html('/robots.txt')).includes('https://hamza-hamal.vercel.app/sitemap.xml'));
});
