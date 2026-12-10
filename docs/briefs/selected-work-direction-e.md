# Brief: Home "Selected work", Direction E

Rebuild the Home page's Selected work section as Direction E. Keep the section intro as it is. Everything below the intro changes.

- **Reference mockup:** `docs/briefs/selected-work-direction-e.html`. Open it in a browser and hover the cards. Add `#hover` to the URL, or use the toolbar button, to see every hover state at once. It is dark mode only.
- **File to change:** `src/components/sections/home/SelectedWork.tsx`. Nothing else in the codebase needs to change, apart from the CLAUDE.md edit at the end.
- **Assets, already in place:**
  - `public/images/home/cover-fanduel.webp`
  - `public/images/home/cover-newskit.webp`
  - `public/images/home/cover-nutmeg.webp`

  Each is 1440×900 and 14 to 17 KB.

## Why

Feedback on the current section:

1. All the cases read as a single block. The 1px hairline grid fuses five cards into one surface, and there are three different card layouts.
2. It looks AI-made, because there are no real images or brands. The visuals are drawn from tokens ("Brand A/B/C", boxes, swatches).

Direction E gives two clear levels: one wide featured band, then three separate cards with gaps between them. Each case is identified by its company logo.

## Layout

### Section intro: unchanged

Keep the Chip "Selected work", the intro paragraph and the "All case studies" link exactly as they are now.

### Featured band: FanDuel, Design system alignment program

- Links to `caseHref("fd-alignment-program")`.
- Below `lg`, it is a single column with the cover first. From `lg`, it is a two-column grid, `grid-cols-[5fr_7fr]`, with the copy on the left and the cover on the right.
- The outer edge is `border border-default`, with `mt-56` above the band.
- **Copy column:** `bg-surface`, padding `p-24` below `md` and `md:p-48`. It is a flex column with `justify-between`, so the top group and the bottom group sit at opposite ends.
  - **Top group:**
    - A meta row: "FanDuel" in `type-label-xs uppercase text-primary`, then "2024–25 / Systems, leadership" in `type-mono-xs-med-upper text-secondary`, aligned on the baseline with `gap-16`.
    - The title "Design system alignment program" in `type-display-xs` (the class the current featured card uses), `mt-16`.
    - The body text "Scaling trust, not just components. Three embedded specialists, twenty-plus designers, and one adoption goal." in `type-body-sm text-secondary max-w-[420px] mt-24`.
  - **Bottom group:**
    - A stats row with three stats: 5 / Verticals, 20+ / Designers, 3 / Specialists. Above it, `border-t border-subtle pt-24`. Values in `type-heading-sm text-accent`, labels in `type-mono-xs-med-upper text-secondary`.
    - "Read case study" with `<Arrow />`, in `type-mono-md text-accent` with an underline, as on the current featured card.
- **Cover column:** `cover-fanduel.webp`. The artwork must never be cropped. Below `lg` the cell is `aspect-[16/10]`, the artwork's own ratio. From `lg`, the cell stretches to the copy's height and the image uses `object-contain` with `object-center`. The cell's background follows the artwork's own background: `bg-[#f0f0f0]` at rest and `group-hover:bg-white` on hover, with `transition-colors duration-[400ms]`. Any spare space above or below the artwork then reads as part of it.
  - At 1440px the copy and a 16:10 cover come out almost the same height. At narrower desktop widths (around 1280px) the cell is taller than the artwork. The current artwork has decorations cut off at its top and bottom edges, and those float visibly there. The fix is artwork, not code: see open question 2.

### Three cards

- A grid with `mt-24` above it: one column below `md` (`gap-40`), three columns from `lg` (`gap-24`). Check whether two columns works at `md`. If the third card looks orphaned, stay at one column until `lg`.
- **Each card is a single link:**
  - A cover box, `aspect-[16/10] border border-default`.
  - A meta row, `mt-20 flex gap-12`: the company in `type-mono-xs-med-upper text-primary`, then the year and tags in `type-mono-xs-med-upper text-secondary`.
  - The title in `type-title-md text-primary mt-12`. Use a 20px heading style; check that `type-title-md` matches the mockup's 20px bold Zalando, otherwise use `type-label-md`.
  - The body text in `type-body-sm text-secondary mt-12`.
