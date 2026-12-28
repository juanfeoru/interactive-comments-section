# Interactive Comments Section

A responsive comments section built with React, TypeScript, Vite and Tailwind CSS for the [Frontend Mentor "Interactive comments section" challenge](https://www.frontendmentor.io/challenges/interactive-comments-section-iG1RugEG9).

<p>
  <img src="./screenshots/desktop.png" alt="Desktop view of the comments section" width="720" />
  <img src="./screenshots/mobile.png" alt="Mobile view of the comments section" width="240" />
</p>

## Overview

Users can:

- View comments and replies, sorted by score and creation time respectively
- Add new comments
- Reply to comments and to other replies
- Upvote or downvote comments and replies
- Edit or delete their own contributions, with a confirmation modal before deleting
- Keep their changes after reloading the page through `localStorage`
- Navigate the interface with a keyboard and a screen reader

## Tech stack

- **React 19** with TypeScript
- **Vite** for development and production builds
- **Tailwind CSS v4** with custom theme tokens
- **Vitest** for unit tests
- **pnpm**, **Prettier** and **oxlint**

## Getting started

Requires Node.js and pnpm.

```bash
pnpm install
pnpm dev
```

Other scripts:

| Command | Description |
| --- | --- |
| `pnpm build` | Type-check and build for production |
| `pnpm preview` | Preview the production build locally |
| `pnpm test` | Run the Vitest test suite |
| `pnpm lint` | Run oxlint |
| `pnpm format` | Format files with Prettier |
| `pnpm format:check` | Check formatting without writing |

## Project structure

```text
src/
├── components/   Presentational UI components
├── data/         Current user and seed comments
├── types/        Shared TypeScript types
├── utils/        Relative time formatting and localStorage persistence
├── App.tsx       Application state and event handlers
└── index.css     Tailwind import and theme tokens
```

## Design decisions

- **State in `App.tsx`**: comments, drafts and the active reply/edit/delete targets live in the top-level component. Presentational components receive props and callbacks, so no state library or Context is needed at this size.
- **Sorting**: top-level comments are ordered by score, highest first; replies are ordered by creation time, oldest first.
- **Flat replies**: replies live in the parent comment's `replies` array and reference their target with `replyingTo`. This keeps updates simple; multi-level nesting would require a tree structure.
- **Voting**: votes change the score by ±1 and can produce negative scores. Per-user vote tracking and toggling would require authentication and are intentionally out of scope.
- **Persistence**: comments are saved to `localStorage` under the key `interactive-comments:comments`. Missing or corrupt data falls back to the seed comments.
- **Accessibility**: the delete confirmation uses the native `<dialog>` element for focus trapping, Escape handling and focus restoration. Reply and edit forms move focus to their textarea, score changes are announced through an `aria-live` region, and colors were slightly darkened to meet WCAG AA contrast (see `src/index.css`).

## Tests

`pnpm test` runs unit tests for the pure utilities:

- `formatRelativeTime`: boundaries and singular/plural forms for each time unit.
- `commentStorage`: loading, saving and fallback behavior for missing, invalid or unavailable storage.

Component and end-to-end tests are a possible next step.

## Known limitations and next steps

- Stored JSON is only checked to be an array; full runtime shape validation would make corruption handling stricter.
- After submitting or cancelling a reply or edit form, focus is not returned to the button that opened it, and create/edit/delete actions are not announced with a live region.
- Relative timestamps are recalculated on render rather than on a timer.
- Voting is local to the current browser and is not synced across tabs.

## Acknowledgements

Challenge and design by [Frontend Mentor](https://www.frontendmentor.io). Avatars and icons are part of the challenge assets.
