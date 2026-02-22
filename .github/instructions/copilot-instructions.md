# **AI Assistant Coding Guidelines**

**Purpose:** These guidelines aim to ensure code consistency, maintainability, quality, and collaboration across our Python (FastAPI). Adhering to these standards helps us build robust and scalable applications.

**Review & Updates:** These guidelines will be reviewed periodically (e.g., quarterly or as major dependencies change) and updated as needed. Feedback and suggestions for improvement are welcome.

# Tools

- **Package Management**: npm

# Project Structure

> **⚠️ CRITICAL: This project strictly follows [Feature-Sliced Design (FSD)](https://feature-sliced.design/) architecture.**
> All code organization, file placement, and import rules **MUST** conform to FSD methodology.
> Before creating or moving any file, consult `fsd.instructions.md` for layer rules, slice boundaries, and import hierarchy.

- **Architecture**: [Feature-Sliced Design (FSD)](https://feature-sliced.design/) — see `fsd.instructions.md` for full details.
- **Root source directory**: `src/`
- **Active FSD layers** (in dependency order, bottom → top):
  1. `src/shared/` — reusable infrastructure, UI kit, utilities (no business logic)
  2. `src/entities/` — business domain models and data access *(create when needed)*
  3. `src/features/` — user interactions and business workflows *(create when needed)*
  4. `src/widgets/` — composite UI blocks combining features/entities *(create when needed)*
  5. `src/pages/` — route-level page components
  6. `src/app/` — app-wide setup: providers, layouts, global styles, routing

# Naming Conventions

## File Naming

- **UI Components**: `{component-name}.ui.tsx` - For presentational components
- **Route Definitions**: `{component-name}.route.tsx` - For route configuration files
- **Skeleton Components**: `{component-name}.skeleton.tsx` - For loading states
- **Library/Utilities**: `{library-name}.lib.ts` - For utility functions and helpers
- **HOCs**: `{library-name}.hoc.tsx` - For Higher-Order Components
- **Configuration**: `{library-name}.config.ts` - For configuration objects
- **Theme**: `{library-name}.theme.ts` - For theming configurations
- **Providers**: `{provider-name}-provider.tsx` - For React context providers
- **Barrel Exports**: `index.ts` - For re-exporting module contents
- **CSS Modules**: `{component-name}.module.css` - For scoped component styles

## Folder Naming

- Use **kebab-case** for all folder and file names
- Examples: `root-layout/`, `error-handler/`, `react-router/`

## Component Naming

- Use **PascalCase** for component names
- Component names should match their file purpose (e.g., `root-layout.ui.tsx` → `RootLayout`)

## Function and Variable Naming

- Use **camelCase** for functions, variables, and exported objects
- Examples: `compose`, `router`, `theme`

# Data Fetching and State Management

- **Library**: Please check `swr.instructions.md` file.

# General Best Practices

- Lazy load large components like pages.
- Keep components small and focused.
- Avoid magic strings/numbers; use constants or enums.
- Use error boundaries for robust error handling.
- Document non-obvious logic and architectural decisions.
