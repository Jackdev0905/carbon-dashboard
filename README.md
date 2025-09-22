# Carbon Emissions Dashboard

A basic **web-based Carbon (GHG) Emissions Dashboard** built with **Next.js 14 (App Router), React 18, and TypeScript**.  
This project is part of a technical assignment for (주)하나루프.

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
yarn install

```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

### Application Overview

The dashboard helps executives and managers understand company emissions across different time periods and sources.
It includes:
Sidebar navigation (responsive: icons-only on small screens).
Dashboard view (emission trends visualization).
Companies view (list of companies + emissions).
Posts view (related reports, with create/update flow).
Fake backend simulation (lib/api.ts with latency & failure handling).

### Questions & Assumptions

Assumed that data is in-memory only, no persistent DB needed.
Posts are tied to a company (resourceUid) and a specific month (dateTime).
Visualizations can be minimal due to time constraints (line/bar charts for emissions).
Navigation design optimized for desktop first, but mobile-responsiveness was added.

### Architecture Overview

UI Layer (Next.js App Router)
/ → Dashboard (charts, overview)
/companies → Company list + emissions per company
/posts → Reports, editable with optimistic updates

### State Management

Local state + custom hooks (simple demo scale).
API layer simulates async I/O & errors.
Data Flow
UI Component ↔ lib/api.ts (simulated backend) ↔ In-memory data arrays

### Rendering Efficiency Notes
Components are kept small & memoizable (e.g., Post editing state isolated per list item).
Only components depending on updated state re-render (React hooks manage local state).
API calls are async; loading/error states are per-operation to avoid unnecessary rerenders.

### Tradeoffs & Shortcuts

No persistent database → data resets on reload.
Simplified styling (Tailwind + shadcn/ui for buttons, alerts).
Limited charting (single chart library, minimal interactivity).
Posts edit form is inline for simplicity; in a real system, modal/editor would be preferable.

### Design Rationale

Sidebar-first layout for manager-style dashboards (consistent navigation).
Responsive design: icons only on mobile, full labels on desktop.
Feedback UX:
Loading spinners + retry on failures.
Inline error messages for failed post saves.
Minimal but clean color scheme: gray sidebar, white cards, subtle hover effects.

### Next Steps (if time allowed)

Add persistent storage (SQLite / Supabase).
More interactive charts (filters, compare across companies).
Richer post editing (WYSIWYG editor, attachments).
Role-based access control for different user types.



