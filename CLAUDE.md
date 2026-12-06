# Stride Kinetics: UI/UX rules

Apply these to everything built in this repo.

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
