# AGENTS.md

Guidelines for AI agents working in the Kanva codebase.

## Project Overview

Kanva is an Electron-based AWS infrastructure diagramming tool with React and TypeScript.

## Build Commands

```bash
# Development
npm run dev              # Start Vite dev server (port 3000)

# Building
npm run build            # Build both main and renderer
npm run build:main       # Build Electron main process only
npm run build:renderer   # Build renderer process only

# Running
npm run electron         # Run Electron app (requires build first)
npm run start            # Build and run Electron app
```

## Testing

**No test framework is currently configured.** The project needs testing setup.
When implementing tests:
- Consider Vitest or Jest for unit tests
- Consider Playwright for E2E tests (Electron)

## Code Style Guidelines

### TypeScript

- **Strict mode**: Always enabled - no implicit any, strict null checks, etc.
- **Target**: ES2020
- **Module**: ESNext with bundler resolution
- **Declarations**: Generate .d.ts and source maps

### Imports

Order imports as follows:
1. React imports
2. Third-party libraries
3. Absolute project imports (from base directory)
4. Relative imports (siblings first, then parent)

```typescript
import React, { useState } from 'react';
import { BrowserWindow } from 'electron';

import { Layout } from './components/Layout';
import { ServiceSection } from './ServiceSection';
```

Use ES modules (`"type": "module"` in package.json).

### Naming Conventions

- **Components**: PascalCase (e.g., `LeftPanel.tsx`, `ServiceSection.tsx`)
- **Hooks**: camelCase starting with "use" (e.g., `useCanvasState.ts`)
- **Interfaces/Types**: PascalCase (e.g., `ServiceDefinition`, `CanvasState`)
- **Functions/Variables**: camelCase
- **Constants**: UPPER_SNAKE_CASE for true constants

### Formatting

- **Quotes**: Single quotes for strings and JSX attributes
- **Indentation**: 2 spaces (no tabs)
- **Semicolons**: Required
- **Line length**: Keep under 100 characters when possible
- **Trailing commas**: Avoid in multi-line objects/arrays

### React Components

- Use functional components with `React.FC<Props>` typing
- Destructure props in function parameters
- One component per file
- Export components as named exports

```typescript
interface LeftPanelProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const LeftPanel: React.FC<LeftPanelProps> = ({ isOpen, onToggle }) => {
  // ...
};
```

### Styling (Tailwind CSS v4)

- Use Tailwind utility classes exclusively
- Group related classes logically
- Use standard color palette (gray, blue, etc.)
- Include transition classes for interactive elements

```tsx
<div className="h-full bg-gray-100 border-r border-gray-300 flex flex-col">
```

### Error Handling

- Use explicit type annotations for error handling
- Prefer early returns over nested conditionals
- Use optional chaining (`?.`) and nullish coalescing (`??`)

### Type Safety

- Always define interfaces for component props
- Use strict typing - avoid `any` except for config objects
- Leverage TypeScript's inference where appropriate
- Define shared types in `src/shared/types.ts`

## Project Structure

```
kanva/
├── src/
│   ├── main/           # Electron main process
│   │   ├── main.ts
│   │   └── preload.ts
│   ├── renderer/       # React frontend
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── data/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── index.tsx
│   └── shared/         # Shared types between processes
│       └── types.ts
├── assets/
├── dist/               # Build output
├── tsconfig.json       # Renderer config
├── tsconfig.main.json  # Main process config
└── vite.config.ts
```

## Process Architecture

- **Main process**: `src/main/` - Node.js environment, window management
- **Renderer process**: `src/renderer/` - React app, user interface
- **Preload**: `src/main/preload.ts` - Bridge between main and renderer
- **Shared types**: `src/shared/` - TypeScript definitions used by both

## Important Notes

- No ESLint or Prettier configured yet
- No testing framework set up
- Tailwind CSS v4 uses `@import "tailwindcss"` syntax
- Build outputs to `dist/main/` and `dist/renderer/`
- Development server runs on port 3000
