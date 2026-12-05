
import test from 'node:test';
import assert from 'node:assert/strict';
import { validateDemoRequest } from '../src/demoValidation.js';
import { handleDemoRequest } from '../src/worker.js';

const validFields = {
  name: 'Marc',
  company: 'Pathwise',
  email: 'marc@example.com',
  message: 'Hello',
};
const configuredEnv = { RESEND_API_KEY: 'test-key', DEMO_FROM_EMAIL: 'test@example.com' };

function makeRequest(body) {
  return new Request('https://example.com/api/demo-request', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

test('rejects empty and malformed fields', async () => {
  const invalidFields = {
    name: ' ',
    company: '',
    email: 'bad email',
    message: '\n',
  };
  const response = await handleDemoRequest(makeRequest(invalidFields), {});
  assert.equal(response.status, 400);
  assert.deepEqual(Object.keys((await response.json()).errors).sort(), ['company', 'email', 'message', 'name']);
  assert.ok(validateDemoRequest({ name: 'A', email: 'a@example.com\r\nBcc: other@example.com', message: 'Hi' }).errors.email);
});

test('normalizes email and sends only validated content', async () => {
  let sent;
  const fields = {
    name: '  Marc  ',
    company: '  Pathwise  ',
    email: '  Marc@EXAMPLE.COM  ',
    message: '  Hello  ',
  };
  const send = async (url, options) => {
    assert.equal(url, 'https://api.resend.com/emails');
    sent = JSON.parse(options.body);
    return new Response(null, { status: 200 });
  };

  const response = await handleDemoRequest(makeRequest(fields), configuredEnv, send);
  assert.equal(response.status, 200);
  assert.equal(sent.reply_to, 'Marc@example.com');
  assert.equal(sent.subject, 'Demo request');
  assert.equal(sent.text, 'Name: Marc\nCompany: Pathwise\nEmail: Marc@example.com\n\nHello');
});

test('reports configuration and delivery failures', async () => {
  assert.equal((await handleDemoRequest(makeRequest(validFields), {})).status, 503);
  const send = async () => new Response(null, { status: 500 });
  const response = await handleDemoRequest(makeRequest(validFields), configuredEnv, send);
  assert.equal(response.status, 502);
});