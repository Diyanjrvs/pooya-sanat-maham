# Pooya Sanat Maham
**Manufacturing website · Product configuration and ordering**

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

<p dir="rtl">طراحی و توسعه سایت پویا صنعت مهام را با تمرکز بر سفارش چندقلمی انجام دادم. خریدار می‌تواند ابعاد، پوشش و تعداد هر محصول را جداگانه تأیید کند و در پایان همه اقلام را یکجا ببیند.</p>
