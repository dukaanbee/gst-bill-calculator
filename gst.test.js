import test from 'node:test';
import assert from 'node:assert/strict';
import { gstLine, gstBill } from './gst.js';

test('price with 5% GST inside', () => assert.deepEqual(gstLine({ price: 105, rate: 5 }), { taxable: 100, cgst: 2.5, sgst: 2.5, tax: 5, total: 105 }));
test('18% added on top', () => assert.deepEqual(gstLine({ price: 100, rate: 18, mode: 'exclusive' }), { taxable: 100, cgst: 9, sgst: 9, tax: 18, total: 118 }));
test('the total never changes when GST is inside the price', () => {
  for (let p = 1; p < 3000; p++) { const r = gstLine({ price: p / 100, rate: 18 }); assert.equal(Math.round((r.taxable + r.cgst + r.sgst) * 100), p); }
});
test('tax-free items have no tax', () => assert.equal(gstLine({ price: 60, qty: 1.5, rate: 0 }).tax, 0));
test('bill groups tax by rate', () => {
  const b = gstBill([{ price: 105, rate: 5 }, { price: 10.5, qty: 2, rate: 5 }, { price: 60, rate: 0 }]);
  assert.equal(b.total, 186); assert.equal(b.byRate['5'].tax, 6); assert.equal(b.byRate['0'].total, 60);
});
test('wrong input is refused', () => { assert.throws(() => gstLine({ price: -1 })); assert.throws(() => gstLine({ price: 10, mode: 'x' })); });
