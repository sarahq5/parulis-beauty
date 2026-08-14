# Purelis Beauty

A multi-page static site for **Purelis Beauty**, a clean-beauty skincare
and haircare brand. Built with plain HTML/CSS/JS plus an EmailJS-powered
contact form.

---

## File structure

```
purelis-beauty/
├── index.html          Home
├── shop.html             Product listing (filters + grid + pagination)
├── about.html              Brand story, stats, values, CTA
├── contact.html              Contact form, info cards, map placeholder
├── css/
│   └── style.css              (referenced by every page — not included here)
├── js/
│   └── script.js               Shared site behavior
└── images/
    ├── 2.jpg, body1–4.jpg, hair1.jpg, hair3.jpg, skin1.jpg, makeup1.jpg
    └── ... (used across hero, categories, and product cards)
```

> Note: `shop.html` links to a cart icon pointing at `cart.html`, which
> wasn't part of the files reviewed here — you'll want to add that page
> (or point the icon elsewhere) before launch.

Every page shares the same `topbar` → `header` → page content → `footer`
structure, and all four pages load the same `css/style.css` and
`js/script.js`.

## Pages

**`index.html`** — Home
- Announcement top bar (clean ingredients / dermatologist tested / cruelty free / made for real beauty)
- Hero with headline, two CTAs, and a 4-item feature row (Clean Ingredients, Visible Results, Safe for Sensitive Skin, Sustainable Packaging)
- Shipping / returns / secure checkout promise strip
- "Shop by Category" grid (Skincare, Haircare, Body Care, Makeup) with image hover overlays
- Loyalty/rewards banner (Earn Points, Unlock Rewards, VIP Access)
- Best Sellers product carousel with prev/next arrows and quick-add buttons

**`shop.html`** — Product listing
- Sidebar filters (Category, Skin Concern checkboxes — currently decorative, not wired to the grid)
- Sort-by dropdown (also decorative — no sort logic attached yet)
- Product grid with badges (Bestseller / New), star ratings, and add-to-cart buttons
- Pagination control (static — page 2/3 aren't populated)

**`about.html`** — Brand story
- Story section (image + copy)
- Stats bar (7+ years, 40+ products, 120k+ customers, 100% cruelty-free)
- "What We Stand For" values grid (4 cards)
- Closing CTA banner linking to the shop

**`contact.html`** — Contact
- Contact form (name, email, subject dropdown, message) wired to **EmailJS**
- Honeypot field for basic spam protection
- Info cards: address, phone, email, store hours
- Social links
- Map placeholder (no real map embedded yet)

## Contact form — EmailJS setup

The form in `contact.html` sends through EmailJS using:

- Public key: `zExIjP-GyaMrJnwZV`
- Service ID: `service_szfgtsi`
- Template ID: `template_yj7j27d`

Before this works on a live domain, add that domain to EmailJS's allowed
origins:

1. Log in at **dashboard.emailjs.com**
2. **Account → Security → Allowed Origins**
3. Add your real domain(s), e.g. `https://purelisbeauty.com` and
   `https://www.purelisbeauty.com`
4. For local testing, add `http://localhost:PORT` (whatever port your
   local server uses) instead

The template on EmailJS's side should expect the form's field names:
`name`, `email`, `subject`, `message` (plus the hidden `website_url`
honeypot, which should just stay empty).

## JavaScript features (`js/script.js`)

All vanilla JS, no framework:
- Sticky header state + scroll-progress line + back-to-top button
- Mobile nav toggle (with outside-click and link-click auto-close)
- Header search bar toggle (open/close, closes on outside click or Escape)
- Scroll-reveal animations via `IntersectionObserver`
- Footer newsletter form (front-end confirmation only — not wired to an email service)
- Best-seller product carousel (prev/next scroll buttons)
- Product-detail image gallery switcher + quantity stepper — **built in, but
  there's no product-detail page in the current file set to use them on.**
  If you add a PDP later, give the main image `id="mainPdpImage"`,
  thumbnails the class `pdp-thumb`, and the quantity control the class
  `qty-stepper` and this will work automatically.
- Contact form: honeypot check, required-field validation, EmailJS
  submission, success/error status message, and a 10-second cooldown on
  the submit button after a successful send

## Fonts

Loaded from Google Fonts in every page's `<head>`:
- **Marcellus** — display/heading serif
- **Jost** (300/400/500/600) — body text

## Running locally

No build step. Either open `index.html` directly, or serve the folder so
relative paths and EmailJS behave exactly like production:

```bash
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## Known gaps to close before launch

- `cart.html` is linked but not included/built yet
- Shop filters, sort dropdown, and pagination are visual only — no
  filtering/sorting logic is attached to the product grid
- The map on the contact page is a placeholder, not a real embed
- The footer newsletter form doesn't send anywhere yet — the "Subscribe"
  button just resets the field