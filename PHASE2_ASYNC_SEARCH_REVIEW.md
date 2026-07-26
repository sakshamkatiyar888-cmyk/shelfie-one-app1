# Implementation Review — Phase 2 (Days 4-5): Async Book Search (Vanilla JS)

**Task spec reviewed:** standalone vanilla-JS HTML page that searches the Open Library API, with a
loading/error state, an in-memory "My List," a debounced live-search challenge, and an async/await
chaining stretch goal.

**Method:** Full repository file-tree scan, `git log --all` / `git branch -a` (single commit, no
other branches, no unmerged work), and repo-wide `grep` for the task's signature APIs/patterns:
`openlibrary`, `fetch(`, `AbortController`, `debounce`.

**Result: 0 of 9 requirements are implemented.** Nothing in this repository touches the Open
Library API, `fetch`, or any of the async patterns the task asks for.

---

## Requirement-by-requirement status

| # | Requirement | Status | Evidence |
|---|-------------|--------|----------|
| 1 | Single standalone HTML page (no React) | ❌ Not implemented | The only `*.html` file in the repo is [index.html](index.html), which is the Vite entry point for the existing React app (`<div id="root">` + `<script src="/src/main.jsx">`). No separate vanilla page exists anywhere. |
| 2 | Search input + button, fetches `https://openlibrary.org/search.json?q=...` | ❌ Not implemented | `grep -r "openlibrary"` and `grep -r "fetch("` return zero matches across the entire repo (excluding `node_modules`/`.git`). |
| 3 | Render results as cards (title, author, cover image) | ❌ Not implemented | No code renders Open Library results. The only "card" component in the repo is [BookCard.jsx](src/components/BookCard.jsx), which renders locally-entered books from `BookContext`, not API search results. |
| 4 | Loading spinner while request is in flight | ❌ Not implemented | No loading/spinner state exists anywhere in the codebase; there's no async request for one to represent. |
| 5 | Graceful error state on request failure/timeout | ❌ Not implemented | No `try/catch`/`.catch()` around any network call exists (there are no network calls). |
| 6 | "Save to my list" button per card → in-memory array → separate "My List" section | ❌ Not implemented | The closest analog is `BookContext`'s `addBook`, but it persists to `localStorage` (not in-memory-only) and adds locally-typed books, not API search results. No "My List" section exists. |
| 7 | **Challenge:** debounced live search via `setTimeout`/`clearTimeout` | ❌ Not implemented | `grep -ri "debounce"` across source files returns no matches (the only hit is this review's sibling file, [CODE_REVIEW.md](CODE_REVIEW.md), which merely mentions debouncing as a *future* suggestion for `localStorage` writes — unrelated to this task). |
| 8 | **Challenge:** cancel in-flight request with `AbortController` on new keystroke | ❌ Not implemented | `grep -ri "AbortController"` returns zero matches anywhere in the repo. |
| 9 | **Stretch:** chain two `async/await` calls (search by author → fetch bio), reject gracefully, no unhandled rejections | ❌ Not implemented | No author-bio endpoint call, no chained `async/await` sequence, exists anywhere. |

**Score: 0 / 6 core requirements · 0 / 2 challenge · 0 / 1 stretch → 0% complete.**

---

## What actually exists in the repo instead

For context, since none of the above is present, here's what *is* here (already covered in
[CODE_REVIEW.md](CODE_REVIEW.md)):

- A React 19 + Vite + Tailwind app (`src/`) for manually adding/tracking books via a form, backed
  by `localStorage` — entirely synchronous, no network I/O.
- A parallel, disconnected vanilla-JS "library engine" (`models/`, `library/`, `utils/`, `data/`,
  `index.js`) — also entirely synchronous/in-memory, no `fetch`, no promises beyond what JS
  provides implicitly.

Both are **Phase-1-shaped** work (local CRUD over a static list). Neither touches promises,
`async/await`, the event loop, `fetch`, or error/loading states — which is exactly the gap Phase 2
is meant to fill. This isn't a partial implementation with rough edges; the async-search feature
simply hasn't been started.

---

## Recommendation

Build a new standalone file — e.g. `async-search.html` (+ a co-located `async-search.js`) at the
repo root or under `public/` — kept separate from the React app per the spec ("no React yet").
Suggested build order, matching the task's own structure:

1. Static markup: search `<input>` + button, empty results container, empty "My List" section.
2. `fetch` on button click → render cards (title/author/cover via Open Library's `cover_i` →
   `https://covers.openlibrary.org/b/id/{cover_i}-M.jpg`) → add loading spinner + `try/catch` error
   state around the fetch.
3. Wire "Save to my list" per card into an in-memory array + re-render the "My List" section.
4. Swap the button-click trigger for `input`-event live search, debounced with
   `setTimeout`/`clearTimeout`, and cancel the previous request with `AbortController` each
   keystroke.
5. Stretch: on a name-looking query, chain a second `await fetch` to Open Library's author endpoint
   for the top result, with its own `try/catch` so a failure in either call surfaces a rejection
   message without an unhandled promise rejection.

Nothing from the current repo needs to change to start this — it's additive, isolated work.
