import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('root skip link points to the main element that wraps page content', () => {
  const rootLayout = fs.readFileSync('src/app/layout.js', 'utf8');
  const siteLayout = fs.readFileSync('src/app/SiteLayoutClient.js', 'utf8');

  const skipLink = rootLayout.match(/<a href="#([^"]+)" className="skip-to-content">/);
  assert.ok(skipLink, 'root layout renders the skip link');

  const main = siteLayout.match(/<main id="([^"]+)"([^>]*)>\s*\{children\}\s*<\/main>/);
  assert.ok(main, 'site layout wraps page content in a main element with an id');
  assert.equal(main[1], skipLink[1]);
  assert.match(main[2], /\btabIndex=\{-1\}/, 'skip target is programmatically focusable so keyboard focus moves to it');
});
