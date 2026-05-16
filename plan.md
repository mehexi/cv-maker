# CV Builder — Updated Implementation Plan

## Phase 1: Fix Existing Core
- [ ] **lib/defaultData.ts** — Keep realistic placeholder data for a complete preview on first load
- [ ] **hooks/useCVData.ts** — Export `setCvData` so AI apply can replace all data at once
- [ ] **components/PreviewPanel/themes/DefaultTheme.tsx** — Rewrite using inline styles (no Tailwind inside theme — ATS requirement)
- [ ] **lib/pdfExport.ts** — Create utility function `exportToPDF(fullName)` wrapping `html2pdf().set().from().save()`
- [ ] **components/shared/DownloadButton.tsx** — Refactor to delegate to `lib/pdfExport.ts`
- [ ] **lib/prompts.ts** — Create `SYSTEM_PROMPT` constant for Claude API (CVData JSON schema)

## Phase 2: AI API Route
- [ ] **app/api/generate-cv/route.ts** — POST endpoint receiving `{ description }`, calling Anthropic Claude SDK, returning parsed `CVData` JSON

## Phase 3: AI Modal Hook
- [ ] **hooks/useAIModal.ts** — Manages modal state (`idle | loading | preview | error`), description text, generated `CVData`, preview text formatting, `generate()`, `apply()`, `reset()`

## Phase 4: AI Modal Components
- [ ] **components/AIModal/AIChat.tsx** — Textarea (~6 rows) + "Generate CV →" button with char count, disabled while empty
- [ ] **components/AIModal/AIPreviewPane.tsx** — Monospace (`Courier New`) read-only structured plain-text preview with gray background, scrollable
- [ ] **components/AIModal/AIModal.tsx** — Modal container (dialog overlay) handling 4 states: idle (Chat), loading (spinner), preview (PreviewPane), error (message + retry). Cmd+K / Ctrl+K shortcut

## Phase 5: Mode Toggle & Layout Integration
- [ ] **components/InputPanel/ModeToggle.tsx** — Pill toggle: `[✦ Fill with AI] [✎ Manual]`, active state styling
- [ ] **InputPanel.tsx** — Add ModeToggle at top
- [ ] **app/page.tsx** — Wire AIModal trigger button in header, integrate mode toggle, toast notification on apply

## Phase 6: Polish & Verify
- [ ] Verify `npm run build` passes with no type or lint errors
- [ ] Verify all ATS rules in DefaultTheme (no Tailwind, no icons, single column, etc.)
- [ ] Verify empty default state on first load
- [ ] Verify PDF download works
