#!/usr/bin/env node
// Smoke test for letterhead/scripts/apply-tokens.mjs: a brand profile in
// another style keeps its colors.
//
// Two profiles, each applied to a small document in every style with
// --style: one generated here by brand-tokens.mjs on the consulting base
// (it carries the state colors), and the Arkona example profile (taught
// before the state colors existed). For each theme block (light, explicit
// dark, system dark) the value the browser ends up with must be the
// profile's for every color token the profile defines, the state colors
// must exist and read at 4.5:1 on the brand's paper and cards, the brand's
// fonts must win their slots, and structure (radii, measure) must be the
// chosen style's. Kestrel's amber, under 4.5:1 on its cards, must be walked.
//
// Usage: node dev-scripts/apply-tokens-smoke.mjs
// Exit codes: 0 all assertions passed, 1 an assertion failed.

import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCss, walkRules, selectorList, isDarkSchemeMedia, readColor, contrastRatio } from '../letterhead/scripts/lib/css.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPTS = join(ROOT, 'letterhead', 'scripts');
const STYLES = join(ROOT, 'letterhead', 'styles');
const TMP = mkdtempSync(join(tmpdir(), 'apply-tokens-smoke-'));
const STATUS = ['status-ok', 'status-warn', 'status-blocked', 'status-neutral'];
const COLOR_RE = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(.*\))$/i;

let failures = 0;
function check(label, cond, detail) {
  if (cond) console.log(`  ok - ${label}`);
  else {
    console.log(`  FAIL - ${label}`);
    if (detail) console.log(String(detail).split('\n').map((l) => `      ${l}`).join('\n'));
    failures++;
  }
}

const norm = (v) => (v == null ? null : v.replace(/\s+/g, ' ').trim());

// Declared custom properties per theme, in cascade order: light is every
// :root rule; dark is light, then [data-theme="dark"]; system dark is
// light, then the guarded :root inside the dark media query.
function themes(css) {
  const light = new Map();
  const dark = new Map();
  const darkOs = new Map();
  for (const { rule, parents } of walkRules(parseCss(css))) {
    const sels = selectorList(rule.selector);
    let target = null;
    if (parents.some(isDarkSchemeMedia)) {
      if (sels.some((s) => s.startsWith(':root'))) target = darkOs;
    } else if (parents.length === 0 && sels.includes(':root')) target = light;
    else if (parents.length === 0 && sels.includes('[data-theme="dark"]')) target = dark;
    if (!target) continue;
    for (const d of rule.decls) if (d.prop.startsWith('--')) target.set(d.prop.slice(2), d.value);
  }
  return {
    light,
    dark: new Map([...light, ...dark]),
    darkOs: new Map([...light, ...darkOs]),
    ownDark: dark,
    ownDarkOs: darkOs,
  };
}

