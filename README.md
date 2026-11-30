# barber_3D — UMBRAL / Barber Atelier

Fictional concept demo for JB Studio. Independent public repository, no paid APIs or services. Spanish/English. Four procedural 3D chapters, GSAP/Lenis scroll timeline, catalog, rule-based concierge, local bookings, and a public test dashboard with agenda, CRM, price editing, cash register and simulated event log.

## Run locally

Node 22. `npm install`, `npm run dev`. To build: `npm run build`.

## GitHub Pages (public repo, free)

In Settings > Pages > Build and deployment, select GitHub Actions. Run the Build and deploy demo workflow and check the deployment. No paid plans, API keys or subscriptions are required.

## Current limitations

Source prototype; npm registry was inaccessible during creation, so the build and browser render are not verified. The concierge uses deterministic rules, not AI. Bookings and edits persist only in localStorage for one browser; never enter real customer data. No actual authentication, Supabase, n8n, emails, WhatsApp, photo analysis, CAPTCHA, or real external transactions are connected. Admin is a clearly labeled sandbox. PDF printing is browser-local. 3D geometry is stylized and requires visual QA; map and full inventory/cash ledger not implemented. No existing portfolio files changed.

## Future architecture

Use tenant-scoped Supabase schema and server functions for reservations, with atomic overlap prevention, authoritative prices, and idempotency. Only expose safe public fields. n8n routes: /webhook/web3d-events, /webhook/ai-concierge, /webhook/admin-actions. Structured action JSON with explicit consent before transactions. All credentials remain server-side. No paid integrations without explicit authorization.

## Visual revision 0.3
The public experience now uses photography and scroll-linked 2.5D crossfades rather than procedural WebGL tools, faces or chairs. Gallery arrows select styles (not simulated full rotation). See PHOTOS.md for image sources, replacement filenames and the illustrative nature of the geometry overlay. No changes to the existing local booking/admin workflows. Stock photo download occurs on the free GitHub Actions build; the build does not call any paid API.

## Visual revision 0.4
Editorial photographic composition: main portrait, secondary profile, foreground tools, three service values, photographic style thumbnails, refined booking form and admin palette. The browser uses local JPG assets created by the existing prebuild script. To replace stock photographs with the custom campaign, upload the six optimized JPGs to public/media/ (ritual.jpg, technique.jpg, taper.jpg, fade.jpg, scissor.jpg, chair.jpg). The prebuild script retains those assets. Until then the design uses the existing stock sources. No model renders or paid APIs. Visual QA and deployment are separate from source changes.

## Visual revision 0.4.1
The six approved original campaign photographs are now committed as optimized local JPEGs. The build validates the local images and no longer downloads stock photographs. The gallery and hero use only these assets.

## 0.5 editorial landing
The hero contains the original ritual-tools photograph, followed by two separate image-led preview panels and a direct booking panel. All six campaign JPEGs retain their original color; no warm CSS filter is applied. Versioned filenames avoid reuse of older cached imagery. Existing gallery, appointments and admin sandbox remain intact.

## 0.6 daylight editorial layout
Original approved assets with a neutral white-balance SVG correction (not a physical relighting). The geometry chapter now uses a different adult portrait with illustrative white construction lines. The home preview panels use integrated photography and text. No paid services.

## 0.7 approved hero tools
The hero now uses the exact tools composition extracted from the approved visual reference, without its UI. Full scissor blades and razor remain visible with responsive contain framing; the existing neutral color treatment and other photos remain unchanged.
