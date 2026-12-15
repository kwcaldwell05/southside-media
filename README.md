# Southside Media — one-page website

Static one-page marketing site for **Southside Media**, a local website-building business based in Pamplin, VA (Appomattox County), serving Southside Virginia.

- Canonical domain (planned): https://southsidemediava.com/
- Hosting: Cloudflare Pages project `southside-media`, live at https://southside-media.pages.dev
- The custom domain `southsidemediava.com` is **not attached yet**: it was not in the Cloudflare account and did not resolve publicly (appears unregistered) when the site was built.
- This GitHub repo is the source. GitHub Pages is **not** enabled, and there is no CNAME file.
- Binary assets (PNG images and WOFF2 fonts) are stored in this repo as base64 copies in `binary-assets/`. Run `bash scripts/restore-binary-assets.sh` to recreate `assets/og-image.png`, `assets/apple-touch-icon.png`, and `assets/fonts/*.woff2`, then check them against `binary-assets/SHA256SUMS`. The deployed site on Cloudflare already has the real binary files.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | The one-page site (hero, services, about, process, pricing, testimonials, FAQ, contact) |
| `404.html` | On-brand "page not found" page |
| `css/styles.css` | Styles (mobile-first). Linked as `css/styles.css?v=3` |
| `js/main.js` | Mobile menu + quote-form mailto fallback. Linked as `js/main.js?v=2` |
| `assets/logo.svg`, `assets/logo-light.svg` | Horizontal logo lockup: navy/slate hexagon S mark + "Southside Media" wordmark (`logo-light.svg` is for dark backgrounds) |
| `assets/logo-stacked.svg`, `assets/logo-stacked-light.svg` | Stacked logo lockup (hexagon S mark above the wordmark), matching the owner's logo image; light version for dark backgrounds |
| `assets/mark.svg`, `assets/mark-light.svg` | Hexagon S mark only (light version for dark backgrounds) |
| `assets/favicon.svg`, `assets/apple-touch-icon.png` | Icons |
| `assets/og-image.png` | 1200x630 social share image (see `binary-assets/`) |
| `assets/fonts/` | Self-hosted Fraunces (headings) and Inter (body), subset to Latin |
| `robots.txt`, `sitemap.xml` | SEO |
| `_headers` | Cloudflare Pages security headers and caching |
| `_redirects` | Prepared www → apex redirect (takes effect once the custom domain is attached) |

Brand palette: navy `#1C2C4D` / deep navy `#10182C`, slate `#5A6577` / `#4A5568`, light slate borders `#CBD5E1`, on the warm cream backgrounds `#FBF8F1` / `#F5EFE3`. The logo is the owner's navy/slate hexagon S lockup.

**After any visual change, bump the cache-busting version** on `css/styles.css?v=3` and `js/main.js?v=2` (in `index.html` and `404.html`) so visitors don't see stale files.

## Placeholders the owner still needs to fill in

Search the project for `TODO owner` to find each one.

1. **Phone number** — `[PHONE]` shown in the header, contact section, footer, and 404 page; links use `tel:+10000000000`. Replace the visible text, the `tel:` value, and the header link's `aria-label` (e.g. `tel:+14345551234`).
2. **Email address** — `[EMAIL]` shown in the contact section and footer; links use `mailto:hello@example.com`. Also replace `hello@example.com` in `js/main.js` (the mailto fallback).
3. **Formspree form ID** — the quote form posts to `https://formspree.io/f/FORM_ID_PLACEHOLDER`. Create a form at formspree.io and replace `FORM_ID_PLACEHOLDER` with its ID. Until then, submitting the form opens the visitor's email app with the details filled in (sent to `hello@example.com`). Also set the Formspree notification email there.
4. **Testimonials** — three placeholder cards (`[Client testimonial goes here]` / `[Client name, Business, Town]`). Replace them with real quotes only, with each client's permission, or hide the section by adding `hidden` to `<section id="testimonials">`. See the HTML comment above that section.
5. **Custom domain** — `southsidemediava.com` is not yet in the Cloudflare account (and did not resolve publicly when this was built). Once the domain is registered and added to Cloudflare with active nameservers, attach `southsidemediava.com` and `www.southsidemediava.com` to the Pages project. The canonical, Open Graph, sitemap, and robots URLs already use `https://southsidemediava.com/`.

## Local preview

```bash
python3 -m http.server 8080
# then open http://localhost:8080/
```
