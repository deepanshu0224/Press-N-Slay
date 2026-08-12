# GLAZED. — Add-on Nail Sets

A React + Vite site for a press-on nail shop, with orders handed off to WhatsApp.

## Structure

```
src/
  components/       One component per file
    Header.jsx          Sticky nav + mobile menu
    Home.jsx             Landing page (hero + "why" section)
    WhyItem.jsx           Single scroll-reveal "why" card
    Catalog.jsx          Shade wall with finish filter
    ProductCard.jsx      Single product card
    Contact.jsx          Contact page + WhatsApp form
    FloatingWhatsApp.jsx  Bottom-right WhatsApp bubble
    Nail.jsx              Decorative gradient nail shape
    WhatsAppIcon.jsx      Inline WhatsApp SVG icon
  hooks/
    useReveal.js         IntersectionObserver scroll-in hook
  utils/
    whatsapp.js          wa.me link + message builders
  data/
    products.js          Product catalog + "why" copy
  styles/
    glazed.css           All site styles (extracted from the old <style> tag)
  config.js               WhatsApp number + site info — edit this to rebrand
  App.jsx                 Page router (home / catalog / contact)
  main.jsx                React entry point
index.html
package.json
vite.config.js
```

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build      # production build → dist/
npm run preview   # preview the production build
```

## Customize

- **Phone number / hours / Instagram / brand name** → `src/config.js`
- **Products, prices, shade colors, finishes** → `src/data/products.js`
- **Colors, fonts, spacing** → `src/styles/glazed.css` (CSS variables at the top of `.glazed`)

Everything else (icons, page logic, animations) lives in its own component file under
`src/components/`, so you can edit or swap a single piece without touching the rest.
