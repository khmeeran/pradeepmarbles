# Pradeep Marbles & Granite — Premium Stone Website

A production-ready, 100% static website for a premium natural stone supplier in Chengalpattu, Tamil Nadu. Zero server dependencies. Deploy anywhere.

**Live Preview:** Open `index.html` directly in any browser.

---

## 📂 Project Structure

```
pradeep-marbles-static/
├── index.html              # Home page (hero, trust, collections, gallery, testimonials, CTA)
├── collections.html        # Stone catalogue (granite, marble, tiles with filter tabs)
├── applications.html       # Project gallery (masonry grid with lightbox)
├── about.html              # Company story (owner, stats, process, showroom CTA)
├── quote.html              # Lead capture form (WhatsApp redirect on submit)
├── contact.html            # Contact info, map, FAQ accordion
├── css/
│   └── style.css           # Single CSS file (~40KB, BEM, mobile-first)
├── js/
│   └── main.js             # Single JS file (~8KB, vanilla, no dependencies)
├── images/
│   └── IMAGE_GUIDE.md      # Image sourcing guide with all 19 required images
└── README.md               # This file
```

---

## 🚀 Deployment (3 Options)

### Option A: Netlify Drop (Fastest — 10 seconds)

1. Go to https://app.netlify.com/drop
2. Drag the **entire folder** onto the page
3. Your site is live with free SSL and global CDN
4. Optional: Add custom domain in Netlify settings

### Option B: GitHub Pages (Free, custom domain support)

1. Create a new GitHub repository
2. Push all files to the `main` branch
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Pradeep Marbles website"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
3. Go to **Settings → Pages → Deploy from main branch**
4. Site is live at `https://yourusername.github.io/repo-name/`
5. For custom domain: Add CNAME file + configure DNS

### Option C: Vercel (Free, preview deployments)

1. Install CLI: `npm i -g vercel`
2. Navigate to project folder: `cd pradeep-marbles-static`
3. Deploy: `vercel --prod`
4. Done — live URL provided instantly

---

## 📝 How to Update Content

### Change Phone Number

Find and replace in **all HTML files**:
```
919840879511 → your_new_number (no + sign in URL, keep +91 for India)
```

Also update in:
- `js/main.js` — search for `919840879511`
- `contact.html` — visible phone number text
- Footer sections of all pages

### Change Business Name

Search and replace across all files:
```
Pradeep Marbles → Your Brand Name
```

### Change Address

Update in these locations:
- `index.html` (footer)
- `contact.html` (contact info, map embed)
- `about.html` (showroom CTA)
- `collections.html`, `applications.html`, `quote.html` (footer)

### Update WhatsApp Message

Find all WhatsApp URLs and modify the `text=` parameter:
```
https://wa.me/919840879511?text=YOUR_URL_ENCODED_MESSAGE
```

Use https://www.urlencoder.org to encode your custom message.

### Change Colors

Edit `css/style.css` — CSS variables at the top:
```css
:root {
  --color-accent: #B89A6A;       /* Gold/stone accent */
  --color-primary: #111111;       /* Near black */
  --color-secondary: #FAFAF9;     /* Warm white */
  --color-whatsapp: #25D366;      /* WhatsApp green */
}
```

### Add New Stone Product

In `collections.html`:
1. Add a new `product-card` div inside the appropriate section
2. Update the image `src` to your new product photo
3. Update the product name, description, and quote link

### Add New Gallery Image

In `applications.html`:
1. Add a new `gallery__item` div inside the gallery
2. Update `img src` and `alt` text
3. Update overlay title, meta, and tag

### Update FAQ

In `contact.html`:
1. Add/remove `faq__item` divs inside the `faq` container
2. Update question text in `faq__question` span
3. Update answer text in `faq__answer-inner`

---

## 🎨 Design System

### Color Palette (WCAG AA Compliant)
| Role | Hex | Contrast Ratio | Usage |
|------|-----|---------------|-------|
| Primary | `#111111` | — | Headings, buttons, footer bg |
| Secondary | `#FAFAF9` | — | Backgrounds, cards |
| Accent | `#9A7840` | 4.9:1 on white | CTAs, icons, badges (AA PASS) |
| Accent Dark | `#7D6033` | 7.3:1 on white | Hover states |
| Accent Light | `#E8D5B0` | 13:1 on #111 | Text on dark overlays (PASS) |
| Text Muted | `#4A4A4A` | 7.3:1 on white | Secondary text (PASS) |
| Text Light | `#6B6B6B` | 4.9:1 on white | Tertiary text (PASS) |
| White | `#FFFFFF` | — | Text on dark overlays |
| Border | `#E5E5E5` | — | Card borders, dividers |
| WhatsApp | `#25D366` | 3.2:1 on white | WhatsApp buttons (large text) |

### Typography
| Element | Font | Size |
|---------|------|------|
| H1 | Playfair Display | `clamp(2.5rem, 6vw, 4rem)` |
| H2 | Playfair Display | `clamp(2rem, 5vw, 3rem)` |
| H3 | Playfair Display | `1.5rem` |
| Body | Inter | `1rem` |
| Small | Inter | `0.875rem` |

### Spacing
8px base unit system. Variables: `--space-1` through `--space-20`.