const firstFamily = (v) => (v || '').split(',')[0].trim().replace(/^["']|["']$/g, '').toLowerCase();

function docShell() {
  return '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>Probe</title>\n</head>\n<body>\n<main class="doc">\n<header class="doc-head"><h1>Probe</h1></header>\n</main>\n</body>\n</html>\n';
}

function probe(profileDir, label) {
  console.log(`${label}`);
  const prof = themes(readFileSync(join(profileDir, 'tokens.css'), 'utf8'));
  const styles = readdirSync(STYLES).filter((s) => existsSync(join(STYLES, s, 'tokens.css'))).sort();
  for (const style of styles) {
    const doc = join(TMP, `${label.replace(/\W+/g, '-')}-${style}.html`);
    writeFileSync(doc, docShell());
    const res = spawnSync(process.execPath, [join(SCRIPTS, 'apply-tokens.mjs'), profileDir, doc, '--style', style], { encoding: 'utf8' });
    if (res.status !== 0) {
      check(`${style}: apply-tokens exits 0`, false, `${res.stdout}${res.stderr}`);
      continue;
    }
    const html = readFileSync(doc, 'utf8');
    const block = /<style data-letterhead-tokens[^>]*>([\s\S]*?)<\/style>/.exec(html)?.[1] || '';
    const got = themes(block);
    const styleTokens = themes(readFileSync(join(STYLES, style, 'tokens.css'), 'utf8'));

    const wrong = [];
    for (const [theme, own] of [['light', prof.light], ['dark', prof.ownDark], ['darkOs', prof.ownDarkOs]]) {
      for (const [k, v] of own) {
        if (!COLOR_RE.test(v.trim())) continue;
        if (norm(got[theme].get(k)) !== norm(v)) wrong.push(`${theme} --${k}: ${got[theme].get(k)} (profile ${v})`);
      }
    }
    check(`${style}: every profile color wins in light, dark and system dark`, wrong.length === 0, wrong.slice(0, 6).join('\n'));

    const weak = [];
    for (const theme of ['light', 'dark', 'darkOs']) {
      const paper = readColor(got[theme].get('background'));
      const card = readColor(got[theme].get('card') || '');
      for (const k of STATUS) {
        const c = readColor(got[theme].get(k) || '');
        if (!c || !paper) weak.push(`${theme} --${k} missing`);
        else if (contrastRatio(c, paper) < 4.5) weak.push(`${theme} --${k} ${contrastRatio(c, paper).toFixed(2)}:1`);
        else if (card && contrastRatio(c, card) < 4.5) weak.push(`${theme} --${k} on --card ${contrastRatio(c, card).toFixed(2)}:1`);
      }
    }
    check(`${style}: state colors present, 4.5:1 on the brand's paper and cards in every theme`, weak.length === 0, weak.join('\n'));

    check(`${style}: the brand's body and heading fonts win`,
      firstFamily(got.light.get('font-sans')) === firstFamily(prof.light.get('font-sans'))
      && firstFamily(got.light.get('font-display')) === firstFamily(prof.light.get('font-display')),
      `${got.light.get('font-sans')} / ${got.light.get('font-display')}`);

    const structure = ['radius-md', 'measure', 'text-base', 'leading-normal'].filter((k) => styleTokens.light.has(k))
      .filter((k) => norm(got.light.get(k)) !== norm(styleTokens.light.get(k)));
    check(`${style}: radii, measure and type scale are the style's`, structure.length === 0, structure.join(', '));
  }
}

// A profile generated on the consulting base: it carries state colors.
const gen = join(TMP, 'generated');
mkdirSync(gen, { recursive: true });
writeFileSync(join(gen, 'profile.meta.json'), JSON.stringify({ schema: 1, brand: 'generated', style: 'consulting', fields: {
  'typography.body': { value: 'Work Sans' }, 'typography.heading': { value: 'Fraunces' },
} }));
const tok = spawnSync(process.execPath, [join(SCRIPTS, 'brand-tokens.mjs'), '--style', join(STYLES, 'consulting', 'tokens.css'),
  '--primary', '#b4232a', '--foreground', '#1f2522', '--background', '#fbf8f2',
  '--font-body', 'Work Sans, sans-serif', '--font-heading', 'Fraunces, serif', '--out', join(gen, 'tokens.css')], { encoding: 'utf8' });
check('brand-tokens.mjs builds the generated profile', tok.status === 0, `${tok.stdout}${tok.stderr}`);
check('the generated profile carries the state colors', /--status-ok:/.test(readFileSync(join(gen, 'tokens.css'), 'utf8')));
probe(gen, 'generated profile (consulting base, red brand) in every style');

// The Arkona example profile, taught before the state colors existed.
probe(join(ROOT, 'examples', 'brands', 'arkona'), 'arkona example profile (no state colors) in every style');

// A profile whose own state colors were walked on the paper only: Kestrel's
// light amber reads 4.35:1 on its --card. The document gets an amber that
// clears the card; the state colors that already clear it stay as taught.
console.log('kestrel example profile (amber under 4.5:1 on --card): walked at build time');
{
  const kestrel = join(ROOT, 'examples', 'brands', 'kestrel');
  const prof = themes(readFileSync(join(kestrel, 'tokens.css'), 'utf8'));
  const ratio = (m, k, s) => contrastRatio(readColor(m.get(k)), readColor(m.get(s)));
  check('the profile\'s light --status-warn is under 4.5:1 on --card (precondition)', ratio(prof.light, 'status-warn', 'card') < 4.5);
  const doc = join(TMP, 'kestrel-status.html');
  writeFileSync(doc, docShell());
  const res = spawnSync(process.execPath, [join(SCRIPTS, 'apply-tokens.mjs'), kestrel, doc, '--style', 'engineering'], { encoding: 'utf8' });
  const got = themes(/<style data-letterhead-tokens[^>]*>([\s\S]*?)<\/style>/.exec(readFileSync(doc, 'utf8'))?.[1] || '');
  check('apply-tokens exits 0', res.status === 0, `${res.stdout}${res.stderr}`);
  check('light --status-warn clears 4.5:1 on --card and on the paper', ratio(got.light, 'status-warn', 'card') >= 4.5 && ratio(got.light, 'status-warn', 'background') >= 4.5, got.light.get('status-warn'));
  const moved = STATUS.filter((k) => k !== 'status-warn' && norm(got.light.get(k)) !== norm(prof.light.get(k)));
  check('the other light state colors stay as taught', moved.length === 0, moved.join(', '));
}

// A profile taught before --accent-surface: the document gets one, a light
// tint of a strong accent in light, the accent itself in both dark themes.
console.log('fieldwork example profile (no --accent-surface): derived at build time');
{
  const prof = themes(readFileSync(join(ROOT, 'examples', 'brands', 'fieldwork', 'tokens.css'), 'utf8'));
  check('the profile has no --accent-surface (precondition)', !prof.light.has('accent-surface'));
  const doc = join(TMP, 'fieldwork-surface.html');
  writeFileSync(doc, docShell());
  const res = spawnSync(process.execPath, [join(SCRIPTS, 'apply-tokens.mjs'), join(ROOT, 'examples', 'brands', 'fieldwork'), doc, '--style', 'atelier'], { encoding: 'utf8' });
  const got = themes(/<style data-letterhead-tokens[^>]*>([\s\S]*?)<\/style>/.exec(readFileSync(doc, 'utf8'))?.[1] || '');
  const l = /oklch\(([\d.]+)/.exec(got.light.get('accent-surface') || '')?.[1];
  check('apply-tokens exits 0', res.status === 0, `${res.stdout}${res.stderr}`);
  check('light: a light surface (L >= 0.9) with its foreground', Number(l) >= 0.9 && got.light.has('accent-surface-foreground'), got.light.get('accent-surface'));
  check('dark themes: the surface is the accent', norm(got.dark.get('accent-surface')) === norm(got.dark.get('accent'))
    && norm(got.darkOs.get('accent-surface')) === norm(got.darkOs.get('accent')));
}

console.log('template layout (apply-template.mjs report): replaces style.css, survives re-runs, prints light');
{
  const doc = join(TMP, 'report.html');
  writeFileSync(doc, docShell());
  const node = (script, ...a) => spawnSync(process.execPath, [join(SCRIPTS, script), ...a], { encoding: 'utf8' });
  const count = (re) => (readFileSync(doc, 'utf8').match(re) || []).length;
  const t1 = node('apply-tokens.mjs', join(STYLES, 'startup', 'tokens.css'), doc);
  const r1 = node('apply-template.mjs', 'report', doc);
  check('apply-template exits 0', t1.status === 0 && r1.status === 0, `${r1.stdout}${r1.stderr}`);
  check('the style.css block is gone, the template block is in', count(/data-letterhead-style\b/g) === 0 && count(/<style data-letterhead-template="report">/g) === 1);
  check('the script goes last in <body>', count(/<script data-letterhead-template="report">/g) === 1 && /<script data-letterhead-template="report">[\s\S]*<\/script>\s*<\/body>/.test(readFileSync(doc, 'utf8')));
  node('apply-template.mjs', 'report', doc);
  const t2 = node('apply-tokens.mjs', join(STYLES, 'magazine', 'tokens.css'), doc);
  check('re-runs keep one of each block and no style.css', t2.status === 0 && count(/data-letterhead-template="report"/g) === 2 && count(/data-letterhead-style\b/g) === 0, t2.stdout);
  check('the tokens carry a light print block', /@media print \{\s*:root, :root\[data-theme\], \[data-theme="dark"\]/.test(readFileSync(doc, 'utf8')));
  check('a template without a layout is refused', node('apply-template.mjs', 'spec', doc).status === 1);
  const bare = join(TMP, 'bare.html');
  writeFileSync(bare, docShell());
  check('a document without tokens is refused', node('apply-template.mjs', 'report', bare).status === 1);
}

// A document written for one kind of logo keeps its logo on a brand of the
// other kind: the tokens paint the artwork for the profile they come from.
console.log('logo painting follows the profile (mask artwork <-> image artwork)');
{
  const doc = join(TMP, 'logo.html');
  writeFileSync(doc, docShell().replace('<h1>', '<span class="brand-mark" role="img" aria-label="Probe"></span><h1>'));
  const node = (...a) => spawnSync(process.execPath, [join(SCRIPTS, 'apply-tokens.mjs'), ...a], { encoding: 'utf8' });
  const logoRule = () => /\/\* ---- logo: painted for this profile's artwork ---- \*\/\n(:root \.brand-mark[^{]*\{[^}]*\})/.exec(readFileSync(doc, 'utf8'))?.[1] || '';
  const a = node(join(ROOT, 'examples', 'brands', 'arkona'), doc);
  check('arkona (single-color logo): painted as a mask', a.status === 0 && /\bmask: var\(--brand-logo-mask\)/.test(logoRule()), logoRule());
  const k = node(join(ROOT, 'examples', 'brands', 'kestrel'), doc);
  check('kestrel (full-color logo): painted as an image, mask cleared', k.status === 0 && /background: var\(--brand-logo\)/.test(logoRule()) && /\bmask: none/.test(logoRule()), logoRule());
  check('one logo rule after two runs', (readFileSync(doc, 'utf8').match(/logo: painted for this profile/g) || []).length === 1);
  const s = node(join(STYLES, 'startup', 'tokens.css'), doc);
  check('a style without a brand adds no logo rule', s.status === 0 && logoRule() === '');
}

if (failures) {
  console.log(`\n${failures} assertion(s) failed.`);
  process.exit(1);
}
console.log('\nall assertions passed.');
