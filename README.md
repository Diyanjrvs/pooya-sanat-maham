# Pooya Sanat Maham
**Manufacturing website · Product configuration and ordering**

[Project board](https://github.com/users/Diyanjrvs/projects/1) · [Implementation notes](https://github.com/Diyanjrvs/pooya-sanat-maham/issues/1) · [Diyan Manouchehri](https://github.com/Diyanjrvs)

[![Pooya Sanat Maham website](https://raw.githubusercontent.com/Diyanjrvs/Diyanjrvs/main/assets/psm.jpg)](https://psm-industries.com/)

[Live website](https://psm-industries.com/) · [Design walkthrough](https://duoradesign.com/work/pooya-sanat-maham.html) · [Logo project](https://github.com/Diyanjrvs/psm-brand-identity)

## Turning specifications into an order

A contractor might need several sizes of door frame for one building. A single free-text field makes it easy to lose the finish or quantity for one of those sizes.

I designed the product pages and built a selection flow that keeps each configuration together.

1. Choose the application. The available dimensions depend on that choice.
2. Select the size, material specification, finish and quantity.
3. Confirm one line, then add a second configuration without losing the first.
4. Review the lines together before placing an order or requesting a pro forma invoice.

## Design decisions

Deep burgundy draws attention to the next action against a dark steel palette. Product photos establish the application. Dimensions and finish remain text so buyers can compare them directly.

## Try the selection logic

Run `node configurator.mjs` with Node.js 20+. The [standalone JavaScript example](configurator.mjs) tests two sizes, merging identical lines, separating finishes and rejecting an unsupported combination. It contains no production pricing or customer data.

## Follow one order through the code

Open [index.html](index.html) with [rules.js](rules.js) beside it. Both the page and the Node checks use the same rules. The example runs locally and stores the list in memory until the page closes or refreshes.

| Buyer action | Expected list |
| --- | --- |
| Add two raw 90 cm room frames | One line, quantity 2 |
| Add one more with the same finish | Same line, quantity 3 |
| Switch to primed and add two | A separate line for the finish |
| Choose service frames | Width choices switch to 75 and 80 cm |
| Remove a line | Other configurations retain their quantities |

The key combines application, width and finish. Height stays fixed at 220 cm in this example. If the catalog adds a choice of thickness, thickness must also become part of the key so two different specifications cannot merge.

### Validation

The test exercises unknown applications, unsupported widths, incorrect finishes, zero, negative and fractional quantities, and integer overflow. Invalid input must leave the previous list intact. The public example stops at reviewing the list. Production stock, customer accounts and prices remain private.

<p dir="rtl">طراحی و توسعه سایت پویا صنعت مهام را با تمرکز بر سفارش چندقلمی انجام دادم. خریدار می‌تواند ابعاد، پوشش و تعداد هر محصول را جداگانه تأیید کند و در پایان همه اقلام را یکجا ببیند.</p>
