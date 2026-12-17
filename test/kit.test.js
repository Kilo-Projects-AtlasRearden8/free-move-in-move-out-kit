import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const HTML_FILES = [
  'html/move-in-checklist.html',
  'html/condition-and-repair-log.html',
  'html/notice-templates.html',
];
const MD_FILES = [
  'docs/move-in-checklist.md',
  'docs/condition-and-repair-log.md',
  'docs/notice-templates.md',
];

function read(rel) {
  return readFileSync(join(ROOT, rel), 'utf8');
}
function exists(rel) {
  return existsSync(join(ROOT, rel));
}

test('required files exist', () => {
  for (const f of [...HTML_FILES, ...MD_FILES, 'README.md', 'LICENSE', 'package.json', 'idea.md']) {
    assert.ok(exists(f), `missing file: ${f}`);
  }
});

test('LICENSE has exact copyright line', () => {
  const lic = read('LICENSE');
  assert.ok(lic.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE missing exact copyright line');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read('README.md');
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README missing credit');
});

test('README has Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^## Usage/m.test(readme), 'README missing Usage section');
  assert.ok(readme.includes('npm test'), 'README missing npm test command');
  assert.ok(readme.includes('google-chrome') || readme.includes('firefox'), 'README missing browser open commands');
  assert.ok(readme.includes('cat docs/'), 'README missing markdown read commands');
});

test('each HTML credits Asdale Dynamics, LLC', () => {
  for (const f of HTML_FILES) {
    assert.ok(read(f).includes('Asdale Dynamics, LLC'), `${f} missing credit`);
  }
});

test('no stubs, TODOs, or placeholder content', () => {
  const patterns = [/TODO/i, /FIXME/i, /placeholder/i, /lorem ipsum/i, /XXX/i];
  for (const f of [...HTML_FILES, ...MD_FILES, 'README.md']) {
    const content = read(f);
    for (const p of patterns) {
      assert.ok(!p.test(content), `${f} contains placeholder pattern: ${p}`);
    }
  }
});

test('no affiliate links', () => {
  const patterns = [/amazon\.com\/tag/i, /\btag=[A-Za-z0-9-]+-20\b/i, /clickbank/i, /shareasale/i, /impact\.com\/(event|amp)/i];
  for (const f of [...HTML_FILES, ...MD_FILES, 'README.md']) {
    const content = read(f);
    for (const p of patterns) {
      assert.ok(!p.test(content), `${f} contains affiliate indicator: ${p}`);
    }
    // Any mention of "affiliate" must be in a "no affiliate links" statement.
    const lines = content.split('\n').filter((l) => /affiliate/i.test(l) && !/no affiliate/i.test(l));
    assert.ok(lines.length === 0, `${f} contains affiliate mention outside of disclaimer: ${JSON.stringify(lines)}`);
  }
});

test('each HTML has required sections', () => {
  const required = {
    'html/move-in-checklist.html': ['Why this checklist exists', 'Room-by-room move-in checklist', 'How to photograph and video the unit', 'Sign it and keep it'],
    'html/condition-and-repair-log.html': ['Why keep a condition and repair log', 'How to use the log', 'Blank condition and repair log', 'Sample log entries'],
    'html/notice-templates.html': ['How to use these templates', 'Template 1', 'Template 2', 'Template 3', 'Template 4', 'What belongs in every notice'],
  };
  for (const [f, sections] of Object.entries(required)) {
    const content = read(f);
    for (const s of sections) {
      assert.ok(content.includes(s), `${f} missing section: ${s}`);
    }
  }
});

test('local relative links resolve to existing files', () => {
  const hrefRe = /(?:href|src)=["']([^"']+)["']/gi;
  for (const f of HTML_FILES) {
    const content = read(f);
    const baseDir = join(ROOT, 'html');
    let m;
    while ((m = hrefRe.exec(content)) !== null) {
      const target = m[1];
      if (target.startsWith('#') || target.startsWith('http://') || target.startsWith('https://') || target.startsWith('mailto:')) {
        continue;
      }
      const resolved = join(baseDir, target);
      assert.ok(existsSync(resolved), `${f}: link target does not exist: ${target}`);
    }
  }
});

test('anchor links resolve to ids in the same file', () => {
  const hrefRe = /href=["'](#\S+)["']/gi;
  for (const f of HTML_FILES) {
    const content = read(f);
    const idRe = /id=["']([^"']+)["']/g;
    const ids = new Set();
    let im;
    while ((im = idRe.exec(content)) !== null) ids.add(im[1]);
    let m;
    while ((m = hrefRe.exec(content)) !== null) {
      const id = m[1].slice(1);
      assert.ok(ids.has(id), `${f}: anchor ${m[1]} has no matching id`);
    }
  }
});

test('markdown guides total 3000+ words', () => {
  let total = 0;
  for (const f of MD_FILES) {
    const words = read(f).split(/\s+/).filter((w) => w.length > 0);
    total += words.length;
  }
  assert.ok(total >= 3000, `markdown guides have only ${total} words, need 3000+`);
});
