# Look choice — portfolio

- **Date:** 2026-11-27
- **Owner's pick:** **Neutral Monochrome** (editorial, minimal color, strong type)
- **Chosen via:** rendered mockup round (light-technical / dark-bold / neutral-monochrome)

## Direction

Black-and-white editorial: near-white paper in light, near-black ink in dark, crisp
borders, almost no color. Typography is the star. All color still flows through
`src/styles.css` tokens; no component holds a raw color.

## Tokens (set in `src/styles.css`)

Light (paper):

| token                                            | value                  |
| ------------------------------------------------ | ---------------------- |
| `--background`                                   | `oklch(0.97 0.002 90)` |
| `--foreground`                                   | `oklch(0.145 0 0)`     |
| `--card` / `--popover`                           | `oklch(1 0 0)`         |
| `--card-foreground` / `--popover-foreground`     | `oklch(0.145 0 0)`     |
| `--primary`                                      | `oklch(0.145 0 0)`     |
| `--primary-foreground`                           | `oklch(0.97 0.002 90)` |
| `--secondary` / `--muted` / `--accent`           | `oklch(0.92 0.002 90)` |
| `--secondary-foreground` / `--accent-foreground` | `oklch(0.145 0 0)`     |
| `--muted-foreground`                             | `oklch(0.45 0 0)`      |
| `--border` / `--input`                           | `oklch(0.85 0 0)`      |
| `--ring`                                         | `oklch(0.145 0 0)`     |
| `--frame` (emphasis ink border)                  | `oklch(0.145 0 0)`     |

Dark (ink):

| token                                            | value                  |
| ------------------------------------------------ | ---------------------- |
| `--background`                                   | `oklch(0.145 0 0)`     |
| `--foreground`                                   | `oklch(0.97 0.002 90)` |
| `--card` / `--popover`                           | `oklch(0.185 0 0)`     |
| `--card-foreground` / `--popover-foreground`     | `oklch(0.97 0.002 90)` |
| `--primary`                                      | `oklch(0.97 0.002 90)` |
| `--primary-foreground`                           | `oklch(0.145 0 0)`     |
| `--secondary` / `--muted` / `--accent`           | `oklch(0.23 0 0)`      |
| `--secondary-foreground` / `--accent-foreground` | `oklch(0.97 0.002 90)` |
| `--muted-foreground`                             | `oklch(0.72 0 0)`      |
| `--border` / `--input`                           | `oklch(0.32 0 0)`      |
| `--ring`                                         | `oklch(0.97 0.002 90)` |
| `--frame` (emphasis border)                      | `oklch(0.92 0 0)`      |

Other:

- `--radius: 0.35rem` (fairly sharp).
- Gradients: none. Set the gradient utilities to flat/solid or remove them.
- `--destructive`: keep a single readable red (`oklch(0.55 0.22 27)` light / `oklch(0.62 0.22 27)` dark) for errors only; `--success`/`--warning`/`--info` map to the neutral `--foreground`/muted tones since the site shows no status colors.
- `data-contrast='high'` variant: push `--border` to `--frame` and remove translucency (as the base does).

## Fonts

- Remove the base's `@fontsource/lilita-one` (game face) from `src/routes/__root.tsx`.
- Keep `@fontsource-variable/plus-jakarta-sans` as `--font-sans`.
- Add `@fontsource-variable/space-grotesk` as `--font-display` (heading face): `--font-display: 'Space Grotesk Variable', ui-sans-serif, system-ui, sans-serif`.

## Emphasis

The editorial look uses crisp borders on key surfaces (nav, hero, project cards). Use
`border-frame` for those emphasis lines and the subtle `border-border` for the rest, so a
component never hardcodes a color.
