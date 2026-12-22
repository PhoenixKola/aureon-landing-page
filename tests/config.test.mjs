import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {verifiedHttpsUrl, verifiedOrigin} from '../src/config/site.ts';
import {resolveLegalText} from '../src/lib/legal.ts';

test('real domains are accepted even when they contain "local" or "test"', () => {
  for (const url of ['https://www.localfit.it', 'https://app.testgym.com', 'https://my-example.com', 'https://aureon.com/app']) assert.equal(verifiedHttpsUrl(url), url);
});
test('unverifiable destinations are rejected', () => {
  for (const url of ['http://aureon.com', 'https://localhost', 'https://x.test', 'https://gym.local', 'https://example.com', 'https://a.example.org',
    'https://127.0.0.1', 'https://172.16.0.4', 'https://[::1]', 'https://u:p@aureon.com', 'https://aureon.com/?a=1', 'nonsense', '']) assert.equal(verifiedHttpsUrl(url), null, url);
});
test('the site origin cannot carry a path', () => {
  assert.equal(verifiedOrigin('https://aureon.com/'), 'https://aureon.com');
  assert.equal(verifiedOrigin('https://aureon.com/app'), null);
});
test('legal facts replace their placeholders and drop the drafting note', () => {
  const none = {name: null, address: null, jurisdiction: null, registration: null, privacyEmail: null, contact: null};
  const text = '{{name|NAME — REQUIRED}}, {{address|ADDRESS — REQUIRED}}. {{!Verify first.}}';
  assert.equal(resolveLegalText(text, none), '[NAME — REQUIRED], [ADDRESS — REQUIRED]. Verify first.');
  assert.equal(resolveLegalText(text, {...none, name: 'Aureon Srl', address: 'Via Roma 1'}), 'Aureon Srl, Via Roma 1.');
});
test('the release gate stays closed while the hosting facts are open, and names what is missing', () => {
  const env = {...process.env, SITE_ORIGIN: 'https://aureon.com', APP_ENTRY_URL: 'https://app.testgym.com', OWNER_LEGAL_NAME: 'A', OWNER_LEGAL_ADDRESS: 'B', OWNER_JURISDICTION: 'C',
    PRIVACY_CONTACT_EMAIL: 'p@aureon.com', LEGAL_APPROVED: 'true', LEGAL_APPROVER: 'D', LEGAL_APPROVAL_DATE: '2026-12-01', OWNER_TAX_ID: 'T'};
  const run = spawnSync(process.execPath, ['--no-warnings', 'scripts/release-check.mjs'], {env, encoding: 'utf8'});
  assert.equal(run.status, 1);
  assert.match(run.stderr, /en\/privacy "Recipients and transfers"/);
  assert.doesNotMatch(run.stderr, /OWNER_|SITE_ORIGIN|imprint/);
});