- **There is no card background and no padding.** The space between cards does the separating.
- Cards in order:

| Card | Link | Cover | Meta | Title | Body |
|---|---|---|---|---|---|
| 1 | `caseHref("fd-ai-readiness")` | AI diagram (see below) | FanDuel · 2026 / Systems, AI | The system becomes shared AI infrastructure | A governed source helps AI agents build accurately with the design system. |
| 2 | `caseHref("newskit-account")` | cover-newskit | News UK · 2021–22 / Product | One account, multiple brands | Settings, subscriptions and notifications designed once, served across every masthead. |
| 3 | `caseHref("nutmeg")` | cover-nutmeg | Nutmeg · 2019–20 / Product | Mobile onboarding and native investing | New investment journeys from concept to launch, and dark mode on iOS and Android. |

- **AI card cover:** not an image. Keep the "AI-ready design system" diagram from today's `AiCard` in `SelectedWork.tsx`: a parent node with the icon and label, a connector SVG, and four child boxes, all built from tokens. Move its markup into the AI card's cover box. No export is needed.
  - The cover box is `bg-surface` (not `#f0f0f0`), with the diagram centred and `w-[296px] max-w-[80%]`.
  - It gets the same rest and hover filter as the image covers, applied to the diagram wrapper: greyscale at rest, colour and a 3% zoom on hover.
- **In-progress row** below the cards: `mt-40 pt-20 border-t border-default`, as a flex row with `flex-wrap items-center gap-16`.
  - `<Tag>In progress</Tag>`, using the existing UI primitive.
  - "Token-powered colour system" in `type-body-sm text-primary`.
  - "FanDuel / 2022 / Systems" in `type-mono-xs-med-upper text-secondary`.
  - It is not a link, because the case study isn't written yet. It replaces today's `ColourCard`.
- **Delete the now-unused helpers** in `SelectedWork.tsx`: `SideCard`, `ColourCard`, `WideCard`, `NewsUkCard`, `Masthead`, `NutmegCard`, `OnboardingIllustration` and `Stat`, if it is no longer used. Keep the diagram markup from `AiCard`, reduced to a small `AiDiagram` component used as the AI card's cover.
- **Keep `<Reveal>`** around the band and the card row, as now. Stagger the three cards with `delay={0..2}` if that's simple.

## Cover behaviour

The cover uses one image, and the rest state is a CSS filter. The supplied "rest" artwork is exactly the colour artwork in greyscale on `#F0F0F0`. `grayscale(1) brightness(.94)` reproduces it, with an average difference under 0.5/255 measured against the source files, so no second image is needed.

- **Box:** `relative overflow-hidden bg-[#f0f0f0]`. This is the one hardcoded value: it matches the artwork's own background, so the box doesn't flash dark while the image loads. Add a short comment saying so.
- **Image:** use a plain `<img>`, because there's no next/image optimisation with static export. Classes: `absolute inset-0 h-full w-full object-cover`.
- **Alt text:** "FanDuel logo", "NewsKit logo" or "Nutmeg logo". Add `loading="lazy"`, `width={1440}` and `height={900}`.
- **Rest:** `grayscale brightness-[.94]`.
- **Hover and keyboard focus:** `group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-[1.03]`, plus the same with `group-focus-visible:`.
- **Transition:** `transition-[filter,transform] duration-[400ms] ease-out`. Only filter and transform change, so the browser can animate them without re-laying out the page.
- **The AI card** uses the same filter on its diagram wrapper instead of an `<img>`.
- **Touch screens** never hover, so show covers in colour there. Apply the greyscale only under `@media (hover: hover)`, using Tailwind 3.4's arbitrary variant (the installed version is 3.4.19): `[@media(hover:hover)]:grayscale [@media(hover:hover)]:brightness-[.94]`. This needs no config change.
- **Reduced motion:** add `motion-reduce:transition-none`.

