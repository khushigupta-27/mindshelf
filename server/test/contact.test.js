import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseContact } from '../src/utils/contact.js';

test('emails are trimmed and lowercased', () => {
  assert.deepEqual(parseContact('  Asha@Example.COM '), { email: 'asha@example.com' });
});

test('every spelling of a mobile number gives the same result', () => {
  for (const input of ['9876543210', '09876543210', '+91 98765 43210', '+91-98765-43210']) {
    assert.deepEqual(parseContact(input), { mobile: '+919876543210' });
  }
});

test('anything else is rejected', () => {
  for (const input of ['', 'asha', 'asha@', '12345', '+1234567890123456']) {
    assert.equal(parseContact(input), null);
  }
});