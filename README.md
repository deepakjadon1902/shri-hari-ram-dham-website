# Shri Hari Ram Dham

A React, TypeScript and Vite hospitality enquiry website. Enquiries open WhatsApp; they do not confirm reservations.

## Development

Install dependencies with `pnpm install`, then run `pnpm dev`. Run `pnpm build` for a type-checked production build and `pnpm start` to preview that build.

## Content and deployment

Update verified hotel details and room categories in `src/data/hotel.ts`. Room pages are generated from the room array. Replace the illustrative images in `public/images` with authorized property photographs and update their captions. Set `hotel.siteUrl` to the verified production origin to enable canonical URLs. Add a sitemap with absolute production URLs after the domain is known. Add verified policies and facilities before publishing them. Vercel deployment uses the Vite build and SPA rewrite in `vercel.json`.

The contact form opens a prefilled WhatsApp message. Guests must press Send in WhatsApp; no data is stored by this website. Confirm the property's privacy and legal text with the operator before publishing a formal policy.
