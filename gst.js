/**
 * GST on a small shop's bill, worked out in paise so that the total is always exact.
 * mode "inclusive": the price already has GST in it. mode "exclusive": GST is added on top.
 */
export function gstLine({ price, qty = 1, rate = 0, mode = 'inclusive' }) {
  if (!(price >= 0) || !(qty > 0) || !(rate >= 0) || rate > 100) throw new RangeError('Check price, quantity and rate');
  if (mode !== 'inclusive' && mode !== 'exclusive') throw new RangeError('mode should be inclusive or exclusive');
  const amount = Math.round(price * 100 * qty + 1e-6);
  const taxable = mode === 'inclusive' ? Math.round(amount * 100 / (100 + rate)) : amount;
  const tax = mode === 'inclusive' ? amount - taxable : Math.round(amount * rate / 100);
  const cgst = Math.floor(tax / 2);
  return { taxable: taxable / 100, cgst: cgst / 100, sgst: (tax - cgst) / 100, tax: tax / 100, total: (taxable + tax) / 100 };
}

/** Adds up the lines and groups the tax by rate, the way an accountant asks for it. */
export function gstBill(lines) {
  const sum = { taxable: 0, cgst: 0, sgst: 0, tax: 0, total: 0 }, byRate = {};
  for (const line of lines) {
    const r = gstLine(line), k = String(line.rate || 0);
    byRate[k] ??= { taxable: 0, cgst: 0, sgst: 0, tax: 0, total: 0 };
    for (const f in sum) { sum[f] = Math.round((sum[f] + r[f]) * 100) / 100; byRate[k][f] = Math.round((byRate[k][f] + r[f]) * 100) / 100; }
  }
  return { ...sum, byRate };
}
