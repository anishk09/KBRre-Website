Current state: UI fixes are merged and live on main. Impeccable is installed for this project; if /impeccable isn't loaded in this session, read .claude/skills/impeccable/SKILL.md and follow it directly. The emil and taste-skill plugins are installed.

Goal: raise the overall design quality of the site (Next.js app in /web) using Impeccable, Emil Kowalski's skills (emil:*), and taste-skill. This is a REFINEMENT of the existing identity, not a redesign.

GUARDRAILS (these override anything the skills suggest)
- Keep the identity: near-black #0A0A0C, bronze/gold #C5A880 (darker #7E6239 for text on light backgrounds), alabaster backgrounds, Playfair Display headings, Plus Jakarta Sans body text, the KBR monogram logo. Impeccable mode is "Refinement preserves".
- Do NOT change any wording, headlines or claims; a wording overhaul comes later. Layout, spacing, type scale, motion and components are in scope.
- Never use stock or AI-generated photos as photos of real properties. If a design needs imagery I don't have, leave a clearly marked slot and list it for me.
- Do NOT use taste-skill's starter.html, system.css or its photo/icon scripts. The site stays a Next.js app; use taste-skill only as a reviewer.
- Keep what's already fixed: WCAG AA contrast, the slideshow pause button and reduced-motion support, the skip link, one H1 per page, keyboard-accessible menus.
- Keep the mobile snap-scroll experience on Home, Properties and Developments, but polish it.
- Never push to main or merge into it. Work only on design-pass.

CONTEXT FOR IMPECCABLE (use this for PRODUCT.md, and don't ask me again)
- KBR Real Estate Group: a small, privately held, family-run real estate firm founded in 2018 in Metuchen, NJ.
- It owns and directly manages 29 holdings (17 commercial, 12 residential) in Northwest Arkansas, Oklahoma, New Jersey, Texas, Arizona and India, plus 4 development projects. Its flagship is Shawnee Mall in Oklahoma.
- Audience: brokers, property owners, prospective tenants and development partners. It should feel like an upper-tier institutional real estate firm: restrained, confident, editorial.
- Surface mode: Persuade for Home, Experience for property pages, Read for About.

WORK PLAN (start the dev server on localhost:3000 and keep it running; give a short summary after each step)
1. Impeccable: run context, then init (write PRODUCT.md from the context above), then document (write DESIGN.md from the current code).
2. Impeccable critique and then audit on /, /properties, /properties/kbr-001, /pipeline, /about and /contact, at 1440px and 390px. Give me a prioritized list of findings.
   >>> STOP 1: wait for my OK before changing any site code.
3. After I approve: Impeccable layout, then typeset, then polish. Make one commit per area.
4. taste-skill reviews the Home hero and the Properties grid as a second opinion. Apply only suggestions that fit the guardrails, and list the ones you skipped and why.
5. >>> STOP 2: ask me to type /emil:review-animations, then continue from its output.
   Then run emil:improve-animations (subtle, nothing bouncy), emil:fix-layout-shift, emil:mobile-native, emil:interrupt-ui and emil:break-ui (long names, missing photos, empty categories). Make one commit per skill.
6. Run npm run build from the repo root (it must compile), then run npx impeccable detect http://localhost:3000 and fix the findings, or explain any false positives.
7. Show me before/after screenshots at 1440px and 390px. Push design-pass and open a pull request.
   >>> STOP 3: do not merge. I'll review the Vercel preview first.
8. >>> STOP 4: ask me to type /emil:learn-taste so my corrections are saved to DESIGN.md.
