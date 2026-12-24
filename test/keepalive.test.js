'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { ping, last } = require('../src/keepalive');

test('keep-alive reads from the database and records the result', async () => {
  let call;
  assert.equal(await ping(async (url, opt) => { call = { url, opt }; return { ok: true }; }), true);
  assert.match(call.url, /nestly_info$/);
  assert.equal(call.opt.method, 'POST');
  assert.equal(last.ok, true);
  assert.ok(Date.parse(last.at));
});

test('keep-alive never throws when the database is down', async () => {
  assert.equal(await ping(async () => { throw new Error('down'); }), false);
  assert.equal(last.ok, false);
});
