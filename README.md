# GST bill calculator

Split a price into taxable value, CGST and SGST, or add GST on top. It comes as a page for shopkeepers and a small JavaScript module for developers.

## For shopkeepers

Download the repository and open `index.html`. Type the price, quantity and GST rate.

Most kirana prices already have GST inside them, because MRP includes all taxes. Choose “already in the price” for those.

| Price | Rate | GST is | Taxable value | CGST | SGST | Total |
|---|---|---|---|---|---|---|
| ₹105 | 5% | in the price | ₹100.00 | ₹2.50 | ₹2.50 | ₹105.00 |
| ₹100 | 18% | added on top | ₹100.00 | ₹9.00 | ₹9.00 | ₹118.00 |

## For developers

```js
import { gstLine, gstBill } from './gst.js';

gstLine({ price: 105, rate: 5 });
// { taxable: 100, cgst: 2.5, sgst: 2.5, tax: 5, total: 105 }

gstBill([{ price: 105, rate: 5 }, { price: 60, rate: 0 }]).byRate;
// totals for each GST rate
```

Sums are done in paise, so the parts always add up to the total. When the tax is an odd number of paise, SGST gets the extra one. Run the tests with `node --test`.

## Limits

- Sales inside one state only. Sales to another state use IGST.
- It does not know the rate of an item. Check the [GST portal](https://www.gst.gov.in) or ask your accountant.

Do you need GST at all? [GST for kirana shops, in plain words](https://blog.dukaanbee.com/gst-for-kirana-shops).

## Licence

[MIT](LICENSE). Made by [DukaanBee](https://www.dukaanbee.com).
