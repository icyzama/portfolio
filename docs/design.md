# Design guide

The portfolio's identity comes from the [original Figma design](https://www.figma.com/design/htPgB4X3o9UtycpH6bcYss/Portfolio-1.0?node-id=0-1): a bold editorial layout with strong rules and bright color blocks. **Improve it without replacing it.** Get approval before changing the logo, colors, typefaces, or layout.

## Identity

- The `</> ICYZAMA` logo
- All-caps headings with a yellow highlight, such as "SELECTED WORK."
- The Home name masthead, the headline "TURNING CONCEPTS INTO SOLUTIONS", and the portrait on orange
- Black borders, with hard shadows mainly on things people can click
- Numbered labels, such as "01 / ABOUT"
- Skill logos

## Color

Defined in `src/app/globals.css`.

| Token | Value | Use |
| --- | --- | --- |
| `--background` | `#f5f3ee` | Cream page background |
| `--foreground` | `#0f0f0f` | Text, borders, and shadows |
| `--primary` | `#0047ff` | Contact buttons and the Home call to action |
| `--accent` | `#ffe500` | Highlights and primary buttons |
| `--orange` | `#ff5533` | Numbers, rules, and call to action sections |

Contact emails repeat these colors inline in `src/features/contact/contact-email.ts`.

## Type and layout

- Archivo Black for headings and buttons, DM Sans for everything else.
- Text is never smaller than 11px.
- Page introductions stay compact, so content shows without scrolling.
- The page scrolls freely, without snapping.

## Copy

- Use plain, specific language, and don't add numbers that can't be supported.
- Use past tense for roles that have ended.
- Update a fact everywhere it appears. Work history is in `src/content/portfolio.ts`, and the Home and About pages also mention the current role.

## Accessibility

- Give every form field a visible label.
- Keep focus outlines visible.
- Respect `prefers-reduced-motion`.
