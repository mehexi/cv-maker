# CV Builder — AGENT.md

## Project Overview

A Next.js web application where users can build their CV in two modes:

1. **AI Mode** — User clicks "Fill with AI", a modal opens, they describe themselves in
   a chat-style input, the AI generates a structured CV, shows a text preview, and on
   acceptance auto-fills the entire input panel.
2. **Manual Mode** — Traditional form where the user fills in each field themselves.

Both modes share the same two-panel layout: input form on the left, live CV preview on the right.
Users can switch between modes at any time. The CV can be downloaded as a PDF.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | TailwindCSS + Shadcn UI (UI only — never inside theme components) |
| PDF Export | `html2pdf.js` |
| AI | Anthropic Claude API via `@anthropic-ai/sdk` (server-side route) |
| State | React `useState` / `useContext` |

---

## App Layout

```
┌─────────────────────────────────────────────────────────────────────┐
│  Header: "CV Builder"    [✦ Fill with AI]  [Manual]  [Download PDF] │
├────────────────────────┬────────────────────────────────────────────┤
│   INPUT PANEL (left)   │   PREVIEW PANEL (right)                    │
│   ~40% width           │   ~60% width                               │
│                        │                                            │
│   Form fields          │   Live CV preview                          │
│   (editable always)    │   Renders DefaultTheme                     │
│                        │                                            │
└────────────────────────┴────────────────────────────────────────────┘
```

- Fixed two-column split on `lg` breakpoint and above.
- On mobile: vertical stack, sticky bottom bar with "Form" / "Preview" tab toggle.
- The input panel is always editable regardless of mode — AI just pre-fills it.

---

## File Structure

```
/app
  page.tsx                        # Root page — two-panel layout
  layout.tsx                      # Root layout, fonts, metadata
  /api
    /generate-cv
      route.ts                    # POST — receives user description, returns CVData JSON

/components
  /InputPanel
    InputPanel.tsx                 # Left panel wrapper
    ModeToggle.tsx                 # "Fill with AI" / "Manual" toggle buttons
    PersonalInfoSection.tsx
    SummarySection.tsx
    ExperienceSection.tsx
    EducationSection.tsx
    SkillsSection.tsx
    ProjectsSection.tsx
    CertificationsSection.tsx

  /AIModal
    AIModal.tsx                    # The AI chat modal (full spec below)
    AIPreviewPane.tsx              # Shows structured text preview of generated CV
    AIChat.tsx                     # Textarea + send button for user description

  /PreviewPanel
    PreviewPanel.tsx               # Renders active theme with live cvData
    /themes
      DefaultTheme.tsx             # Single ATS-safe theme

  /shared
    SectionHeader.tsx
    RepeatableEntry.tsx
    DownloadButton.tsx

/lib
  types.ts                         # CVData interfaces
  defaultData.ts                   # Empty/blank default CV state
  pdfExport.ts                     # html2pdf.js utility
  prompts.ts                       # System prompt for CV generation

/hooks
  useCVData.ts                     # cvData state + all update helpers
  useAIModal.ts                    # AI modal open/close + generation state
```

---

## Data Model (`/lib/types.ts`)

```ts
export interface PersonalInfo {
  fullName: string
  email: string
  phone: string
  location: string          // "City, Country"
  linkedin: string
  website: string
}

export interface Experience {
  id: string
  jobTitle: string
  company: string
  location: string
  startDate: string         // "Jan 2022"
  endDate: string           // "Mar 2024" | "Present"
  current: boolean
  bullets: string[]         // achievement bullet points
}

export interface Education {
  id: string
  degree: string
  institution: string
  location: string
  startDate: string
  endDate: string
  gpa?: string
}

export interface Project {
  id: string
  name: string
  description: string
  link?: string
}

export interface Certification {
  id: string
  name: string
  issuer: string
  date: string
}

export interface CVData {
  personal: PersonalInfo
  summary: string
  experience: Experience[]
  education: Education[]
  skills: string[]
  projects: Project[]
  certifications: Certification[]
}
```

