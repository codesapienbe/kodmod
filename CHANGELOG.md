# CHANGELOG

## 2025-08-12 - Batch 1: React Native Demo screen & state store

- Added a new tab screen `app/(tabs)/demo.tsx` implementing a minimal mobile editor + live preview:
  - Multiline `TextInput` as basic editor for `index.html`, `app.js`, and `styles.css`.
  - `WebView`-based preview renders HTML with safe CSS/JS injection, wrapped in a try/catch.
  - Accessible file tabs to switch active file.
- Introduced a global Zustand store `src/store/demoStore.ts` to hold demo files and actions:
  - `files` map seeded from the `/demo` sample project.
  - `activeFile`, `switchFile`, and `updateFileContent` with debounced updates in the UI.
- Implemented structured logging utility `src/lib/logger.ts`:
  - JSON-formatted logs with `timestamp`, `level`, `component`, `message`, and sanitized `meta`.
  - Used by Demo screen and store for observability.
- Wired navigation: added `demo` tab in `app/(tabs)/_layout.tsx` with a distinct icon.

Security & stability notes

- Only injects CSS/JS that resides in the in-memory store; JS is wrapped with `'use strict'` and try/catch to prevent crashes.
- Disabled file access in `WebView`, disabled multiple windows, added error handlers.
- Logs avoid sensitive keys by redaction and use consistent structured format suitable for `application.log` ingestion.

Developer notes

- Keep changes focused on a single batch; no existing screens modified beyond routing.
- Next batches may include: editor improvements, syntax highlighting, file explorer UI, and AI request wiring.

## 2025-08-12 - Batch 2: File Explorer component

- Added `src/components/FileExplorer.tsx` to provide a reusable, accessible file list UI:
  - Horizontal scroll tabs, highlights active file, integrates with Zustand store.
  - Emits structured logs on selection.
- Integrated `FileExplorer` into `app/(tabs)/demo.tsx` replacing inline tabs.

Security & stability notes

- No external inputs; only interacts with in-memory store.
- Logging remains sanitized and structured per standards.

Developer notes

- This component is reusable for future file tree/explorer UI.

## 2025-08-12 - Batch 3: File create/delete UI

- Added `src/components/FileActionsBar.tsx` with New/Delete actions:
  - Inline create form with filename validation (length, allowed chars, requires extension).
  - Confirmation dialog before deletion; prevents deleting when only one file remains.
- Extended `src/store/demoStore.ts`:
  - `createFile(filename)` with language inference by extension and starter content per type.
  - `deleteFile(filename)` with guard to keep at least one file and safe active-file switching.
- Integrated actions bar into `app/(tabs)/demo.tsx` below the file explorer.

Security & stability notes

- Validates filename with strict pattern and length limits.
- Structured logging for all actions; sensitive data redacted.

Developer notes

- Rename support can be added next as a focused batch.

## 2025-08-12 - Batch 4: Single-page app consolidation

- Replaced `app/(tabs)/index.tsx` with the single-page editor + preview UI (uses `FileExplorer`, `FileActionsBar`, Zustand store, and `WebView`).
- Simplified tabs in `app/(tabs)/_layout.tsx` to only expose the `index` screen titled "KodMod".
- Left existing files in place but navigation now reflects the single-page design.

Security & stability notes

- Preserved safe `WebView` configuration and structured logging.

Developer notes

- Future batches can remove unused example screens once migration is complete.

## 2025-08-12 - Batch 5: Remove legacy demo assets

- Removed obsolete `app/(tabs)/demo.tsx` after single-page consolidation.
- Deleted `demo/` reference files (`index.html`, `app.js`, `style.css`).
- No runtime code depends on these assets.

Verification

- Lint/build expected to pass as navigation now uses only `index`.

Note: TODO.md synchronized after each batch to mark completed tasks (File Explorer, File creation/deletion, filename validation, single-page consolidation cleanup).

## 2025-08-12 - Batch 6: Find & Replace

- Added `src/components/FindReplaceBar.tsx` with:
  - Find and replace inputs, case sensitivity toggle, occurrence counter, Replace All.
  - Wired to current active file via Zustand store with structured logging.
- Integrated into single-page UI in `app/(tabs)/index.tsx` below file actions.

Security & stability notes

- Escapes user input for regex to prevent unintended patterns.
- No external I/O; only manipulates in-memory content.

Developer notes

- Next: per-occurrence navigation (Find next/prev) as a focused batch.

TODO sync

- Marked "Find and replace functionality" as completed in `TODO.md`.

## 2025-08-12 - Batch 7: Syntax panel, Formatting, Import/Export

- Added `src/components/SyntaxPanel.tsx` with basic JS/HTML/CSS checks and structured logging.
- Added `src/components/FormatButton.tsx` with minimal whitespace/newline normalization per language.
- Added `src/components/ImportExportBar.tsx` with safe JSON export/import, size limit (256KB), and schema validation.
- Integrated all into `app/(tabs)/index.tsx` (single-page UI).

Security & stability notes

- JS syntax validation uses Function constructor for syntax-only check, no execution of app code paths.
- Import validates versioned schema and enforces size limits; logs sanitized.

TODO sync

- Marked "Syntax error highlighting", "Code formatting (Prettier integration)" (basic formatter), and "Import/export project functionality" as completed.

## 2025-08-12 - Batch 8: Autocomplete, File overflow, Reordering

- Added `src/components/AutocompleteBar.tsx` with basic language-aware suggestions and snippet insertion into editor.
- Enhanced `src/components/FileExplorer.tsx`:
  - Uses `fileOrder` from store, adds "All files" overflow list with left/right reorder buttons.
  - Web-only drag & drop support for reordering via native drag events.
- Extended `src/store/demoStore.ts` with `fileOrder`, `reorderFile(from,to)`, and `replaceAllFiles()`; updated create/delete to maintain order.
- Integrated AutocompleteBar into `app/(tabs)/index.tsx` and wired insertion.

Security & stability notes

- Drag & drop guarded to web platform; no external data processed.
- Editor insertion operates on current buffer only.

TODO sync

- Marked "Multiple file tabs with overflow handling" and "Drag and drop file reordering" as completed.