## Card hover

- **All four cards:** the title turns `text-accent`, using the site's own accent, not the logo colours: `transition-colors duration-300 group-hover:text-accent group-focus-visible:text-accent`.
- **Featured band only:** the copy column's background fades to the Bluefield theme surface, the product theme for FanDuel. The text keeps the site tokens; only the background changes.
  - The token aliases in `tokens.css` resolve per element that carries both `data-theme` and `data-mode`, the same mechanism the theme chip and the forced dark panel use. A child can't inherit the page's mode through an attribute, so add two layers inside the copy column, behind the content (`absolute inset-0`, content `relative`):

```tsx
{/* Product theme surface on hover. Two layers so it follows the page's light or dark mode. */}
<span aria-hidden data-theme="bluefield" data-mode="dark"
  className="absolute inset-0 bg-surface opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [html[data-mode=light]_&]:hidden" />
<span aria-hidden data-theme="bluefield" data-mode="light"
  className="absolute inset-0 bg-surface opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [html[data-mode=dark]_&]:hidden" />
```

  - **Verify in light mode.** The mockup is dark only. If the Bluefield light surface makes `text-secondary` or the lime `text-accent` hard to read, report the contrast and stop. Contrast problems are fixed in Figma and BRICKS, never in CSS (see CLAUDE.md).
- **No theme name or disclaimer is shown on hover.** The owner decided this explicitly.

## Project rules this changes (update CLAUDE.md in the same branch)

The owner has decided both of the following, so edit the "Themes (BRICKS)" paragraph of `CLAUDE.md` to match:

1. **Real company logos** are allowed as cover images in the Home Selected work section. The rule "no real brand names or logos in code or UI" still applies to the guest themes themselves: theme files, `ThemeBar` and `TokenInspector`.
2. **Disclaimer:** the Home Selected work hover, which shows a guest theme surface, shows no disclaimer. The "Product theme reference applied..." disclaimer stays required wherever a guest theme is selectable or active on a case page.

Also update the comment at the top of `SelectedWork.tsx`. It currently says "Figma: Home - Refined > Selected. A 1px hairline grid". Replace it with a short description of Direction E and a pointer to this brief.

## Git

Follow the CLAUDE.md conventions. Suggested branch: `feat/selected-work-logo-covers`. Suggested PR title: `feat: rebuild Home selected work with logo covers`.

The working tree currently has unrelated uncommitted work from `feat/perk-interview-deck`. Don't mix it in. Ask the owner how to separate it before branching; don't stash it or move it without asking. The owner commits by hand, so don't commit.

## Done when

- [ ] `npx tsc --noEmit` passes.
- [ ] `npm run build` passes.
- [ ] Dark mode at 1440px and 375px matches the mockup, checked with screenshots of rest and hover.
- [ ] Light mode at 1440px is checked, and any contrast issue with the Bluefield light surface is reported.
- [ ] Hover and keyboard focus both trigger the cover colour, the accent title and the featured surface.
- [ ] On a touch viewport, covers show in colour.
- [ ] With `prefers-reduced-motion`, changes are instant.
- [ ] Unused helpers are removed from `SelectedWork.tsx`, and nothing else imports them.
- [ ] CLAUDE.md is updated as described above.

## Open questions for the owner, not for the agent to decide

1. **The AI card is dark among three light covers.** It keeps today's diagram in the site's dark colours. That separates it clearly from the FanDuel cover, but it looks different from the set. A light version (diagram drawn on `#f0f0f0` with dark lines) would match the others and still needs no image. Decide after seeing it built.
2. **The featured cover needs a variant whose decorations stay inside the frame.** None of the circles, crosses or lines should touch an edge. Then `object-contain` with the matching background is seamless at every width. Only the featured band uses `cover-fanduel.webp` now, so the owner can replace that file (1440×900 WebP, same name) with no code change. Until then the floating decorations at narrower widths are a known gap.
