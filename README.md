# Pooya Sanat Maham

[![Example checks](https://github.com/Diyanjrvs/pooya-sanat-maham/actions/workflows/checks.yml/badge.svg)](https://github.com/Diyanjrvs/pooya-sanat-maham/actions/workflows/checks.yml) · [Run locally](#run-locally) · [Changes](CHANGELOG.md) · [Contributing](CONTRIBUTING.md)
**Manufacturing website · Product configuration and ordering**

**[Configure frames ↗](https://diyanjrvs.github.io/duora-studio/#frames)** · [انتخاب چارچوب](https://diyanjrvs.github.io/duora-studio/#frames) · [Project board](https://github.com/users/Diyanjrvs/projects/1) · [Implementation notes](https://github.com/Diyanjrvs/pooya-sanat-maham/issues/1) · [Diyan Manouchehri](https://github.com/Diyanjrvs)

[![Pooya Sanat Maham website](https://raw.githubusercontent.com/Diyanjrvs/Diyanjrvs/main/assets/psm.jpg)](https://psm-industries.com/)

[Live website](https://psm-industries.com/) · [Design walkthrough](https://duoradesign.com/work/pooya-sanat-maham.html) · [Logo project](https://github.com/Diyanjrvs/psm-brand-identity)

## My role · Diyan Manouchehri

<a href="https://github.com/topics/html"><img src="https://raw.githubusercontent.com/github/explore/main/topics/html/html.png" width="32" height="32" alt="html" title="html"></a> &nbsp; <a href="https://github.com/topics/css"><img src="https://raw.githubusercontent.com/github/explore/main/topics/css/css.png" width="32" height="32" alt="css" title="css"></a> &nbsp; <a href="https://github.com/topics/javascript"><img src="https://raw.githubusercontent.com/github/explore/main/topics/javascript/javascript.png" width="32" height="32" alt="javascript" title="javascript"></a> &nbsp; <a href="https://github.com/topics/php"><img src="https://raw.githubusercontent.com/github/explore/main/topics/php/php.png" width="32" height="32" alt="php" title="php"></a> &nbsp; <a href="https://github.com/topics/mysql"><img src="https://raw.githubusercontent.com/github/explore/main/topics/mysql/mysql.png" width="32" height="32" alt="mysql" title="mysql"></a> &nbsp; <a href="https://github.com/topics/sql"><img src="https://raw.githubusercontent.com/github/explore/main/topics/sql/sql.png" width="32" height="32" alt="sql" title="sql"></a> &nbsp; <a href="https://github.com/topics/nodejs"><img src="https://raw.githubusercontent.com/github/explore/main/topics/nodejs/nodejs.png" width="32" height="32" alt="nodejs" title="nodejs"></a> &nbsp; <a href="https://github.com/topics/git"><img src="https://raw.githubusercontent.com/github/explore/main/topics/git/git.png" width="32" height="32" alt="git" title="git"></a>

I mapped the steps from choosing a frame to preparing a quote. I defined which widths belong to each application, when to merge quantities and when to keep finishes separate, and what the sales team needs to see after checkout.

| Area | My contribution |
| --- | --- |
| HTML, CSS & JavaScript | Designed product discovery, specification controls, cart review and the handoff to checkout. Used browser storage to preserve selections. |
| PHP & MySQL | Worked on customer accounts, quote generation, printable documents, order status and the seller and admin views. PHP accesses the database through PDO. |
| Operations | Connected price management to the sales flow and distinguished on-hand, reserved and made-to-order quantities. |
| Testing & release | Used Node.js for the public rule checks. Prepared structured page data, sitemap and cPanel packaging for the website. |

**Try a stock decision** · An order asks for 14 frames. There are 12 in stock and 3 reserved. That leaves 9 available and 5 to manufacture. Compare [PHP](allocation.php) with the [read-only SQL example](availability.sql). Run `php allocation.php` with PHP 8. Both use fictional values and leave the production database untouched.

<p dir="rtl">از انتخاب ابعاد و پوشش تا سبد خرید، صدور پیش‌فاکتور، پیگیری سفارش و پنل فروش روی این پروژه کار کردم. برای بخش تولید هم موجودی آزاد، رزرو و مقدار نیازمند ساخت را از هم جدا کردم.</p>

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

Run `node configurator.mjs` with Node.js 20+. The [standalone JavaScript example](configurator.mjs) covers both room widths (90 and 95 cm) and both service widths (75 and 80 cm). Adding another raw frame updates only the matching width. It contains no production pricing or customer data.

## Follow one order through the code

Open [index.html](index.html) with [rules.js](rules.js), [order.js](order.js) and [style.css](style.css) beside it. Both the page and the Node checks use the same rules. The example runs locally and stores the list in memory until the page closes or refreshes.

| Buyer action | Expected list |
| --- | --- |
| Add two raw 90 cm room frames | One line, quantity 2 |
| Add one more with the same finish | Same line, quantity 3 |
| Switch to primed and add two | A separate line for the finish |
| Choose service frames | Width choices switch to 75 and 80 cm |
| Remove a line | Other configurations retain their quantities |

The key combines application, width and finish. Height stays fixed at 220 cm in this example. If the catalog adds a choice of thickness, thickness must also become part of the key so two different specifications cannot merge.

### Validation

The [hosted lab](https://diyanjrvs.github.io/duora-studio/#frames) accepts 1–99,999 per entry. The [JavaScript rules](rules.js) also check the accumulated quantity on each line. The Node test adds one unit to reach `Number.MAX_SAFE_INTEGER`, then verifies that one more unit raises `RangeError` without changing the cart. A different finish can still be added. This limit protects arithmetic precision. Inventory is handled separately.

The test exercises unknown applications, unsupported widths, incorrect finishes, zero, negative and fractional quantities, and integer overflow. Invalid input must leave the previous list intact. The public example stops at reviewing the list. Production stock, customer accounts and prices remain private.

<p dir="rtl">طراحی و توسعه سایت پویا صنعت مهام را با تمرکز بر سفارش چندقلمی انجام دادم. خریدار می‌تواند ابعاد، پوشش و تعداد هر محصول را جداگانه تأیید کند و در پایان همه اقلام را یکجا ببیند.</p>

## Run locally

From a clean checkout, use Node.js 22 and PHP 8.2+. The commands use the standard libraries and sample inputs.

```sh
node configurator.mjs
php -l allocation.php
php allocation.php
```

**Manual check** · Add the same size and finish twice, then change only the finish. The cart should combine the first two quantities and keep the new finish on its own line.
