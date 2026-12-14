# Going live
1. Netlify: drag this folder onto app.netlify.com/drop. `_headers` applies the security headers (CSP, nosniff, X-Frame-Options, HSTS) automatically. Other hosts need the same headers set in their own config.
2. When there is a real domain, swap `https://tr-furniture-deliveries.netlify.app` for it in index.html, robots.txt and sitemap.xml.
3. While it's only a demo link, add `  X-Robots-Tag: noindex` to `_headers`. Remove it at launch.
4. Fill in every `[PLACEHOLDER: ...]` (search index.html).
5. Get the owner's OK and his original photos and logo file before launch.
6. After launch: set up or claim the Google Business Profile with the same name and number.

No backend, keys, cookies or trackers. The form only builds a text message in the visitor's browser.

Demo: https://tr-furniture-deliveries.netlify.app is hidden from Google via X-Robots-Tag in `_headers`. Remove that line at launch.
