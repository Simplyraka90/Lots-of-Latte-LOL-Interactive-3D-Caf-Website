# Lots of Latte — LOL
Unofficial café website concept developed by [Rachix Studio](https://rachixstudioweb.vercel.app/).

## Start
Extract ZIP; open the folder that contains `package.json` in VS Code. Node 22 LTS recommended.

```sh
npm install
npm run dev
```
Open http://localhost:3000. Demo admin: http://localhost:3000/admin.

## Features
Persistent R3F canvas; CSS sticky hero with ScrollTrigger progress and Lenis desktop scrolling; manual controls on short/reduced-motion viewports; procedural glass, liquid layers, ice, beans and pour; hot cup/steam viewer and orbit controls; menu, gallery, reviews, local inquiry forms and menu/request admin. Nine locally stored AI-generated WebP concept photos. No real café photos or verified official menu prices supplied.

## Configure
Business details and initial menu: `data/cafe.ts`. Local demo overrides are stored in browser localStorage (`lol-cafe-demo`); clear site data to reset. No real booking, ordering, payments, authentication, or messages. Use sample contact details only. Café rating/address/hours from supplied listing, not independently verified. Do not publish as official without approval. Robots blocks indexing by default. Replace demo visuals and verify café data before publication.

## Deploy and verify
`npm run typecheck` and `npm run build`; import repo into Vercel (Next.js framework). Set NEXT_PUBLIC_SITE_URL to approved domain. GitHub workflow checks typecheck/build. No dependency installation or live browser verification in authoring environment due to registry DNS failure. Static syntax checks only. Advanced fluid simulation, dedicated food explosion, fully accurate optical glass, final tabletop transition, live admin integrations, offer editing, official social links, and complete animation/physical-device verification are not implemented. Model is original procedural geometry, not an authentic product model.

## V2 responsive update
Playfair Display and DM Sans (Google Fonts, system fallbacks offline); responsive hero camera framing based on canvas aspect and expansion; shorter mobile scroll track; manual stages on compact viewports; larger touch targets, responsive menu cards and navigation; reduced-motion CSS. Browser rendering and performance remain unverified.
