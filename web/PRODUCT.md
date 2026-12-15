# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Brokers, property owners, prospective tenants, and development partners evaluating KBR Real Estate Group's holdings and pipeline.

## Product Purpose
Present KBR Real Estate Group's owned and managed real estate portfolio and development pipeline, and let brokers, owners, tenants, and partners learn about the firm and get in touch. Success means the site reads as credible and institutional to these professional audiences and converts their interest into inquiries.

## Positioning
A small, privately held, family-run real estate firm (founded 2018, Metuchen, NJ) that directly owns and manages a geographically diverse portfolio, including a flagship regional mall — a hands-on, personally accountable operator, not an anonymous institutional landlord.

## Operating Context
Property and pipeline data is published from a Google Sheet (separate tabs for Commercial Holdings, Residential Holdings, and Future Projects) and fetched as CSV at request time (`web/lib/fetch-listings.ts`). The site is a Next.js app with a contact form, a dedicated pipeline/developments section, and Vercel Analytics.

## Capabilities and Constraints
- Owns and directly manages 29 holdings: 17 commercial, 12 residential, across Northwest Arkansas, Oklahoma, New Jersey, Texas, Arizona, and India.
- 4 development projects in the pipeline.
- Flagship asset: Shawnee Mall, Oklahoma.
- Listing and pipeline content is sourced live from the Google Sheet; copy and figures must not be edited directly in code without updating the source of truth.
- Photography must be real photos of the actual properties. No stock or AI-generated images may stand in for a property photo; where a real photo isn't available yet, the design must leave a clearly marked, labeled slot rather than fabricate one (e.g., the Air Ranch site plan image is currently missing and pending).

## Brand Commitments
- KBR monogram logo.
- Color identity: near-black `#0A0A0C`, bronze/gold `#C5A880` (a darker `#7E6239` for text on light/alabaster backgrounds), alabaster backgrounds.
- Typography: Playfair Display for headings, Plus Jakarta Sans for body text.
- This identity is confirmed and binding; current work is refinement of it, not replacement.

## Evidence on Hand
- Live property/pipeline data via published Google Sheet CSV exports (`web/lib/fetch-listings.ts`).
- Local image overrides and site-plan assets in `web/public/images`.
- No fabricated testimonials, pricing, or benchmarks exist or should be added.

## Product Principles
1. Institutional restraint over flash: confident and editorial, never flashy or generic.
2. The direct-ownership, family-run story since 2018 is the core differentiator and should read through the design, not just the copy.
3. Data integrity: property and pipeline details always reflect the live sheet; never invent or alter figures.
4. Accessibility is non-negotiable, not a nice-to-have.
5. Mobile is a first-class, deliberately distinct experience (snap-scroll on Home, Properties, and Developments), not a shrunk desktop layout.

## Accessibility & Inclusion
WCAG AA contrast, a skip-to-content link, slideshow pause control with reduced-motion support, one H1 per page, and keyboard-accessible menus are existing, confirmed commitments to preserve through any visual work.
