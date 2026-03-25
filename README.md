# Dashboard Completo - React + Vite Analytics Dashboard

A comprehensive analytics dashboard built with React 19 and Vite, featuring real-time data visualization, key performance indicators, and business metrics tracking.

## Features

- 📊 **Data Visualization** - Recharts integration for multiple chart types
- 🎨 **Modern UI** - Tailwind CSS for responsive design
- ⚡ **Fast Development** - Vite with HMR (Hot Module Replacement)
- 📈 **Analytics Components** - KPI cards, revenue charts, visitor trends, regional data, and more
- 🧪 **Code Quality** - ESLint configuration for code consistency

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts the development server at `http://localhost:5173`

### Build

```bash
npm run build
```

Creates optimized production build in the `dist/` directory.

### Linting

```bash
npm run lint
```

## Claude Code Plugins

This project is enhanced with Claude Code plugins for improved development workflow:

### Installed Plugins

- **project-manager** (`project-manager@rube-cc-skills`) - Project management and organization utilities
- **Marketplace** - rube-de/cc-skills

### Setup Instructions

To set up the same development environment:

```bash
claude plugin marketplace add rube-de/cc-skills
claude plugin install project-manager@rube-cc-skills
```

For details, see `.claude/plugins.json`

## Project Structure

```
src/
├── components/        # Reusable React components
│   ├── Sidebar.jsx
│   ├── Header.jsx
│   ├── KpiCard.jsx
│   ├── Charts/        # Chart components
│   └── Tables/        # Data table components
├── pages/             # Page components
├── data/              # Mock data and data utilities
├── assets/            # Static assets
└── App.jsx            # Root component
```

## Technology Stack

- **Framework**: React 19.2.0
- **Build Tool**: Vite 7.3.1
- **Styling**: Tailwind CSS with PostCSS
- **Charting**: Recharts 3.7.0
- **Icons**: Lucide React
- **Linting**: ESLint

## Development

Currently using:
- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react) for Fast Refresh with Babel
