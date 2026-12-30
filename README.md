# Sharma Aluminium Udhog

Production-ready full-stack website and business management platform for **Sharma Aluminium Udhog** (Janakpur, Madhesh Province, Nepal).

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, MongoDB Atlas + Mongoose, Cloudinary, Framer Motion, React Hook Form, Zod, and jsPDF.

## Features

- **Bilingual Public Website (English & Nepali):** Home, About, Products (search/filter/sort/paginate), Product Details, Services, Projects Portfolio, Project Details (fullscreen lightbox), Gallery, Request a Quotation (NPR + reference image upload), Contact Us, Privacy Policy, and Terms.
- **No Fake Data:** Products use **Request Price** rather than invented prices. Contact details, WhatsApp number, logo, social links, hero/about copy, and testimonials are all managed dynamically in `/admin`.
- **Quotation Management:** Unique `SAU-YYMMDD-XXXX` reference generation, status workflow, itemized NPR line items, internal notes, history log, printable view, and downloadable PDF quotation (`jsPDF`).
- **WhatsApp Integration:** Floating button, header link, product/project inquiries, quotation confirmation follow-up, and contact page button — activated automatically once configured in Admin Settings.
- **Secure Admin Dashboard (`/admin`):** bcrypt password hashing, HTTP-only signed JWT session cookies, role checks on every protected API, rate limiting, security headers, activity logging, and full CRUD across all modules.
- **SEO Ready:** Dynamic metadata, `sitemap.xml`, `robots.txt`, Open Graph/Twitter cards, `LocalBusiness` and `Product` JSON-LD schema.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure:
   ```env
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/sharma_aluminium?retryWrites=true&w=majority
   AUTH_SECRET=<random-32+-character-secret>
   CLOUDINARY_CLOUD_NAME=<your-cloud-name>
   CLOUDINARY_API_KEY=<your-api-key>
   CLOUDINARY_API_SECRET=<your-api-secret>
   CLOUDINARY_UPLOAD_FOLDER=sharma-aluminium
   SEED_ADMIN_NAME=Administrator
   SEED_ADMIN_EMAIL=admin@yourdomain.com
   SEED_ADMIN_PASSWORD=<strong-password-min-8-chars>
   ```
3. Seed initial 16 categories, 6 services, default settings, and the initial `super_admin` account:
   ```bash
   npx tsx --env-file=.env.local scripts/seed.ts
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` — Start local dev server
- `npm run typecheck` — TypeScript strict typecheck
- `npm run lint` — ESLint check
- `npm test` — Automated unit tests (`node:test`)
- `npm run build` — Production build
- `npm run start` — Serve production build

## Deployment (Vercel + Existing Domain)

1. Push this repository to GitHub (`sharma-aluminium-udhog`).
2. Import the repository into **Vercel**.
3. Configure production environment variables (`NEXT_PUBLIC_SITE_URL`, `MONGODB_URI`, `AUTH_SECRET`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_UPLOAD_FOLDER`).
4. In MongoDB Atlas **Network Access**, allow Vercel deployments.
5. Deploy and verify the generated `.vercel.app` URL.
6. Add your **existing domain** in Vercel under **Project Settings → Domains**.
7. **Inspect your existing DNS records first** (especially MX/email records so email is not disrupted), then update only the `A` / `CNAME` records exactly as shown by Vercel.
8. Verify HTTPS/SSL is active, then test all public pages, `/admin` login, CRUD, Cloudinary uploads, quotation submission/PDF export, and WhatsApp links.

## Security Notes

- Never commit `.env.local` or any secrets.
- No public admin registration route exists.
- Every mutating admin API independently validates session authentication and role permissions.
