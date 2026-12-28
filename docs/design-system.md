# Zapt UI Design Direction

This guide adapts the polish and compositional discipline associated with Tailwind UI / Tailwind Plus to Zapt's existing identity. It is a direction, not a component library to copy.

## Visual character

- Clear, confident and technical without looking cold.
- Premium spacing, strong hierarchy and a small number of decisive accents.
- Product proof comes from real client work. Do not build invented interface panels, sample metrics or decorative charts.
- The interface should feel intentionally designed for Zapt, never like an unchanged template.

## Color

Keep the canonical tokens in `app/styles/colors.css`:

- Primary blue: `#0554f2`
- Secondary cyan: `#18a8e8`
- Highlight lime: `#b9e532`
- Ink: `#10182b`
- Canvas: `#f6f9ff`
- Dark hero surface: `#08152c`

Use the lime highlight sparingly for the highest-priority action, status or key phrase. Blue remains the brand anchor; cyan supplies depth and secondary emphasis.

## Typography

- Keep Space Grotesk as the current product face.
- Use variable weights deliberately: 700 for display headings, 600–700 for controls, 400–500 for supporting text.
- Display headings use tight tracking and balanced wrapping; body copy stays between 45 and 70 characters per line.
- The base scale follows a practical Tailwind rhythm: 12, 14, 16, 20, 30 and 48 px, with fluid display sizes where needed.

## Spacing, shape and depth

- Base spacing unit: 4 px. Prefer 8, 12, 16, 24, 32, 48 and 64 px.
- Controls: 8 px radius. Cards and product art: 12–24 px only where the larger form supports the composition.
- Default motion: 150 ms with explicit transitioned properties. Ambient motion must stop for `prefers-reduced-motion`.
- Borders are quiet and structural. Shadows are neutral and communicate hierarchy, not decoration.
- Backgrounds are flat brand colors. Do not add blurred glows, radial color washes, colored shadows or translucent glass surfaces.
- Section headings stand alone, without a pill, icon or uppercase label above them.

## Entrance motion

Entrances use anime.js, all in `components/motion/entrance.tsx`. Mark an element with `data-enter`; do not write one-off animations in a section.

- Section headings, section text and the closing invitation never wait for an animation. Only the hero and supporting content enter.
- Hero: the top bar comes down while the headline rises line by line. The text, buttons and three steps follow.
- Mobile menu: opens in 200 ms with a short drop, and closes at once.
- Services and work steps: rise 20 px in reading order. Project images: uncovered from top to bottom, like a page loading.
- Each entrance plays once, in about a second, with a strong ease-out. No bounce, parallax, looping, letter-by-letter text or animated numbers.
- With `prefers-reduced-motion`, everything is simply in place.

## Copy

- Say what Zapt does in concrete nouns. If a line would still fit another agency after swapping the name, rewrite it.
- Use only facts that Zapt has confirmed. Do not invent numbers, results, clients or history.
- Short headings and labels end without a period.

## Interaction and accessibility

- Every interaction needs a visible hover and `focus-visible` state.
- Use semantic links for navigation and buttons for actions.
- Minimum touch target: 44 px.
- Keep one `h1`, preserve heading order, provide a skip link and add `scroll-margin-top` to anchored sections.
- Decorative visuals and icons stay hidden from assistive technology; meaningful images require useful alternative text and fixed dimensions.
- The mobile layout is a first-class composition, not a compressed desktop screenshot.

## Hero pattern

The Zapt hero is carried by its headline, on a flat dark surface. It should contain:

1. One direct headline that says what Zapt does, with at most one highlighted phrase. No pill, badge or uppercase label above it.
2. One primary and, at most, one secondary action.
3. No invented interface panels, sample metrics or floating cards. If a visual is added, use real client work.
4. A complete responsive story, including keyboard navigation and reduced motion.

## 404 page

The 404 is the one page with an illustration: a retro TV (`components/tv-illustration.tsx`) on flat brand blue, in the logo's colors with ink outlines. Its lime knob changes the channel. On this blue surface, text stays solid white and the header uses `surface="blue"`.
