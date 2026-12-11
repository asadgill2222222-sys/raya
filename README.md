# Raya Beauty Salon

Static website for a ladies’ beauty salon in Al Rashidiya 1, Ajman.

## Pages

- `about.html`
- `contact.html`
- `faq.html`
- `index.html`
- `inspiration.html`
- `process.html`
- `products.html`
- `services/bridal.html`
- `services/colour.html`
- `services/facials.html`
- `services/hair.html`
- `services/nails.html`
- `services/threading.html`
- `services.html`

Vercel serves `404.html` for missing routes.

## Deployment

Import the repository into Vercel with the **Other** preset. Use the repository root, leave install and build commands empty, and serve the output directory `.`.

The site origin is https://raya-beauty-salon.vercel.app/. To switch domains, run the following command from the repository root and redeploy.

```sh
node scripts/set-site-url.mjs https://real-domain
```

The command updates HTML metadata, sitemap.xml, robots.txt and this README. Running it again with the same origin leaves the files unchanged.

## Mobile performance

Use responsive WebP images with alt text, srcset, sizes and explicit width and height. Preload matching hero candidates with high fetch priority and set fetchpriority="high" on the hero image. Below the hero, use lazy loading and async decoding. The site uses one shared stylesheet, self-hosted WOFF2 fonts with font-display: swap, and deferred JavaScript. Social previews use a 1200 × 630 JPEG. Give replacement images and fonts new filenames because Vercel caches them as immutable assets.

## Owner notes

The owner still needs to confirm the WhatsApp number **058 586 0809**. The **4.6** rating was read live from Google Maps on 10 Dec 2026 and appears without a review count. Photographs labelled **Style inspiration** are visual references and do not depict the client’s work.
