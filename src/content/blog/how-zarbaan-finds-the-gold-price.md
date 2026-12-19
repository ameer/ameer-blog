---
title: How Zarbaan finds the real price of gold
description: Nine Iranian gold platforms, five different units, hidden fees and one CDN redirect loop. What it took to answer "where should I buy right now?"
date: 2026-12-19
---

Buying 18k gold online in Iran means picking between a handful of platforms, each showing its own price. The prices look close, but they are not comparable: some quote per gram, some per milligram, some in rial, some in thousands of toman, and most add a fee you only see at checkout.

[Zarbaan](https://zarbaan.ameer.ir) answers one question: where should I buy or sell right now? Here is how it gets there.

## One unit for everything

Each source is a small module that fetches one endpoint and turns the response into toman per gram. The conversion is a named factor, not a magic number in the middle of the parser:

| Source | Raw unit | To toman per gram |
|---|---|---|
| tlyn | rial per gram | divide by 10 |
| milli, digikala | rial per milligram | multiply by 100 |
| talasea | thousands of toman per gram | multiply by 1,000 |
| daric, wallgold, zarpin | toman per gram | as is |

Every parser is tested against a response captured from the real API, so a source that changes its format fails a test instead of showing a wrong price.

## Fees are part of the price

Most platforms publish one price and then add a fee: 0.5% on the buy and minus 0.5% on the sell is common, one platform charges 1%, another adds a fixed maintenance fee on top. Zarbaan applies each platform's own rule, so the numbers it compares are what you would actually pay or receive.

After that it takes the median across sources. The median ignores one platform with a stale or odd price, where an average would drift toward it.

## Sources fail, so plan for it

Nine external APIs means something is always slow or down. A few rules keep the dashboard calm:

- Each request has a timeout of four seconds.
- After five failures in a row, a source's circuit opens and it is skipped for five minutes.
- Prices outside a sane range are rejected instead of shown.
- Results are cached for 30 seconds, and a forced refresh inside five seconds returns the cache, so visitors can't hammer the sources.

Failures keep a short, stable reason (`timeout`, `HTTP 503`, `circuit open until`), which the dashboard turns into plain language.

## The redirect loop

One platform sits behind ArvanCloud. Its first reply is an `HTTP 307` back to the same URL, with a cookie. A browser stores the cookie and retries. Node's `fetch` follows the redirect without the cookie, gets another 307, and loops.

The fix was to do what the browser does: keep the cookies from the redirect and send them on the retry. It lives in the shared fetch helper, so every source gets it.

## History

A background job polls every minute and stores each price in SQLite, so the charts have no gaps. Long ranges are averaged into about 400 points per source, and the consensus line is the median of those.

## The stack

Node.js 24 with Express and SQLite on the backend, React with Vite, Tailwind and Recharts on the frontend, and a shared types package so both sides agree on the API. It runs on a small Linux server behind Caddy.

If you buy gold in Iran, [try it](https://zarbaan.ameer.ir). If you want something like it for your own data, [write to me](mailto:me@ameer.ir).
