# M & D Lawn Care — Website

A fast, mobile-first static website for M & D Lawn Care of Warsaw, Indiana.
Plain HTML + CSS + a small vanilla JS file. No frameworks, no build step.

## Files

```
site/
├── index.html          Home page
├── services.html       All services, one section each
├── about.html          Company story and values
├── service-area.html   Towns served + Google Map placeholder
├── contact.html        Phone, hours, and estimate-request form
├── thank-you.html      Shown after the form is submitted
├── favicon.svg         Green grass-blade icon
├── robots.txt          Search engine rules
├── sitemap.xml         Sitemap (update the domain — see below)
├── css/styles.css      All styling
└── js/main.js          Mobile menu, form validation, footer year
```

## Deploy to Netlify (drag and drop)

1. Go to https://app.netlify.com/drop
2. Drag the entire `site` folder onto the page.
3. That's it — Netlify gives you a live URL immediately. You can attach a
   custom domain later under **Site settings → Domain management**.

The contact form works automatically on Netlify (it has the
`data-netlify="true"` attribute). Submissions show up in the Netlify
dashboard under **Forms**. To get them emailed to you, open
**Forms → Form notifications** and add an email notification.

> Deploying somewhere other than Netlify? The form's validation still works,
> but you'll need a form backend (e.g. Formspree: change the form's `action`
> in `contact.html` to your Formspree endpoint and remove `data-netlify`).

## How to update the phone number

The number appears as both a clickable link (`tel:+15744530006`) and display
text (`(574) 453-0006`). To change it everywhere, run a find-and-replace
across all `.html` files (and `js/main.js`, which mentions it once in the
form confirmation message):

- Replace `+15744530006` with `+1` + your new 10-digit number (no spaces)
- Replace `(574) 453-0006` with the new number formatted for display

## How to add or edit services

Services live in two places:

1. **Home page preview** (`index.html`): find the `services-grid` section.
   Each service is one `<div class="service-card">…</div>` block — copy an
   existing block, edit the heading, text, and photo placeholder.
2. **Services page** (`services.html`): each service is one
   `<div class="service-section" id="...">…</div>` block with a heading,
   paragraph, and a 3-item bullet list. Copy a block and edit it. Give it a
   unique `id` so you can link straight to it (e.g. `services.html#mowing`).
3. Also add the new service as an `<option>` in the **Service Needed**
   dropdown in `contact.html`.

## How to swap in real photos

1. Create an `images/` folder inside `site/` and put your photos there.
   Resize them first (1200px wide is plenty; use JPG, roughly 100–300 KB each)
   so the site stays fast — https://squoosh.app is a free resizer.
2. Find a placeholder like:
   ```html
   <div class="photo-placeholder">[PHOTO: mower striping a residential lawn]</div>
   ```
   and replace it with:
   ```html
   <img src="images/mowing.jpg" alt="M & D crew mowing a lawn in Warsaw, Indiana" style="border-radius: 8px;">
   ```
   Write a short, honest description in the `alt` text — it helps both
   accessibility and local SEO.
3. **Hero background** (home page): in `css/styles.css`, find the `.hero`
   rule and replace the `background: linear-gradient(...)` line with:
   ```css
   background: url('../images/hero.jpg') center / cover no-repeat;
   ```
   The dark overlay that keeps the text readable is already in place.

## Google Map (Service Area page)

Open `service-area.html` and find the `map-placeholder` section. The HTML
comment there explains both options:

- **No API key:** in Google Maps, search "Warsaw, Indiana" → Share → *Embed a
  map* → copy the `<iframe>` and paste it in place of the placeholder.
- **With your Maps Embed API key:** uncomment the iframe in the file and
  replace `YOUR_API_KEY`.

## Before you launch — small checklist

- [ ] Replace `YOUR-DOMAIN.com` with the real domain in: every page's
      `og:url` / `og:image` meta tags, `robots.txt`, and `sitemap.xml`.
- [ ] Add an `images/og-image.jpg` (1200×630) — this is the preview image
      shown when the site is shared on Facebook.
- [ ] Confirm the business hours in `contact.html` and the footers.
- [ ] Replace the placeholder testimonials in `index.html` with real ones
      (with the customers' permission).
- [ ] Swap photo placeholders for real photos (see above).
- [ ] Set up a free Google Business Profile and link it to the site — for a
      local service business this matters as much as the site itself.