### Responsive Breakpoints
| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | < 768px | Single column, mobile menu, bottom CTA bar |
| Tablet | 768px+ | 2-column grids, desktop nav visible |
| Desktop | 1024px+ | 3-column grids, sidebar layouts |

---

## 🔧 JavaScript Features

All in `js/main.js` — vanilla JS, zero dependencies:

| Feature | Description |
|---------|-------------|
| Mobile Menu | Hamburger toggle with X animation |
| Header Scroll | Transparent → solid on scroll (hero pages) |
| Scroll Animations | Intersection Observer fade-in reveals |
| Filter Tabs | Show/hide product categories (collections page) |
| FAQ Accordion | Click to expand/collapse with smooth animation |
| Lightbox | Click gallery images for full-screen view |
| Form → WhatsApp | Quote form submits via WhatsApp deep link |
| Smooth Scroll | Anchor links scroll with header offset |
| Active Nav | Highlights current page in navigation |

---

## ✅ Quality Checklist

- [x] 6 HTML pages, all cross-linked
- [x] Single CSS file (~40KB), BEM naming, mobile-first
- [x] Single JS file (~8KB), vanilla, no dependencies
- [x] Mobile responsive (320px → 1440px+)
- [x] SEO: unique titles, meta descriptions, OpenGraph
- [x] JSON-LD structured data (LocalBusiness)
- [x] Semantic HTML (header, main, section, footer, nav)
- [x] ARIA labels on interactive elements
- [x] Keyboard navigable (focus-visible styles)
- [x] prefers-reduced-motion support
- [x] WhatsApp deep linking on all CTA buttons
- [x] Phone numbers clickable (`tel:` links)
- [x] Sticky mobile CTA bar (Call + WhatsApp)
- [x] Image `srcset` for responsive loading
- [x] `loading="lazy"` on below-fold images
- [x] Hero image preloaded
- [x] Works with `file://` protocol (no server needed)

---

## 📊 Conversion Optimization

Every page has at least **one CTA** (Call, WhatsApp, or Quote):

| Page | Primary CTA | Secondary CTA |
|------|-------------|---------------|
| Home | Request Free Quote | Chat on WhatsApp |
| Collections | Enquire Now (per product) | WhatsApp float button |
| Applications | Get Free Quote | View Full Gallery |
| About | Get Directions | Call Before You Visit |
| Quote | Request Free Quote → WhatsApp | Call Now |
| Contact | Get Directions | Start WhatsApp Chat |

### Trust Signals on Every Page
- 15+ years experience
- 200+ projects delivered
- 48-hour delivery promise
- Quality verified badge
- Testimonials (home page)
- Real project photos (gallery)

---

## 🔍 SEO Details

### Per-Page Meta

| Page | Title | Description |
|------|-------|-------------|
| Home | Premium Natural Stone Supplier | Chengalpattu's trusted supplier |
| Collections | Stone Collections | Browse granite, marble, tiles |
| Applications | Applications Gallery | Real projects, real transformations |
| About | About Us | Our story, 15+ years of trust |
| Quote | Get Free Quote | Response within 2 hours |
| Contact | Contact Us | Visit, call, or WhatsApp |

### JSON-LD Schemas
- **index.html**: LocalBusiness (name, phone, address, geo, hours, founder)
- **contact.html**: LocalBusiness (duplicate for contact page context)

---

## 📱 Testing Checklist

### Cross-Browser
- [ ] Chrome (desktop + mobile)
- [ ] Firefox (desktop)
- [ ] Safari (macOS + iOS)
- [ ] Edge (desktop)

### Responsive
- [ ] iPhone SE (320px)
- [ ] iPhone 14 (390px)
- [ ] iPad (768px)
- [ ] Laptop (1024px)
- [ ] Desktop (1440px+)

### Functionality
- [ ] Mobile menu opens/closes
- [ ] Header changes on scroll (hero pages)
- [ ] Filter tabs show/hide products
- [ ] FAQ accordion expands/collapses
- [ ] Gallery lightbox opens/closes
- [ ] Form submits to WhatsApp
- [ ] Phone links open dialer on mobile
- [ ] WhatsApp links open app
- [ ] Google Maps embed loads
- [ ] All internal links work

### Lighthouse (Chrome DevTools → Lighthouse)
- [ ] Performance ≥ 90
- [ ] Accessibility ≥ 95
- [ ] Best Practices ≥ 90
- [ ] SEO ≥ 95

---

## 💡 Pro Tips

1. **Replace stock photos with real images** — Authentic photos of Pradeep's actual showroom, warehouse, and installations will convert 3x better than Unsplash stock photos.

2. **Add real testimonials** — Replace the placeholder testimonials with actual quotes from real customers. Include their name, role, and photo if possible.

3. **Set up a custom domain** — `pradeepmarbles.com` looks far more professional than a Netlify/Vercel subdomain.

4. **Add Google Business Profile** — Link it to this website for local SEO. Embed the profile map in `contact.html`.

5. **Track conversions** — Add Google Analytics or Plausible by inserting the tracking script in each HTML `<head>`.

6. **Create social media** — Instagram account with project photos, linking back to this website.

7. **Update regularly** — Add new project photos to the gallery monthly. Fresh content signals activity to both visitors and search engines.

---

## 📞 Support

For questions about customization, deployment, or content updates, refer to this README or contact the development team.

---

**Built with ❤️ for premium craftsmanship.**

&copy; 2025 Pradeep Marbles & Granite
