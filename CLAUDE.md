# CLAUDE.md — Dashboard Completo r1

This file provides guidance for AI assistants working with this codebase.

## Project Overview

A modern, dark-themed React analytics dashboard with Portuguese-language business metrics. Built with Vite + React 19 + Tailwind CSS + Recharts. Fully frontend-only — all data is mocked; no backend, no API, no database.

## Development Commands

```bash
npm run dev       # Start dev server with HMR (Vite)
npm run build     # Production build → dist/
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

## Architecture

### Entry Point Chain
```
index.html → src/main.jsx → src/App.jsx → src/pages/Dashboard.jsx
```

### Directory Structure
```
src/
├── components/        # Reusable UI components (one per file)
├── pages/             # Page-level components (currently only Dashboard)
├── data/              # Mock data (mockData.js)
└── assets/            # Static assets (images, SVGs)
```

### Component Hierarchy
```
App
├── Sidebar           # Navigation with badges
├── Header            # Title, search, notifications
└── Dashboard (page)
    ├── KpiCard ×6    # Metric cards with trend indicators
    ├── RevenueChart          # Area chart — receita/despesas/lucro
    ├── SalesChannelChart     # Donut pie chart by channel
    ├── WeeklyVisitorsChart   # Grouped bar chart
    ├── RegionChart           # Horizontal bar chart by BR region
    ├── OrdersTable           # Recent orders table
    ├── TopProductsTable      # Product performance list
    └── AlertsPanel           # Typed alert notifications
```

## Key Conventions

### File & Naming
- **Components**: PascalCase filenames with `.jsx` extension (`KpiCard.jsx`)
- **Utilities/data**: camelCase (`mockData.js`)
- **Functions**: camelCase (`formatValue`, `renderCustomLabel`)
- **Color/config maps**: UPPERCASE or camelCase constants (e.g., `COLORS`, `statusConfig`)

### Imports Order
```javascript
import React from 'react'                          // React (if needed)
import { Icon } from 'lucide-react'               // Third-party libs
import Component from '../components/Component'   // Internal components
import { data } from '../data/mockData'           // Data/utilities
```

### Component Pattern
All components are **stateless functional components**:
```javascript
export default function ComponentName({ prop1, prop2 }) {
  // No useState / useEffect — purely presentational
  return <div className="tailwind-classes">...</div>
}
```

### Styling
- Use **Tailwind utility classes** exclusively — no inline styles, no CSS modules
- Dark mode is the default and only theme (backgrounds: `bg-gray-900`, `bg-gray-950`)
- Use `clsx` for conditional class application:
  ```javascript
  import clsx from 'clsx'
  className={clsx('base-classes', condition && 'conditional-class')}
  ```
- Responsive breakpoints: `sm:`, `lg:`, `xl:` prefixes as needed

### Data & Language
- All business-domain labels are in **Portuguese**: `receita`, `despesas`, `lucro`, `pedidos`, `tendência`, etc.
- Mock data lives in `src/data/mockData.js` — this is the single source of truth for all chart/table data
- To add a new data series, add it to `mockData.js` and import in the relevant component

### Charts (Recharts)
- Always wrap with `<ResponsiveContainer width="100%" height={N}>` for responsiveness
- Define custom tooltips as inner components named `CustomTooltip`
- Use `renderCustomLabel` pattern for pie chart labels
- Chart color palettes are defined as local `COLORS` arrays

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 19.2 | UI framework |
| Vite | 7.3 | Build tool & dev server |
| Tailwind CSS | 3.4 | Utility-first styling |
| Recharts | 3.7 | Chart components |
| Lucide React | 0.575 | Icon set |
| clsx | 2.1 | Conditional classNames |
| ESLint | 9 | Linting (flat config) |

## ESLint Configuration

Uses ESLint 9 flat config (`eslint.config.js`):
- `@eslint/js` recommended rules
- `eslint-plugin-react-hooks` rules enabled
- `eslint-plugin-react-refresh` rules enabled
- Uppercase/underscore variable names are exempt from the `no-unused-vars` rule
- `dist/` directory is ignored

Always run `npm run lint` before committing to ensure no linting errors.

## No TypeScript

The project uses plain JavaScript + JSX. TypeScript type packages are installed as dev dependencies but there is **no `tsconfig.json`** and no TS compilation. Do not convert files to `.tsx`/`.ts` unless explicitly asked.

## No Testing Infrastructure

There are currently no tests, test runners, or testing libraries. Do not add test files unless explicitly asked.

## Adding New Components

1. Create `src/components/NewComponent.jsx`
2. Use functional component pattern (no class components)
3. Import and place it in `src/pages/Dashboard.jsx` (or `App.jsx` for layout elements)
4. Use Tailwind classes for all styling
5. Pull data from `src/data/mockData.js` — do not hardcode data inside components

## Adding New Mock Data

Edit `src/data/mockData.js`. Export new datasets as named exports:
```javascript
export const newDataSet = [
  { label: 'Item A', value: 100 },
  // ...
]
```

## Git Workflow

- Primary branch: `master`
- Feature branches follow the pattern: `claude/<description>-<session-id>`
- Commit messages use conventional prefixes: `feat:`, `fix:`, `chore:`, `docs:`
- Remote: `mensuraeng/Dashboard-Completo-r1`
