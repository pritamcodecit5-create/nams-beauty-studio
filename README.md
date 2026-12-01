# NAM'S BEAUTY STUDIO UNISEX SALON — Website

A four-page static website (HTML, CSS, JavaScript). No build step, no frameworks, no database.

```
nams-beauty-studio/
├── index.html            Home
├── our-services.html     Services & price list
├── our-work.html         Photo gallery
├── online-booking.html   Enquiry form, contact details, map
├── css/style.css         All styling (brand colours are CSS variables at the top)
├── js/script.js          Menu, accordions, lightbox, form, animations
├── assets/
│   ├── logo.png          Your salon logo (resized copy of your original)
│   ├── salon-images/     Put downloaded photos here (see "Replacing images")
│   └── icons/            Favicon and phone home-screen icon
├── sitemap.xml
├── robots.txt
└── .htaccess             Clean URLs for Apache/cPanel hosting
```

## IMPORTANT — do this before you switch off the old website

All salon photographs currently load from the old Webador site's image server
(`primary.jwwb.nl`). **If the Webador subscription is cancelled, those photos can disappear
and the new site will show soft rose-gold placeholder tiles instead.** Download them first:

1. Open the existing site in a browser and save each photo (right-click → Save image), or
   open each address from the list at the bottom of this file.
2. Save them into `assets/salon-images/`.
3. Replace the remote address with your local copy. On a Mac/Linux terminal, from the project folder:

   ```bash
   sed -i 's#https://primary.jwwb.nl/public/n/e/y/temp-rnaawsqcqnltjonojlxg/#assets/salon-images/#g' index.html our-services.html our-work.html online-booking.html
   ```
   (On macOS use `sed -i ''` instead of `sed -i`.) Or use "Find and replace in files" in any code editor.
4. Open each page and check the photos still appear.

The social-sharing preview images (`og:image`) and the structured data also point at the remote
photo; change them the same way, using the full `https://www.namsbeautystudio.com.au/assets/salon-images/...` address.

## Running the website locally

Simplest: double-click `index.html`. Everything works except the clean `/our-services` style links
(locally the pages link to `our-services.html`, which always works).

Better (recommended): from the project folder run

```bash
python3 -m http.server 8000
```
then open http://localhost:8000.

## Editing text and prices

Open the page in any text editor (VS Code, Notepad++, TextEdit in plain-text mode).

- **Prices:** in `our-services.html` search for the service name. Each price is one line:
  `<li class="price-row"><span class="name">Layer Cut</span> ... <span class="price"><span class="from">From</span>$45</span></li>`
  Change the number only. For a fixed price delete `<span class="from">From</span>`.
- **Add a service:** copy one whole `<li class="price-row">…</li>` line and edit it.
- **Phone, email, address:** appear in the header/footer of every page, in `online-booking.html`,
  and in the structured data (`"telephone"`, `"address"`) near the top of `index.html`. Use find-and-replace across all files.
- **Opening hours:** none were supplied, so none are shown. When you have them, add a line to the
  footer and `online-booking.html`, and add `"openingHoursSpecification"` to the JSON-LD in `index.html`.
  Don't publish hours that aren't accurate.
- **Colours and fonts:** change the variables at the top of `css/style.css`.

## Replacing images

- **Gallery:** in `our-work.html` each photo is one `<figure>`; change the `src` and `alt`.
  Add a photo by copying one `<figure class="gallery-item reveal">…</figure>` block. The viewer
  and previous/next buttons pick up new photos automatically. Better descriptions in `alt`
  (e.g. "Balayage on long brown hair") help accessibility and Google Images.
- **Home page photos:** the "Where beauty meets self-care" pair and "Journey of passion" photo are
  in `index.html` — change the `src`. If a photo isn't the one you expected, swap it there.
- **Logo:** replace `assets/logo.png` (keep it square).

## Connecting the contact form

