# Code Review — Shelfie (shelfie-one-app1)

**Scope:** Full repository (React + Vite frontend, plus a parallel vanilla-JS "library engine" under `models/`, `library/`, `utils/`, `data/`).
**Method:** Manual read-through of every source file, `npx eslint .`, `npm outdated`, `npm audit`, and grep-based dead-code/asset checks.
**Stack:** React 19, Vite, Tailwind CSS 4, ESLint 10. No test runner configured. No backend — all state lives in `localStorage`.

---

## Summary of the codebase

Two independent implementations of the same "book library" domain exist side by side:

1. **The app that actually runs** — `src/` (React). State lives in `BookContext` (`useState` + `localStorage`), rendered through `Home → Navbar/SearchBar/AddBookForm/BookList → BookCard`.
2. **An unused class-based engine** — `models/Book.js`, `models/RareBook.js`, `library/Library.js`, `library/prototype.js`, `utils/helper.js`, `data/sampleBooks.js`, `index.js`, and `src/services/libraryService.js`. Nothing in the running app imports any of it (confirmed via grep — `libraryService` is only referenced inside its own file).

This split is the single biggest theme in the findings below: it doubles the surface area to maintain, and the two implementations have already drifted (e.g. the engine prevents duplicate titles; the React app does not).

---

## Findings

