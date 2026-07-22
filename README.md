# Mariya & Hamza · Wedding Invitation Site

A single-page animated digital invitation, themed off the physical card set (pista green, gold foil, botanical borders). No build step, plain HTML/CSS/JS, so it deploys to Vercel as-is.

## What's in it
- **Curtain gate**: two pistachio curtain panels meet at a small bow at the top; tap to open and they part left and right like a stage curtain, popping the invitation into view
- **Hero**: the Haa-Meem logo, names, dates
- **Two live countdowns**: one to the Nikah (Fri 7 Aug, 7:30 PM IST), one to the Valima (Sun 9 Aug, 9:00 PM IST)
- **Event cards** for both ceremonies, each with venue and a "Get Directions" link straight to Google Maps
- **Dua / blessing section**
- **Ambient rose petals and leaves** falling in the background, scroll-triggered reveals, and drawn floral dividers throughout (GSAP + ScrollTrigger, loaded via CDN)
- Respects `prefers-reduced-motion`

## Deploy to Vercel, pick one

**Fastest (no account setup needed to preview):**
1. Go to https://vercel.com/new
2. Drag the whole `wedding-invite` folder onto the page
3. Deploy, done in about 10 seconds, you get a live `.vercel.app` link

**CLI:**
```bash
npm i -g vercel
cd wedding-invite
vercel --prod
```

**GitHub (best if you want to keep editing):**
1. Push this folder to a new GitHub repo
2. Go to vercel.com/new, import the repo
3. Framework preset: "Other" (it's static, no build command needed)

## To customize
- **Names / dates / venues**: edit the text directly in `index.html`
- **Colors**: all in the `:root` block at the top of `style.css`. The curtain uses `--sage`, `--sage-light`, and `--sage-deep` for its stripes and `--gold` for the fringe
- **Countdown targets**: the two `initCountdown(...)` calls at the bottom of `script.js`
- **Logo**: it's embedded directly inside `index.html` as a base64 WEBP image with a transparent background (`<img class="monogram__logo" src="data:image/webp;base64,...">`), so it sits directly on the page color instead of showing a box, and never breaks if you move or re-download just the HTML file on its own. To swap it for a new version: remove its background, resize to about 560px wide, save as WEBP, base64-encode it, and replace the string inside that `src` attribute.

## Custom domain
Add one for free after deploying: Vercel dashboard, your project, Settings, Domains.
# Marriage