---

## AI Modal — Full Spec (`/components/AIModal/AIModal.tsx`)

### Trigger

- Header button: **"✦ Fill with AI"** — opens the modal
- Keyboard shortcut: `Cmd+K` / `Ctrl+K`

### Modal Layout

```
┌────────────────────────────────────────────────────────────┐
│  ✦ Fill with AI                                      [✕]   │
├────────────────────────────────────────────────────────────┤
│                                                            │
│   STEP 1 — visible before generation                       │
│   ┌──────────────────────────────────────────────────┐     │
│   │  Tell me about yourself...                       │     │
│   │                                                  │     │
│   │  (multiline textarea, ~6 rows)                   │     │
│   └──────────────────────────────────────────────────┘     │
│   [Generate CV  →]                                         │
│                                                            │
│   ─────────────────────────────────────────────────────    │
│                                                            │
│   STEP 2 — visible after generation (replaces Step 1)      │
│   Structured text preview of the generated CV              │
│   (scrollable, read-only)                                  │
│                                                            │
│   [✎ Edit description]      [✓ Looks good — Apply]        │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

### Modal States

| State | What is visible |
|---|---|
| `idle` | Textarea + "Generate CV" button |
| `loading` | Spinner + "Generating your CV…" text. Textarea disabled. |
| `preview` | Structured text preview. Two buttons: "Edit description" + "Looks good — Apply" |
| `error` | Error message + "Try again" button. Textarea re-enabled with previous input. |

### Step 1 — User Input

- Large `<textarea>` placeholder:
  ```
  Tell me about yourself — your name, job, experience, education, and skills.

  Example: "I'm Sarah, a software engineer with 5 years of experience at Google
  and Meta. I studied Computer Science at MIT. I'm skilled in React, Python,
  and system design..."
  ```
- Min-height: 160px, resizable vertically
- Character count shown below (no hard limit, soft suggestion: 100–800 chars)
- "Generate CV →" button — disabled while textarea is empty

### Step 2 — AI Preview Pane (`AIPreviewPane.tsx`)

After a successful generation, show a **structured plain-text preview** of the CV data.
This is NOT the styled CV theme — it is a readable, formatted text summary so the user
can quickly scan what the AI produced before committing.

Format:

```
NAME
Alexis Jean Asuncione

CONTACT
Email: alexis@gmail.com  |  Phone: (053) 123 4567  |  Location: Wisconsin, USA

SUMMARY
Currently working as the head software engineer...

EXPERIENCE
Head Software Engineer — Engineering Institute of Wisconsin
2019 – 2022
• Responsible for planning and development of various computer software
• Evaluated software and ensured proper functioning

EDUCATION
Masteral Software Engineering — Wisconsin State University  (2016)

SKILLS
Web Developing, Web Incoiding, Web Troubleshooting

PROJECTS
(none generated)

CERTIFICATIONS
(none generated)
```

- Rendered in a monospace-ish font (`font-family: 'Courier New', monospace`) inside a
  scrollable `<pre>` or styled `<div>`
- Background: light gray (`#f5f5f5`), padding 16px, border-radius 8px
- Max height: 400px, `overflow-y: auto`
- Read-only — user cannot edit here (they click "Edit description" to go back)

### Buttons After Preview

- **"✎ Edit description"** — goes back to Step 1 with their previous text preserved
- **"✓ Looks good — Apply"** — closes modal, calls `setCVData(generatedData)`, which
  instantly fills every field in the input panel and updates the live preview

### On Apply

- Modal closes with a smooth fade-out
- Input panel fields animate into their new values (or simply populate instantly — no
  animation required, instant is fine)
- Show a brief toast notification: `"CV filled! You can now edit any field."`
- Mode switches to Manual so user can freely edit

---

## API Route (`/app/api/generate-cv/route.ts`)

