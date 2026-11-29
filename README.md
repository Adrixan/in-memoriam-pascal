# In Memoriam Pascal

An interactive Pascal programming tutorial web application with a retro 80s CRT aesthetic. Learn Pascal programming through 15 progressive levels with real-time in-browser code execution.

![License](https://img.shields.io/badge/license-PolyForm%20Noncommercial%201.0.0-blue.svg)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)
[![CI](https://github.com/Adrixan/in-memoriam-pascal/actions/workflows/ci.yml/badge.svg)](https://github.com/Adrixan/in-memoriam-pascal/actions/workflows/ci.yml)

## Features

- **15 Progressive Tutorial Levels** - From "Hello World" to records, pointers, and modular programming
- **Real-time Pascal Execution** - In-browser compilation and execution via Pascal.js
- **Monaco Code Editor** - Full-featured editor with Pascal syntax highlighting and custom CRT theme
- **Interactive Hint System** - Progressive disclosure hints to guide learning
- **Solution Validation** - Automatic checking with context-aware error feedback
- **Offline Support** - PWA caches the application for offline use after first load
- **Progress Persistence** - Local browser storage for code and progress
- **German/English Localization** - Full i18n support
- **Retro CRT Aesthetic** - Authentic 80s terminal visual experience
- **Accessibility** - WCAG 2.1 AA compliant

## Screenshots

Screenshots will be added after the current UI and execution flow are finalized.

## Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React 19 |
| **Language** | TypeScript 7 (lint: Oxlint, type-aware via oxlint-tsgolint) |
| **Build Tool** | Vite 6 |
| **State Management** | Zustand 5 |
| **Code Editor** | Monaco Editor |
| **Pascal Execution** | Pascal.js (LLVM.js-based) |
| **Styling** | Tailwind CSS 4 |
| **Animations** | Framer Motion |
| **i18n** | i18next + react-i18next |
| **Storage** | Debounced localStorage |
| **PWA** | vite-plugin-pwa + Workbox |
| **Testing** | Vitest + Testing Library + Playwright |
| **Icons** | Lucide React |

## Prerequisites

- **Node.js** 22.22.2 or higher
- **npm** 10.x or higher

## Installation

```bash
# Clone the repository
git clone https://github.com/Adrixan/in-memoriam-pascal.git
cd in-memoriam-pascal

# Install dependencies
npm install
```

## Development

```bash
# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`.

## Build

```bash
# Production build
npm run build

# Preview production build
npm run preview
```

## Testing

```bash
# Run unit and integration tests
npm run test

# Run tests with coverage report
npm run test:coverage

# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui

# Dependency audit gate (CI): fails on any advisory not accepted in audit-exceptions.json
npm run audit
```

Accepted audit exception: GHSA-gcqx-w48m-w2h4 (deepmerge prototype poisoning, no fixed release, build time only via vite-plugin-pwa > workbox-build), see `audit-exceptions.json`.

## Project Structure

```
in-memoriam-pascal/
├── public/                 # Static assets
│   ├── icons/              # PWA icons
│   ├── manifest.json       # PWA manifest
│   └── robots.txt
├── src/
│   ├── components/         # React components
│   │   ├── common/         # Shared UI components (CRTOverlay, RetroButton, RetroPanel)
│   │   ├── editor/         # Code editor components (CodeEditor, OutputWindow, RunButton)
│   │   ├── layout/         # Layout components (Header, Layout)
│   │   └── tutorial/       # Tutorial components (HintSystem, LevelCard, LevelNav, etc.)
│   ├── data/               # Tutorial content and level definitions
│   ├── hooks/              # Custom React hooks
│   ├── i18n/               # Internationalization configuration and translations
│   │   └── locales/        # Translation files (de, en)
│   ├── lib/                # Utility libraries
│   │   ├── storage/        # Persistent browser storage
│   │   └── utils/          # Utility functions
│   ├── pages/              # Page components (HomePage, TutorialPage, NotFoundPage)
│   ├── services/           # Business logic services
│   │   ├── interpreter/    # Pascal interpreter service
│   │   └── validation/     # Solution validation and error analysis
│   ├── stores/             # Zustand state stores
│   ├── styles/             # Global styles
│   ├── types/              # TypeScript type definitions
│   ├── App.tsx             # Root application component
│   ├── main.tsx            # Application entry point
│   └── sw.ts               # Service worker for PWA
├── tests/
│   ├── unit/               # Unit tests
│   ├── integration/        # Integration tests
│   └── e2e/                # End-to-end tests
├── external/               # External dependencies (pascal.js submodule)
├── package.json
├── vite.config.ts          # Vite configuration
├── vitest.config.ts        # Vitest configuration
├── playwright.config.ts    # Playwright configuration
└── tsconfig.json           # TypeScript configuration
```

## Tutorial Levels

| Level | Title | Topics Covered |
|-------|-------|----------------|
| 1 | Hello World | Program structure, `WriteLn` |
| 2 | Variables | Data types, variable declaration |
| 3 | Simple Math | Arithmetic operators, expressions |
| 4 | Strings | String variables and output |
| 5 | Input/Output | `ReadLn`, user interaction |
| 6 | Conditions | `If-Then-Else`, boolean logic |
| 7 | For Loop | Counted iteration |
| 8 | While Loop | Conditional iteration |
| 9 | Procedures | Procedures, parameters |
| 10 | Functions | Functions, return values |
| 11 | File I/O | Text files and file operations |
| 12 | Sets | Set values and membership |
| 13 | Pointers | Dynamic allocation and dereferencing |
| 14 | Advanced Records | Nested record structures |
| 15 | Unit System | Modular programming with procedures |

## PWA Features

- **Offline Support**: Full application works offline after first load
- **Installable**: Add to home screen on mobile and desktop
- **Auto-update**: Service worker updates automatically
- **Precaching**: Critical assets cached for instant loading

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting a pull request.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Write tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting

## License

- Code: [PolyForm Noncommercial License 1.0.0](LICENSE) (SPDX `PolyForm-Noncommercial-1.0.0`). Use, changes and sharing for noncommercial purposes are allowed, including use by schools and other educational institutions.
- Content (level texts, lessons, hints and exercises): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
- Commercial use of code and content is reserved to Peter Aufner (contact: https://prof.aufner.org).
- Contributions are accepted only with a written agreement that lets Peter Aufner license them commercially.
- Code licence PolyForm Noncommercial 1.0.0 since 2026-11-07 (Peter): only Peter may use it commercially; versions published before that date stay available under AGPL-3.0 to those who received them.
- Third-party parts keep their own licences and are not covered by the PolyForm licence: the Pascal.js submodule `external/pascal.js` (MPL-2.0), the forked compiler in `engine/` (MPL-2.0, `engine/LICENSE.MPL-2.0`; `engine/llvm.js/long.js` Apache-2.0, `engine/ieee754.js` BSD-style, both with their headers), Monaco Editor, React and i18next (MIT), and the fonts IBM Plex Mono, Press Start 2P and VT323 (SIL OFL 1.1, texts in `public/fonts/`).

## Acknowledgments

- [Pascal.js](https://github.com/kanaka/pascal.js) - In-browser Pascal compiler
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) - Code editor
- [Lucide](https://lucide.dev/) - Icon set
