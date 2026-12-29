import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../web-analytics.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

function run(url) {
  const scripts = [];
  runInNewContext(source, {
    window: { location: new URL(url) },
    document: {
      createElement(tag) {
        return {
          tag,
          setAttribute(name, value) { this[name] = value; }
        };
      },
      body: { appendChild(element) { scripts.push(element); } }
    }
  });
  return scripts;
}

test('public site loads the official Cloudflare module with its site identifier', () => {
  assert.equal(html.match(/<script src="web-analytics\.js"><\/script>/g)?.length, 1);
  const scripts = run('https://thegivect.com/');
  assert.deepEqual(scripts.map(script => ({
    tag: script.tag,
    type: script.type,
    src: script.src,
    token: JSON.parse(script['data-cf-beacon']).token
  })), [{
    tag: 'script',
    type: 'module',
    src: 'https://static.cloudflareinsights.com/beacon.min.js',
    token: '8c9fcfe1e02d44a9ba4f88e4b49c11c0'
  }]);
});

test('local, preview, private app and spoofed hosts do not load tracking', () => {
  for (const url of [
    'file:///index.html',
    'http://localhost:8080/',
    'http://thegivect.com/',
    'https://gibsonds.github.io/thegive-website/',
    'https://charts.collisionstorm.com/shared-rehearsal/',
    'https://thegivect.com.example.org/',
    'https://www.thegivect.com/'
  ]) {
    assert.equal(run(url).length, 0, url);
  }
});
