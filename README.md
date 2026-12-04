# Stride Kinetics website

Static site. No build step. Drop all files in the repo root and enable GitHub Pages (branch: main, folder: /root).

## Files
- index.html, team-care.html, stride-tribe.html, about.html, pricing.html, contact.html
- css/style.css, js/main.js
- CNAME (stays resolverehab.ca until the new domain is ready; change it then)

## Placeholders to replace (search for "TO SUPPLY" and "TO BE CONFIRMED")
- [CONTACT EMAIL], [CONTACT PHONE], [INSTAGRAM], [SOCIAL LINKS] (footer on every page, contact page)
- [JOIN MECHANISM] (stride-tribe.html)
- [QUOTE], [NAME], [ROLE AND TEAM] (testimonial slider on index.html)
- [FORM HANDLER] (contact.html). Point the form action at a handler (Formspree, Netlify Forms etc.) and remove the preventDefault block in js/main.js.
- Photos: swap each `.ph` block for an <img> (see the comment above the hero). Compress to under 150 KB, use loading="lazy" below the fold, write real alt text.
- Logo: text wordmark for now.

## Old Resolve Rehab files
Do not include checkin.html, status.html, dashboard.html, firebase-config.js, firestore.rules. Move them to a private archive branch.
