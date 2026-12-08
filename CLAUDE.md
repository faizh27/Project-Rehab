# Stride Kinetics: design rules

Apply these to everything built in this repo.

## Site patterns

- Smooth scroll reveal animations (`.rv`)
- Calm parallax on the hero only (`.hero-bg`)
- Animated stats and counters (`.num[data-n]`)
- Testimonial sliders (`.slider` / `.slide`, mask reveal). Only real testimonials, never invented ones.
- Interactive service cards (`.sc`)
- Sticky booking / call-to-action button (header button + mobile `.bar`)
- Never use: WebGL backgrounds, custom cursors, horizontal scrolling
- Colour discipline: limited palette, WCAG AA contrast minimum
- Clear typography hierarchy on one size scale
- Consistent spacing system, generous white space
- Conversion first: every section leads toward the booking / contact action
- Performance gates: the page must stay fast, no heavy effects that delay interaction

## Interaction rules

1. Pulse to confirm: on success (save, submit, copy), pulse the element. Don't rely on text alone. Use the `.pulse` class (style.css / tool.css).
2. Expand the same element: content that opens or grows expands in place. Never swap it for a different element.
3. Crossfade icons with blur: icon state changes crossfade with a slight scale and blur. No hard swaps.
4. Rubber band past the edge: custom scroll or drag past a limit gets resistance and a spring back, not a hard stop.
5. Reveal with masks: new content appears with a mask/clip-path wipe, not a plain fade or instant pop. Hide pre-reveal elements with `visibility`, not clip-path, or IntersectionObserver won't fire.
6. Stage the focus: modals, active steps and errors dim or de-emphasize the background.
7. Frequency of use: the more often an action is used, the less animation it gets. Daily actions feel instant.
8. Fitts's Law: big targets, close to the pointer or thumb. Minimum 44px.
9. Hick's Law: show fewer choices at once. Group or stage options.
10. Doherty threshold: respond in under 400ms. Longer tasks show progress feedback immediately.

Keep animations short and purposeful. Performance beats decoration: if an animation makes the UI feel slower, remove it. Always respect `prefers-reduced-motion`.

## No near misses

Almost-equal size, shade or spacing looks like a mistake. Make it identical or obviously different. Use the tokens; never type a raw px value for these.

| | Site (`style.css`) | Event tools (`tool.css`) |
|---|---|---|
| Type | `--t-s` 14 / `--t-m` 17 / `--t-l` 30 / `--t-xl` 40-80 / `--t-xxl` 64-120 (h1 only) | 14 / 17 / 30 / 56 / 88 (ticket number only) |
| Spacing | `--s1..--s5`: 6 / 12 / 24 / 48 / 96 | 6 / 12 / 24 / 48 |
| Controls | `--ctl` 48px | `--ctl` 56px (thumb-first) |
| Shadow | `--sh` 6px, 12px on hover | 6px |

- Headings at least 1.5x body.
- Colour (60/30/10): 60% black `--bg` #0F1012, 30% grey `--pri`/`--tint` #34373C, 10% neon green `--acc` #39FF14 (CTAs, key numbers, active nav only). Borders `--bd`, hard shadows `--shc`.
- Greys: `--bg` L5, `--pri`/`--tint` L23, `--shc` L38. A card either matches its background exactly or sits >= 15 lightness points away. In tools, `--alert-bg` is also >= 15 away from `--bg`.
- Spacing: equal or double within a pattern, never 12 vs 16.
- Sizes: similar elements are equal, or differ by a big jump (~+80%).

## Tools

- reactdrops.dev: liquid glass logo/text effects. One hero effect at most.
