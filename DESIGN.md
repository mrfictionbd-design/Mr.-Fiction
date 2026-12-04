# MR. FICTION — Design & implementation notes

## Brand direction
- Premium streetwear storefront for MR. FICTION, Dhaka.
- Preserve the established black / charcoal palette, restrained metallic-gold accent, Bodoni-style display typography and clean sans-serif body typography.
- Editorial, image-led product presentation; avoid generic gradients replacing real product photography.

## Current structure
- Single-page storefront: hero, atelier carousel, category navigation, product grid, brand story, FAQ, early-access form and cart drawer.
- Source remains a single self-contained `index.html` for this first static deployment.

## Accessibility and UX baseline
- One semantic page H1, skip link, visible keyboard focus, reduced-motion support, accessible cart label and larger mobile touch targets.
- Checkout and newsletter states must remain honest until their integrations are connected.

## Required before production commerce
- Replace gradient product art with approved product photography (front/back, detail, colour variants).
- Confirm product catalogue, BDT or other currency, sizes, stock, delivery charges and returns policy.
- Connect an order/checkout flow and a Bangladesh-supported payment provider using owner-controlled credentials.
- Connect newsletter capture to a real mailing list or database.
- Add production product data and product structured data only after catalogue facts are confirmed.

## Technical direction
- Keep this static build lightweight while content and integrations are being validated.
- For persistent cart, customer accounts, newsletter subscriptions and orders, use a real backend rather than browser-only localStorage.
- Never commit API keys, payment secrets or private customer data to GitHub.
