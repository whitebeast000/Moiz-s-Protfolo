# Abdul Moiz portfolio (Next.js, App Router)

## Run
Node 20+. `npm install`, `cp .env.example .env.local`, `npm run dev`. Also `npm test`, `npm run build`.

## Update content
Everything is in `content/site.ts`; layout code doesn't need to change.
- **Project:** add or edit an object in `projects`.
- **Experience, education, skills, certificates:** edit the matching list.
- **Résumé:** `/resume` is generated from the same data. Print it to save a PDF.
- **Screenshots:** add `public/projects/flexgo.png`, `vanishchat.png`, `pawfect.png` (4:3 works best). A fallback shows until then.

## Fill in before launch
`TODO` values are highlighted in dev and hidden in production.
1. `profile.availability`: roles wanted, location or remote, start date.
2. Each project's `role`: solo or team, and your part.
3. VanishChat `stack` and `decisions`: framework, backend, how messages expire.
4. Confirm the other claims match what you did, since interviewers will ask.

## Contact form
Create a free key at resend.com, set `RESEND_API_KEY` and `CONTACT_TO`. The `onboarding@resend.dev` sender only delivers to your Resend account's own email, so sign up with the `CONTACT_TO` address or verify a domain and change `from` in `app/api/contact/route.ts`. Without a key, visitors are shown your email address. There is a honeypot but no rate limiting; add it (e.g. Vercel Firewall) if spam appears.

## Deploy on Vercel
Push to GitHub, import the repo at vercel.com, add the variables from `.env.example`, deploy. Set `NEXT_PUBLIC_SITE_URL` to your final address so share previews and the sitemap use it, then redeploy.

## Structure
`app/` pages, API, SEO files. `components/` UI. `content/` your data. `lib/` helpers. `tests/` Vitest.
