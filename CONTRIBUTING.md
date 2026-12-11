# Contributing

## Workflow

1. **Open a GitHub issue first.** Every change starts with an issue, so the repository keeps a record of what changed and why.
2. **Create a branch** from `master`, such as `feat/short-description` or `fix/short-description`.
3. **Commit every change** in small, focused commits that reference the issue.
4. **Run the checks** below.
5. **Open a pull request** that links the issue.

## Issues

Use these sections:

- **What to build:** the change and the reason for it.
- **Acceptance criteria:** a checklist of results that can be verified.
- **Blocked by:** other issues or decisions, or "None".

## Commits

Write the subject in the imperative and reference the issue:

```text
Add project filters (refs #12)
```

Never commit `.env.local` or any credentials.

## Checks

Run these before opening a pull request:

```bash
npm run lint
npm run build
npm run qa:contact
npm run qa:contact-ui
npm run qa:images
```

With the production server running (`npm run start`), also run:

```bash
npm run qa
npm run qa:cache
```

Set `QA_BASE_URL` if the server isn't at `http://127.0.0.1:3000`. These checks don't send real email. Update them when a change intentionally alters behavior they cover.

For visual changes, look at each affected page at phone and desktop widths, and follow the [design guide](docs/design.md).
