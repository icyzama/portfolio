# Design guide

The portfolio speaks to two audiences: recruiters and freelance clients. The design is clean and minimal, in navy and sky blue.

All styles live in `src/app/globals.css`, apart from the image loading states in `src/components/ui/preview-image.module.css`.

## Color

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#eef5fc` | Page background |
| `--bg-deep` | `#dcebf9` | Alternating sections and tags |
| `--surface` | `#f9fcff` | Form and dialog background |
| `--navy` | `#0b2545` | Headings, footer, call to action |
| `--ink` | `#12294a` | Body text |
| `--muted` | `#475d7b` | Secondary text |
| `--line` | `#c6d9ec` | Dividers |
| `--field-line` | `#6f8aa8` | Input and filter borders |
| `--blue` | `#145fb8` | Links and primary buttons |
| `--blue-dark` | `#0f4c96` | Primary button hover |
| `--sky` | `#8dcbf7` | Buttons on navy |

Contact emails repeat these colors inline in `src/features/contact/contact-email.ts`, because email clients don't support CSS variables. Update both together.

## Type and layout

- Hanken Grotesk is the only typeface, loaded in `src/app/layout.tsx`.
- Use sentence case for headings, buttons, and labels. Don't use all caps.
- `.wrap` sets the page width, and `.section` sets vertical spacing.
- Separate list entries with thin dividers (`.rows`) instead of boxes.
- Layouts collapse to one column at 860px and 760px.

## Shared components

| Component | Use |
| --- | --- |
| `PageHeader` | Title and introduction on every page except Home |
| `Tags` | Lists of skills or tools |
| `PreviewImage` | Photos and screenshots, with loading and error states |
| `ContactCta` | Hiring and freelance calls to action |

Set `cropTop` on a project preview to crop browser chrome from its screenshot.

## Copy

- Write in the first person, in plain and specific language.
- State what was built and contributed. Don't add numbers that can't be supported.
- Use past tense for roles that have ended.
- Keep facts in `src/content/` so every page agrees.

## Accessibility

- Give every form field a visible label.
- Keep focus outlines visible.
- Respect `prefers-reduced-motion`.
- Keep content visible without JavaScript.
