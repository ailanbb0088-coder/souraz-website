# SOURAZ Website V1.0

A static-first English B2B sourcing website starter for `souraz.com`, designed for Cloudflare Pages with a Pages Function for RFQ submissions.

## Included
- Responsive homepage and core pages
- Product category landing pages
- RFQ form and server-side validation
- Cloudflare Pages Function at `/api/rfq`
- D1 schema for enquiries
- Optional R2 file storage
- Optional Resend email notification
- Basic SEO metadata and canonical URLs

## Important before public launch
1. Replace draft legal pages with policies reviewed for your actual operating entity and data practices.
2. Configure Cloudflare D1 and R2 bindings.
3. Configure an email provider and verified sender domain before relying on email notifications.
4. Add a spam protection layer (Cloudflare Turnstile) before promoting the form publicly. The initial endpoint has validation but does not yet verify a Turnstile token.
5. Add an authenticated admin interface before managing enquiries in a browser. Do not expose D1 credentials or create a public list endpoint.
6. Test file upload limits, email delivery, privacy notices and mobile layouts.

## Deploy as a Cloudflare Pages project
This package is plain static HTML/CSS/JS with a Pages Function; no build command is required.

- Build command: leave blank
- Build output directory: `/` (or the repository root, depending on Pages setup)
- Root directory: `/`
- Production branch: `main`

If the Pages dashboard requires an output folder, set it to `.`. Commit the project contents (not the ZIP) to the GitHub repository.

## D1 setup
Create a D1 database named `souraz-rfqs`. Execute `schema.sql` in the D1 console.
Bind it to the Pages project using binding name `DB`.

## R2 setup
Create an R2 bucket named `souraz-rfq-files`. Bind it to the Pages project using binding name `FILES`.
If R2 is not configured, the form can still accept enquiries without attachments.

## Email notifications
Create a Resend account, verify a sender domain, then add these Pages environment variables:
- `RESEND_API_KEY`
- `NOTIFY_EMAIL`
- `FROM_EMAIL` (for example `SOURAZ Website <website@souraz.com>` after sender verification)

The function stores the enquiry first. Email delivery is a notification convenience and should be monitored separately.

## Current limitations
- No admin dashboard in this first scaffold.
- No automated customer confirmation email yet.
- No Turnstile server verification yet.
- Legal pages are draft templates and require review.
- Category pages contain starter copy; expand with genuine service details and evidence.
- No fabricated company address, certifications, factory counts, reviews or client logos are included.