### Request

```ts
// POST /api/generate-cv
{
  description: string   // raw user input from the textarea
}
```

### Response

```ts
// 200 OK
{
  cvData: CVData        // fully populated CVData object
}

// 400
{ error: "Description is required" }

// 500
{ error: "Failed to generate CV" }
```

### Implementation

```ts
import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'
import { SYSTEM_PROMPT } from '@/lib/prompts'

const client = new Anthropic()

export async function POST(req: NextRequest) {
  const { description } = await req.json()

  if (!description?.trim()) {
    return NextResponse.json({ error: 'Description is required' }, { status: 400 })
  }

  const message = await client.messages.create({
    model: 'claude-opus-4-5',
    max_tokens: 2048,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: description,
      },
    ],
  })

  const raw = message.content[0].type === 'text' ? message.content[0].text : ''

  // Strip markdown fences if present
  const cleaned = raw.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim()

  try {
    const cvData = JSON.parse(cleaned)
    return NextResponse.json({ cvData })
  } catch {
    return NextResponse.json({ error: 'Failed to parse CV data' }, { status: 500 })
  }
}
```

---

## AI System Prompt (`/lib/prompts.ts`)

```ts
export const SYSTEM_PROMPT = `
You are a professional CV writer. The user will describe themselves in plain text.
Your job is to extract their information and return a single valid JSON object
matching the CVData schema below. Do not include any explanation, markdown, or
text outside the JSON object.

Rules:
- Generate realistic, professional bullet points for experience even if the user
  was brief. Infer reasonable achievements based on the role described.
- If a field is not mentioned, use an empty string "" or empty array [].
- Dates should be in "Mon YYYY" format e.g. "Jan 2020". If only a year is given,
  use "Jan YYYY" for start and "Dec YYYY" for end.
- skills[] is a flat array of strings e.g. ["React", "TypeScript", "Node.js"]
- Every repeatable entry must have a unique id — use this format: "exp-1", "edu-1",
  "proj-1", "cert-1" etc. (increment per type)
- Summary should be 2–4 professional sentences written in first person.
- Generate 2–4 bullet points per experience entry.

Return ONLY this JSON structure:

{
  "personal": {
    "fullName": "",
    "email": "",
    "phone": "",
    "location": "",
    "linkedin": "",
    "website": ""
  },
  "summary": "",
  "experience": [
    {
      "id": "exp-1",
      "jobTitle": "",
      "company": "",
      "location": "",
      "startDate": "",
      "endDate": "",
      "current": false,
      "bullets": []
    }
  ],
  "education": [
    {
      "id": "edu-1",
      "degree": "",
      "institution": "",
      "location": "",
      "startDate": "",
      "endDate": "",
      "gpa": ""
    }
  ],
  "skills": [],
  "projects": [],
  "certifications": []
}
`
```

---

## Mode Toggle (`/components/InputPanel/ModeToggle.tsx`)

Two buttons side by side at the top of the input panel:

```
[✦ Fill with AI]   [✎ Manual]
```

- **Fill with AI** — opens the AIModal. Active state when modal is open.
- **Manual** — closes the modal if open. Always allows direct form editing.
- Both modes keep the form editable — "Manual" just means no AI modal is triggered.
- After AI applies, mode auto-switches to Manual.
- Style: pill toggle, active button has dark fill, inactive is outlined.

---

## State Management (`/hooks/useCVData.ts`)

```ts
const {
  cvData,
  setCVData,             // ← used by AI apply to replace all data at once
  updatePersonal,
  updateSummary,
  addExperience, updateExperience, removeExperience,
  addEducation,  updateEducation,  removeEducation,
  updateSkills,
  addProject,    updateProject,    removeProject,
  addCertification, updateCertification, removeCertification,
} = useCVData()
```

`setCVData(newData: CVData)` replaces the entire state at once — used exclusively
by the AI apply action.

---