| # | Category | Severity | File | Issue | Impact | Recommendation | Example |
|---|----------|----------|------|-------|--------|-----------------|---------|
| 1 | Correctness | **High** | [src/components/BookList.jsx](src/components/BookList.jsx) | `BookList` destructures `search` from context but renders `books`, never `filteredBooks`. The search box updates state but has zero effect on what's shown. ESLint independently flags `search` as an unused variable, which is how this was caught. | The search feature is completely non-functional for the end user — a core piece of visible UI does nothing. | Render `filteredBooks` instead of `books` (and drop the unused `search` destructure, or keep it only if still needed for an empty-state message). | ```js\nconst { filteredBooks } = useBooks();\n...\n{filteredBooks.map((book) => (\n  <BookCard key={book.id} book={book} />\n))}\n``` |
| 2 | Architecture / Cleanliness | High | `models/`, `library/`, `utils/`, `data/`, `index.js`, [src/services/libraryService.js](src/services/libraryService.js) | An entire second implementation of the book/library domain (classes, undo stack, stats, merge, rare books) is fully disconnected from the shipped app. `libraryService.js` was clearly built as the intended bridge but was never wired into `BookContext`. | Dead code inflates the repo, confuses new contributors about which implementation is "real," and lets the two diverge silently (see #3). It's also shipped in the Vite build graph risk if ever imported accidentally without tree-shaking verification. | Pick one: (a) delete the unused engine and `libraryService.js` entirely and keep `BookContext` as the single source of truth, or (b) actually wire `BookContext` to `libraryService` to get undo/stats/rare-book support in the UI. Don't leave both. | — |
| 3 | Data integrity | Medium | [src/context/BookContext.jsx](src/context/BookContext.jsx) `addBook` | The vanilla `Library.addBook` rejects duplicate titles (case-insensitive) and invalid rating/status. The React `addBook` does none of this — any title can be added any number of times, and rating/status only get client-side `<input>` constraints, not app-level validation. | Users can create duplicate/inconsistent entries; the two "sources of truth" for validation rules disagree. | Add the same duplicate/range checks to `BookContext.addBook` (or centralize validation in one shared function used by both, once #2 is resolved). | — |
| 4 | Robustness / Error Handling | Medium | [src/context/BookContext.jsx:6-11](src/context/BookContext.jsx#L6-L11) | `JSON.parse(localStorage.getItem("books"))` has no `try/catch`. If the stored value is ever malformed (manual edit, partial write, old schema), the app crashes on load with an unhandled exception and no recovery path. | Full white-screen crash for the user with no way to recover except manually clearing `localStorage` via devtools. | Wrap the parse in try/catch and fall back to `[]` on failure. | ```js\nconst [books, setBooks] = useState(() => {\n  try {\n    const saved = localStorage.getItem("books");\n    return saved ? JSON.parse(saved) : [];\n  } catch {\n    return [];\n  }\n});\n``` |
| 5 | Code Quality | Medium | [index.js](index.js), [src/components/BookList.jsx](src/components/BookList.jsx), [src/context/BookContext.jsx](src/context/BookContext.jsx) | `npx eslint .` currently reports 4 errors: unused `Book`/`RareBook` imports in `index.js`, unused `search` in `BookList.jsx`, and a `react-refresh/only-export-components` violation in `BookContext.jsx` (exporting the `useBooks` hook from the same file as the `BookProvider` component). | The `lint` script exists in `package.json` but isn't currently passing — CI/pre-commit hooks relying on it would fail today. | Fix the two unused-var errors directly. For the fast-refresh warning, either accept it (common, low-impact pattern) or move `useBooks` into its own `useBooks.js` file. | — |
| 6 | Testing | Medium | whole repo | There is no test runner configured (no Vitest/Jest in `devDependencies`), no `test` script in `package.json`, and no `*.test.*`/`*.spec.*` files anywhere. | Zero automated protection against regressions — bug #1 (broken search) is exactly the kind of thing a two-line component test would have caught. | Add Vitest + React Testing Library; start with a smoke test per component and a `BookContext` reducer-logic test (add/delete/update/search-filter). | — |
| 7 | Accessibility / UI-UX | Medium | [src/components/AddBookForm.jsx](src/components/AddBookForm.jsx), [src/components/SearchBar.jsx](src/components/SearchBar.jsx) | All text inputs rely on `placeholder` only — there are no `<label>` elements associated with `title`, `author`, `status`, `rating`, or the search input. | Screen-reader users lose the field's purpose once it has a value (placeholders aren't a substitute for labels per WCAG 3.3.2), and there's no visible label for sighted users who rely on layout stability. | Add visually-associated `<label htmlFor="...">` elements (can be visually hidden with a `sr-only` class if the design wants to keep the placeholder-only look). | — |
| 8 | Cleanliness | Low | [src/App.css](src/App.css), [src/assets/hero.png](src/assets/hero.png), [src/assets/react.svg](src/assets/react.svg), [src/assets/vite.svg](src/assets/vite.svg), [public/icons.svg](public/icons.svg) | Leftover Vite/React template files. `App.css` is not imported anywhere (`main.jsx` only imports `index.css`) and still contains rules for a `.hero`/`#next-steps` demo section that no component renders. None of the four asset files are referenced anywhere in `src/`. | Repo clutter, larger checkout size, and misleads readers into thinking these assets/styles are in use. | Delete `App.css` and the four unused asset files. | — |
| 9 | UX Consistency | Low | [src/components/AddBookForm.jsx:27-30](src/components/AddBookForm.jsx#L27-L30) | Required-field validation uses a blocking `alert("Please fill all fields")` instead of inline form feedback. | `alert()` halts the JS thread, looks dated, and is inconsistent with the rest of the Tailwind-styled UI (no other error state in the app uses it). | Replace with inline error text/state tied to the specific empty field(s). | — |
| 10 | Correctness (edge case) | Low | [src/components/AddBookForm.jsx:33](src/components/AddBookForm.jsx#L33) | Book `id` is generated with `Date.now()`. Two adds within the same millisecond (e.g. a fast double-submit) produce colliding React `key`s and IDs, which `deleteBook`/`updateBook` key off of. | Rare, but when it happens both a delete and an update would silently target the wrong (or both) rows. | Use `crypto.randomUUID()` (available in modern browsers) instead of `Date.now()`. | ```js\nid: crypto.randomUUID(),\n``` |
| 11 | Validation | Low | [src/components/AddBookForm.jsx:79-87](src/components/AddBookForm.jsx#L79-L87) | The rating `<input type="number" min="1" max="5">` relies entirely on native HTML constraint validation. There's no JS-level clamp in `handleChange`/`handleSubmit`. | Native validation only fires on a real `<form>` submit event — it's a reasonable baseline here, but there's no defense-in-depth if the form's submit behavior ever changes (e.g. a future "quick add" button that calls `addBook` directly). | Clamp the value in `handleChange` in addition to the HTML attributes. | — |
| 12 | UI/UX | Low | [src/components/BookCard.jsx:6-15](src/components/BookCard.jsx#L6-L15) | `getStatusColor` maps `"unread"` (the default/neutral state) to `bg-red-500`. Red conventionally signals an error/urgent state, not "haven't started yet." | Minor semantic-color mismatch that can read as "something's wrong" for the majority-default status. | Use a neutral color (e.g. slate/gray) for `unread`, reserve red for an actual warning state if one is ever added. | — |
| 13 | Project Structure | Low/Medium | repo root vs `src/` | `models/`, `library/`, `utils/`, and `data/` live at the repo root as a parallel source tree to `src/`, rather than being nested under `src/` (or removed, per #2). | Breaks the usual single-source-root convention for a Vite/React project; new contributors have to check two places for "where's the logic." | Once the fate of the vanilla engine is decided (#2), either delete it or move it under `src/` (e.g. `src/engine/`). | — |
| 14 | Reusability / DRY | Low | [models/Book.js:4](models/Book.js#L4), [library/Library.js:15](library/Library.js#L15), [library/Library.js:116](library/Library.js#L116) | The `["unread", "reading", "finished"]` status list is hardcoded in three separate places in the vanilla engine, plus again as literal `<option>` values in `AddBookForm.jsx`. | Adding/renaming a status requires updating four independent locations; easy to miss one and end up with inconsistent validation. | Extract a single shared `BOOK_STATUSES` constant and import it everywhere it's checked or rendered. | — |
| 15 | Dependency Review | Info | [package.json](package.json) | `npm outdated` shows only `eslint` one patch behind (10.7.0 installed → 10.8.0 latest). `npm audit` reports **0 vulnerabilities**. | None currently — flagged for completeness. | Bump `eslint` on the next routine dependency pass; nothing urgent. | — |
| 16 | Performance | Low | [src/context/BookContext.jsx:14-16](src/context/BookContext.jsx#L14-L16) | The entire `books` array is re-serialized to `localStorage` via `JSON.stringify` on every state change (add/delete/update all trigger the same `useEffect`). | Negligible at personal-library scale (dozens of books); would become a measurable cost only at thousands of entries, which this app's UX doesn't anticipate. | No action needed now; worth a debounce or a smarter diff-based persistence layer only if the app grows a bulk-import feature. | — |

**Security (Section 10):** No backend, no auth/tokens, no network calls, no `dangerouslySetInnerHTML`/`eval`, and React's default JSX escaping protects all rendered book data from XSS. `npm audit` is clean. The one relevant gap is robustness item #4 (unvalidated `JSON.parse` of `localStorage`), which is a crash risk rather than an exploitable one since the data source is the same origin. No other security findings.

**Configuration/Env (Section 9):** No environment variables are used or needed; nothing hardcoded that looks like a secret, credential, or environment-specific URL. Clean.

---

## Final Summary

| Score | Value |
|---|---|
| **Overall Project Health** | **6 / 10** |
| Code Quality | 6 / 10 |
| Performance | 8 / 10 |
| Security | 8 / 10 |
| Maintainability | 5 / 10 |
| Scalability | 5 / 10 |
| Test Coverage | 0 / 10 (no tests exist) |

This is a small, clean-looking React app that is let down by two things: a user-facing feature that's silently broken (#1), and an entire parallel implementation of the same domain that was built but never connected (#2), which is where most of the maintainability and consistency risk in this review comes from. There's nothing structurally alarming — no security exposure, no dependency risk, and performance is a non-issue at this scale.

### Top issues, ranked
1. Search bar doesn't filter the rendered list (#1)
2. Dead, disconnected class-based engine (`models/`, `library/`, `utils/`, `data/`, `libraryService.js`) (#2)
3. No duplicate-book prevention in the shipped app (#3)
4. Unguarded `JSON.parse` of `localStorage` on load (#4)
5. Repo doesn't currently pass its own `lint` script (#5)
6. Zero test coverage (#6)
7. Form inputs missing accessible labels (#7)
8. Unused template assets/styles left in `src/` and `public/` (#8)
9. Blocking `alert()` for form validation (#9)
10. Hardcoded status list duplicated across four locations (#14)

### Quick wins (small, high-value, do first)
- Fix `BookList` to render `filteredBooks` — one-line fix, restores a broken feature.
- `git rm` the unused Vite template assets and `App.css`.
- Fix the 4 existing ESLint errors so `npm run lint` passes clean.
- Wrap the `localStorage` `JSON.parse` in try/catch.

### Long-term recommendations
- Make an explicit decision on the vanilla `models`/`library` engine: delete it, or actually wire `libraryService` into `BookContext` to unlock undo/stats/rare-book features in the UI. Don't let both keep existing unconnected.
- Add a test runner (Vitest + React Testing Library) and start with coverage on `BookContext`'s CRUD/search logic, since that's where the app's only real bug was found.
- Centralize book-status/validation rules in one place shared by whichever implementation is kept, instead of duplicating the status list.
- Consider TypeScript (or at least PropTypes) once the component count grows past this — there's currently no shape-checking on the `book` object passed between components.

---
*Generated as a one-time review snapshot. Re-run after the above fixes to track improvement.*
