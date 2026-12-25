# VĀYA — Calm Luxury Hospitality Frontend

Frontend-first **React + TypeScript + Vite + Tailwind CSS + Framer Motion** architecture for a boutique luxury hotel, fire kitchen, and nocturnal listening bar.

## Highlights

- **Strictly two themes:** `Day` (warm limestone) and `Night` (calm obsidian), synchronized between the navbar toggle and the Hero Ambient Light Dimmer.
- **Commercial-free fonts (SIL OFL):** `Noto Serif Display`, `Inter`, and `JetBrains Mono` bundled locally via `@fontsource` (zero CDN flakiness).
- **Zero keybind clutter:** Clean, intuitive luxury hospitality UX with `Escape` closing the reservation drawer.
- **Cross-niche landing mechanics:**
  - Full-bleed **Ambient Light Dimmer** (`07:00 → 02:00`) fading the hero from courtyard morning to candlelit restobar.
  - **Spatial Walkthrough** with numbered hotspot pins (`01–04`) and architectural spec sheet.
  - **Compose Your Night** capsule builder updating a live perforated **Evening Pass** ticket.
  - **Listening Room** spinning vinyl card (`Side A / Side B`) for the restobar.
- **MERN-ready architecture:** Edit one file ([brand.config.ts](src/config/brand.config.ts)) to rebrand, and point `VITE_API_BASE_URL` at your Express + MongoDB server when ready — [reservationService.ts](src/services/reservationService.ts) already switches automatically from local preview to `POST /api/reservations`.

## Commands

```bash
npm install
npm run dev
npm run build
npm run typecheck
```
