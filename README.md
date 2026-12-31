# Savoir Public School — Rewa demo

Presentation-only Next.js / React / Tailwind project. School name and city were supplied; programs, facilities, notices, imagery and forms are illustrative. Verify all facts, school branding, address, class range and contact details before public use. No official affiliation is claimed.

## Run locally
Install Node.js 20.9+ and npm. In this folder run:
```
npm install
npm run dev
```
Open http://localhost:3000. For production run `npm run build` then `npm start`.

## Deploy
Upload this project to a GitHub repository and import it into Vercel as a Next.js project. Use the project root containing package.json. Install command: npm install; build command: npm run build. Do not upload node_modules or .next. A static file host cannot run this Next.js server without static export configuration.

## Edit
`data/school.js` contains school details, navigation, gallery, facilities, notices and programs. `app/layout.js` contains SEO metadata. `app/globals.css` contains styling and responsive animations. `components/SchoolSite.js` contains the interactive components.

Images are remote Unsplash-style placeholders loaded over the internet, not verified photos of the school. Google Fonts and Maps also require internet. Replace images with licensed school photos before official use. Form submissions are simulated in the browser; no data is sent or stored. Connect a secure backend with consent and validation before collecting real student data. Contact button opens the contact section; no phone or WhatsApp number has been invented. Add verified details and wire a WhatsApp link before enabling messaging.

## Management portal
Visit `/admin` to sign in, publish, edit or delete notices. Notices are stored in PostgreSQL and appear on the public site. Without configuration, the site displays sample notices and admin sign-in is disabled.

1. Create a PostgreSQL database and set DATABASE_URL in your hosting environment.
2. Set ADMIN_PASSWORD to a long unique password and SESSION_SECRET to at least 32 random characters. See .env.example; use .env.local for local development. Keep secrets out of Git.
3. Run npm install, then npm run dev (or npm run build && npm start). The notice table is created automatically. Deploy on a Node.js-capable host with PostgreSQL, not static-only hosting. Use HTTPS in production.
4. Share the admin password only with authorized management. Sessions expire after 8 hours. Change the password and rotate SESSION_SECRET to invalidate existing sessions. Configure hosting-level login rate limiting before public deployment; this demo has no built-in rate limiting or individual staff accounts. No system can guarantee exclusive access if credentials are shared or compromised.

Admin setup and database integration have not been tested against a live database. The original enquiry forms remain demo-only.