Out of the box, "SEND APPOINTMENT ENQUIRY" checks the fields, then opens WhatsApp to your number
with the details filled in. The customer presses send, so it works with no server, and nobody is told
they're booked.

To receive enquiries by email instead:

1. Create a free form endpoint at [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) (use namsbeauty7@gmail.com).
2. In `online-booking.html` find `data-endpoint=""` on the `<form>` and paste your endpoint, e.g.
   `data-endpoint="https://formspree.io/f/xxxxxxx"`.
3. Submit a test enquiry. If sending fails, visitors are offered WhatsApp as a fallback.

## Deploying

Any static host works. Easiest options:

- **Netlify / Cloudflare Pages (free):** drag the `nams-beauty-studio` folder into the dashboard. Clean URLs work automatically.
- **Traditional hosting (cPanel, VentraIP, Crazy Domains, etc.):** upload the *contents* of the folder
  (including the hidden `.htaccess`) into `public_html` using the File Manager or FTP.

## Connecting www.namsbeautystudio.com.au

1. Deploy first and test on the temporary address your host gives you.
2. Find where the domain is registered (your Webador account, or a registrar such as VentraIP/GoDaddy).
   The domain currently points at Webador.
3. At your new host, add the domain (`www.namsbeautystudio.com.au`) and note the DNS records it asks for.
   - Netlify/Cloudflare: usually a `CNAME` for `www` to the host's address, plus their instructions for the bare domain.
   - cPanel: an `A` record for the host's IP address for both `@` and `www`.
4. Update those records at the registrar's DNS settings and remove the old Webador records.
   Changes can take from minutes to 48 hours.
5. Turn on free HTTPS in the host (usually one click).
6. For Apache hosts, open `.htaccess` and remove the `#` on the four redirect lines to force https + www.
7. Only after the new site is live, cancel Webador (after downloading your photos — see above).

If the domain also runs email, don't remove any `MX` records. The salon address is a Gmail address, so this likely doesn't apply.

## After launch (local SEO)

- Submit `https://www.namsbeautystudio.com.au/sitemap.xml` in Google Search Console.
- Check your Google Business Profile lists the same address, phones and website.
- Page titles, descriptions, canonical links, Open Graph tags and `BeautySalon` structured data are already included.
  No ratings, reviews, awards or opening hours are claimed in the markup, because none were supplied.

## Original photo addresses (for downloading)

Base: `https://primary.jwwb.nl/public/n/e/y/temp-rnaawsqcqnltjonojlxg/`

Home/story (note: `final-salon-pic-high-0wqus7.jpg` and `final-salon-pic-high.jpg` are the logo artwork and are no longer used): `img-20260730-wa0015-standard-s4xpkr.jpg`, `img-20260730-wa0032-high.jpg`, `untitled-high-a96ttk.jpg`

Gallery (18): `whatsapp-image-2026-07-30-at-10-17-44-pm-standard.jpg`, `whatsapp-image-2026-07-30-at-10-17-44-pm-1-standard.jpg`, `1000061924-standard.jpg`, `1000061929-standard.jpg`, `1000061920-high.jpg`, `whatsapp-image-2026-07-30-at-10-14-22-pm-standard.jpg`, `whatsapp-image-2026-07-30-at-10-14-21-pm-1-standard.jpg`, `whatsapp-image-2026-07-30-at-10-10-52-pm-high.jpg`, `whatsapp-image-2026-07-30-at-10-10-53-pm-3-standard.jpg`, `whatsapp-image-2026-07-30-at-10-10-54-pm-standard.jpg`, `1000061923-standard.jpg`, `1000061938-standard.jpg`, `1000061937-standard-darucl.jpg`, `1000061989-standard.jpg`, `1000061933-standard.jpg`, `1000061990-high-of4f7u.jpg`, `chatgpt-image-oct-2-2026-05_11_00-pm-standard.png`, `1000061988-standard.jpg`
