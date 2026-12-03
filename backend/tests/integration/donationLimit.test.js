process.env.DONATION_RATE_LIMIT = '3';

const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { startServer, seed } = require('../helpers/server');

let t;
after(() => t && t.stop());

test('one donor cannot open endless pending payments', async () => {
  t = await startServer();
  const s = await seed(t);
  const codes = [];
  for (let i = 0; i < 5; i++) {
    const res = await t.call('POST', '/donations/create', {
      token: s.donor, body: { familyId: s.familyId, amount: 100, paymentMethod: 'credit_card' },
    });
    codes.push(res.status);
  }
  assert.deepEqual(codes, [201, 201, 201, 429, 429]);
});
