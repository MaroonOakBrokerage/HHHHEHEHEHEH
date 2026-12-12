import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import { createHash } from 'node:crypto';

// Exercise the real handler with a fake transport: no test emails are sent.
const routePath = new URL('../app/api/contact/route.ts', import.meta.url);
const source = (await readFile(routePath, 'utf8')).replace(/^import .*;\n/gm, '').replace('export const runtime', 'const runtime').replace('export async function POST', 'async function POST');
const factory = new Function('NextResponse', 'personalCoverageOptions', 'businessCoverageOptions', 'createHash', 'process', 'fetch', stripTypeScriptTypes(source) + '\nreturn POST;');
const data = await readFile(new URL('../lib/data.ts', import.meta.url), 'utf8');
const choices = (name) => JSON.parse(data.match(new RegExp(`export const ${name} = (\\[[\\s\\S]*?\\]);`))[1].replace(/,\s*\]/, ']'));
const valid = { protecting: 'personal', name: 'Website Test', email: 'test@example.com', phone: '5125550100', zip: '78701', coverageNeeded: ['Auto'], preferredContactMethod: 'Email', consent: true, submissionId: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa' };
function setup({ configured = true, response = { ok: true, json: async () => ({ id: 'accepted-message' }) }, reject = false } = {}) {
  const calls = [];
  const handler = factory({ json: (body, options) => ({ ...options, body }) }, choices('personalCoverageOptions'), choices('businessCoverageOptions'), createHash, { env: configured ? { RESEND_API_KEY: 'fake-test-key' } : {} }, async (url, init) => { calls.push({ url, ...init }); if (reject) throw new Error('network unavailable'); return response; });
  const send = (payload = valid, options = {}) => {
    const request = new Request('https://maroonoakbrokerage.com/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(options.origin === null ? {} : { Origin: options.origin || 'https://maroonoakbrokerage.com' }), ...(options.site ? { 'sec-fetch-site': options.site } : {}) }, body: options.raw ?? JSON.stringify(payload) });
    Object.defineProperty(request, 'nextUrl', { value: new URL(request.url) });
    return handler(request);
  };
  return { calls, send };
}
test('accepted personal lead goes only to info mailbox with requester Reply-To', async () => {
  const { send, calls } = setup(); const result = await send();
  assert.equal(result.status, 200); assert.equal(result.body.success, true);
  const email = JSON.parse(calls[0].body);
  assert.deepEqual(email.to, ['info@maroonoakbrokerage.com']); assert.equal(email.reply_to, valid.email);
  assert.match(email.text, /Coverage: Auto/); assert.match(calls[0].headers['Idempotency-Key'], /^quote\//);
});
test('business details are included', async () => {
  const { send, calls } = setup(); await send({ ...valid, protecting: 'business', businessName: 'Test Contractor', industry: 'Plumbing', coverageNeeded: ['General Liability'] });
  assert.match(JSON.parse(calls[0].body).text, /Business: Test Contractor/);
});
test('missing configuration does not claim success', async () => { const { send, calls } = setup({ configured: false }); const result = await send(); assert.equal(result.status, 503); assert.equal(result.body.success, undefined); assert.equal(calls.length, 0); });
test('provider rejection, timeout and missing acknowledgement do not claim success', async () => {
  for (const options of [{ response: { ok: false } }, { reject: true }, { response: { ok: true, json: async () => ({}) } }]) { const result = await setup(options).send(); assert.equal(result.status, 502); assert.equal(result.body.success, undefined); }
});
test('invalid fields and nested coverage objects cannot reach provider', async () => {
  for (const invalid of [{ email: 'invalid' }, { email: 'a@example.com\r\nBcc: x@example.com' }, { phone: '123' }, { zip: '7870' }, { coverageNeeded: [] }, { coverageNeeded: [{ content: 'bad' }] }, { protecting: 'business', businessName: '' }, { consent: false }, { submissionId: 'invalid' }, { notes: 'x'.repeat(2001) }, { ssn: 'not-allowed' }]) { const { send, calls } = setup(); assert.equal((await send({ ...valid, ...invalid })).status, 400); assert.equal(calls.length, 0); }
});
test('actual request byte limit is enforced', async () => { const { send, calls } = setup(); assert.equal((await send(valid, { raw: JSON.stringify({ ...valid, notes: 'x'.repeat(17000) }) })).status, 413); assert.equal(calls.length, 0); });
test('malformed JSON and cross-origin request are rejected', async () => { const { send } = setup(); assert.equal((await send(valid, { raw: '{broken' })).status, 400); assert.equal((await send(valid, { origin: 'https://other.example' })).status, 403); });
test('honeypot never sends email', async () => { const { send, calls } = setup(); await send({ ...valid, company_website: 'bot.example' }); assert.equal(calls.length, 0); });
test('HTML is escaped and client cannot change the recipient', async () => { const { send, calls } = setup(); await send({ ...valid, notes: '<script>alert(1)</script>', to: 'other@example.com' }); const email = JSON.parse(calls[0].body); assert.ok(!email.html.includes('<script>')); assert.match(email.html, /&lt;script&gt;/); assert.deepEqual(email.to, ['info@maroonoakbrokerage.com']); });
test('unchanged retries share idempotency key; edited requests get a new key', async () => { const { send, calls } = setup(); await send(); await send(); await send({ ...valid, notes: 'An edited request' }); assert.equal(calls[0].headers['Idempotency-Key'], calls[1].headers['Idempotency-Key']); assert.notEqual(calls[1].headers['Idempotency-Key'], calls[2].headers['Idempotency-Key']); });

test('missing origin and cross-site fetches are rejected before sending', async () => { const { send, calls } = setup(); assert.equal((await send(valid, { origin: null })).status, 403); assert.equal((await send(valid, { site: 'cross-site' })).status, 403); assert.equal(calls.length, 0); });
