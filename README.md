# Shri Hari Ram Dham

Hotel enquiry website for Shri Hari Ram Dham in Vrindavan, built with React, TypeScript and Vite. Guests review a prefilled WhatsApp message and choose whether to send it. The site does not store enquiries or confirm reservations.

## Development

Use Node.js 22.12 or later with npm.

```sh
npm ci
npm run dev
```

The development server starts at `http://localhost:3000`. The project includes nodemon, which restarts Vite when `package.json`, `package-lock.json` or `tsconfig.json` changes. Vite handles live updates to React components and styles.

Use `npm test` to check dates, estimates, room limits and WhatsApp messages, `npm run typecheck` to check the source, `npm run build` to type-check and build the production site, and `npm start` to preview the build.

The fonts are bundled locally. Card tilt and text flips follow the device’s reduced-motion preference.

## Rooms and enquiries

Guests can compare rooms at `/rooms` and open either category directly.

| Page                      | Rooms | Planning occupancy per room | Rate per room per night |
| ------------------------- | ----: | --------------------------: | ----------------------: |
| `/rooms/premium-double`   |     6 |                    2 guests |             From ₹1,000 |
| `/rooms/premium-four-bed` |     4 |                    4 guests |           Around ₹1,400 |

The planner at `/book` supports a mix of rooms and multiple nights. Use `/book?room=all` for a group, `/book?mode=day` to request a day-use quote, or `/book?mode=flexible` for an estimate without dates. Existing guests can ask for changes or cancellation terms at `/contact?booking=existing`.

The hotel handles availability, changes and confirmations by phone or WhatsApp. The website has no reservation database or payment processing. Estimates use the displayed rates, with no automatic discounts, tax calculation or extras. Confirm occupancy, room layout, timings, final prices and policies with the operator. Parking is listed as available. Other amenities are requests for the hotel to check.

Update the contact details, rooms, rates and preferences in `src/data/hotel.ts`. Pricing and message logic lives in `src/data/stay.ts`. When rates or room counts change, update the expected values in `tests/stay.test.mjs` and the table above.

## Identity and photos

The original hotel logo is in `public/images/logo.png`. The header, footer and location card use a smaller copy on most displays. When the logo changes, export matching copies into `public/` as `favicon.ico` (16, 32 and 48 px), `favicon.png` (96 px) and `apple-touch-icon.png` (180 px).

The room and courtyard visuals are illustrative. The four room photographs below are stored in `public/images` under the [Unsplash License](https://unsplash.com/license).

| Local file              | Photo credit                                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `premium-double.webp`   | [Hari’s Court Hotel](https://unsplash.com/photos/hotel-bedroom-with-wooden-bed-frame-aGn__41AnGk)                  |
| `room-detail.webp`      | [Hotel Lal Garh Fort and Palace](https://unsplash.com/photos/a-bed-in-a-room-with-a-wooden-head-board-tO7pqpoL3BU) |
| `premium-four-bed.webp` | [Mky Moody](https://unsplash.com/photos/a-hotel-room-with-two-beds-nJ98PzYapKM)                                    |
| `bedside-lighting.webp` | [Sidath Vimukthi](https://unsplash.com/photos/bedside-lamps-in-cozy-bedroom-NvB0xgIZcgc)                           |

To use real room photos, replace these files with WebP photos using the same names or update the paths and alternative text in `src/data/hotel.ts`. Update the illustrative captions in `src/pages/Rooms.tsx`, `src/pages/Booking.tsx` and `src/pages/Pages.tsx` for the photos you replace.

## Deployment

Set `hotel.siteUrl` to the production origin to enable canonical URLs. Confirm the facilities and policies with the operator before publishing them.

Vercel runs `npm ci` and `npm run build` and serves `dist` using the Vite preset in `vercel.json`. The rewrite supports direct links to client-side routes such as `/rooms` and `/contact`. Commit `package-lock.json` with dependency changes. Generated output stays out of Git.