## AI Modal Hook (`/hooks/useAIModal.ts`)

```ts
type ModalState = 'idle' | 'loading' | 'preview' | 'error'

const {
  isOpen,
  open,               // opens modal, resets to idle
  close,              // closes modal
  modalState,         // 'idle' | 'loading' | 'preview' | 'error'
  description,        // current textarea value
  setDescription,
  generatedData,      // CVData | null — result from API
  previewText,        // formatted plain-text preview string
  errorMessage,
  generate,           // calls POST /api/generate-cv
  apply,              // calls setCVData(generatedData) then close()
  reset,              // back to idle, keeps description
} = useAIModal(setCVData)
```

---

## PDF Export (`/lib/pdfExport.ts`)

```ts
import html2pdf from 'html2pdf.js'

export function exportToPDF(fullName: string) {
  const element = document.getElementById('cv-preview')
  if (!element) return

  const filename = `${fullName.toLowerCase().replace(/\s+/g, '-')}-cv.pdf`

  html2pdf().set({
    margin: 15,
    filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, letterRendering: true },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
  }).from(element).save()
}
```

---

## DefaultTheme ATS Rules (non-negotiable)

All of these must be followed in `DefaultTheme.tsx`:

- Single column layout only — no side-by-side columns
- No icons, images, or graphics of any kind
- No Tailwind inside the theme file — inline styles or CSS modules only
- Standard section headings: `Summary`, `Experience`, `Education`, `Skills`, `Projects`, `Certifications`
- Web-safe fonts only: `Georgia`, `Times New Roman`, or `Arial`
- All text must be real DOM nodes — selectable in browser and in exported PDF
- Empty sections must not render their heading
- Skills rendered as comma-separated plain text
- Dates as plain text strings — no formatting

---

## Environment Variables

```env
# .env.local
ANTHROPIC_API_KEY=your_key_here
```

The API key is used server-side only in `/app/api/generate-cv/route.ts`.
Never expose it to the client.

---

## Key Implementation Notes

1. The AI modal is the only thing that calls the API. All other interactions are client-side.
2. `setCVData` replaces the entire form state at once — every input field reactively
   updates because they all read from the same `cvData` context.
3. The preview pane (`AIPreviewPane`) formats `CVData` into plain text client-side —
   it does NOT make another API call.
4. After applying, show a Shadcn `<Toast>`: `"CV filled! You can now edit any field."`
5. The form must remain editable at all times — the AI just saves typing, it doesn't lock anything.
6. Use `crypto.randomUUID()` for all repeatable entry IDs — never array index as React key.
7. Default state (`defaultData.ts`) should be all empty strings and empty arrays — no
   placeholder data, since the AI fills it.
8. The API route must be server-side only. Do not call the Anthropic SDK from the client.

---

## User Flow (end to end)

```
User opens app
  → Empty form on left, blank preview on right

User clicks "✦ Fill with AI"
  → AIModal opens (idle state)

User types description e.g.
  "I'm Mehedi, a full-stack developer from Dhaka. I work at Betopia as a
   Shopify developer and I'm building a SaaS called Chatlix. I use Go,
   Next.js, TypeScript, PostgreSQL..."

User clicks "Generate CV →"
  → Modal switches to loading state (spinner)
  → POST /api/generate-cv called with description
  → Claude returns structured CVData JSON

Modal switches to preview state
  → Structured plain-text preview shown
  → User reads through, looks correct

User clicks "✓ Looks good — Apply"
  → Modal closes
  → All input panel fields instantly populate
  → Live preview on right renders full CV
  → Toast: "CV filled! You can now edit any field."

User tweaks a field manually
  → Preview updates in real time

User clicks "Download PDF"
  → A4 PDF downloaded
```

---

## Out of Scope (this version)

- Multiple CV themes
- Streaming AI response (generate all at once, not token by token)
- User accounts or saved CVs
- Re-generating individual sections only
- Import from LinkedIn or existing PDF
