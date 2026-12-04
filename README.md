# Stride Kinetics website

Static site, no build step. Put all files in the repo root and enable GitHub Pages (branch main, folder root).

## Pages
index, team-care, stride-tribe, about, contact. No prices anywhere (pricing is discussed on the discovery call).

## Event tools (noindex, not linked from the site)
- checkin.html: athlete intake, writes to Firestore
- status.html?ticket=N: live queue position for the athlete
- dashboard.html: staff queue (PIN gate)
- firebase-config.js, firestore.rules: unchanged from the old project

## Before the next event
- Change STAFF_PIN in dashboard.html. It is visible in the page source, so it is a soft lock only.
- firestore.rules is open read/write to anyone with the link (queue and meta). Tighten it or move to a new Firebase project before heavy use.
- Replace [LEGAL ENTITY NAME - TO CONFIRM] in checkin.html (modal and CONSENT_TEXT) after Faraz confirms the entity and the consent wording.

## Placeholders (search "TO SUPPLY" and "TO BE CONFIRMED")
Email, phone, Instagram and social links, Tribe join method, testimonial quotes and names, form handler, Faraz photo, other photos, logo.
Photos: swap each .ph block for an img (see the comment above the hero).

## Domain
CNAME points at stridekinetics.ca. No page content hardcodes a domain.
CNAME still points at the old domain. Replace it with the new domain when ready. No page content hardcodes a domain.

## Firestore security (queue tools)
Rules are in firestore.rules. Athletes can only create a check-in (validated). Only signed-in staff can read or change the full queue.
`board` holds a public, no-personal-info copy (ticket, status, urgent flag) for the athlete status page.
One-time setup in the Firebase console: Authentication > enable Email/Password; add a staff user; Firestore > create document `staff/<that user's UID>` with any field; publish the rules.
Old queue documents from before this change have no board copy. Export then delete them.
