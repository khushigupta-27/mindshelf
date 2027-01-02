import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import mongoose from 'mongoose';
import app from '../src/app.js';
import User from '../src/models/User.js';

// Needs a throwaway database. CI provides one; locally these tests are skipped without it.
const uri = process.env.TEST_MONGODB_URI;
const options = { skip: !uri && 'TEST_MONGODB_URI is not set' };

let server;
let base;
let cookie = '';

async function call(method, path, body) {
  const res = await fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json', cookie },
    body: body && JSON.stringify(body),
  });
  const setCookie = res.headers.get('set-cookie');
  if (setCookie) cookie = setCookie.split(';')[0];
  return { status: res.status, setCookie, body: res.status === 204 ? null : await res.json() };
}

before(async () => {
  if (!uri) return;
  process.env.JWT_SECRET = 'test-secret-that-is-long-enough-for-hs256';
  await mongoose.connect(uri);
  await User.deleteMany({});
  await User.init();
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  base = `http://localhost:${server.address().port}/api`;
});

after(async () => {
  server?.close();
  await mongoose.disconnect();
});

const asha = { name: 'Asha', contact: '9876543210', password: 'correct horse' };

test('health check responds', options, async () => {
  assert.equal((await call('GET', '/health')).status, 200);
});

test('sign up starts a session and never returns the password', options, async () => {
  const res = await call('POST', '/auth/signup', asha);
  assert.equal(res.status, 201);
  assert.match(res.setCookie, /HttpOnly/);
  assert.deepEqual(Object.keys(res.body.user), ['id', 'name', 'contact']);
  assert.equal((await call('GET', '/auth/me')).body.user.contact, '+919876543210');
});

test('the same contact cannot sign up twice', options, async () => {
  const res = await call('POST', '/auth/signup', { ...asha, contact: '+91 98765 43210' });
  assert.equal(res.status, 409);
});

test('the name can be changed', options, async () => {
  assert.equal((await call('PATCH', '/auth/me', { name: 'Asha Rao' })).body.user.name, 'Asha Rao');
});

test('log out ends the session', options, async () => {
  assert.equal((await call('POST', '/auth/logout')).status, 204);
  assert.equal((await call('GET', '/auth/me')).body.user, null);
  assert.equal((await call('PATCH', '/auth/me', { name: 'X' })).status, 401);
});

test('log in needs the right password', options, async () => {
  assert.equal((await call('POST', '/auth/login', { ...asha, password: 'wrong' })).status, 401);
  assert.equal((await call('POST', '/auth/login', asha)).status, 200);
});

test('objects cannot be smuggled in as a contact', options, async () => {
  const res = await call('POST', '/auth/login', { contact: { $ne: null }, password: 'x' });
  assert.equal(res.status, 400);
});