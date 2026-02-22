# Shadcn Boilerplate

A production-ready frontend boilerplate built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS 4**, and **shadcn/ui**. Follows the [Feature-Sliced Design](https://feature-sliced.design/) architecture for scalable, maintainable applications.

## Tech Stack

| Category          | Technology                                                                     |
| ----------------- | ------------------------------------------------------------------------------ |
| **Framework**     | [React 19](https://react.dev/)                                                 |
| **Language**      | [TypeScript 5.9](https://www.typescriptlang.org/)                              |
| **Build Tool**    | [Vite 8](https://vite.dev/)                                                    |
| **Styling**       | [Tailwind CSS 4](https://tailwindcss.com/) + [tw-animate-css](https://github.com/Wombosvideo/tw-animate-css) |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com/) (base-nova style)                         |
| **Routing**       | [React Router 7](https://reactrouter.com/)                                    |
| **Data Fetching** | [SWR](https://swr.vercel.app/)                                                |
| **Icons**         | [Lucide React](https://lucide.dev/)                                            |
| **Error Handling**| [react-error-boundary](https://github.com/bvaughn/react-error-boundary)       |
| **Linting**       | [ESLint 9](https://eslint.org/)                                               |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [npm](https://www.npmjs.com/)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd shadcn-boilerplate

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start development server with HMR  |
| `npm run build`   | Type-check and build for production|
| `npm run preview` | Preview the production build       |
| `npm run lint`    | Run ESLint                         |

## Project Structure

The project follows [Feature-Sliced Design (FSD)](https://feature-sliced.design/docs/get-started/overview) — a battle-tested architectural methodology for frontend applications.

```
src/
├── app/                  # Application layer — providers, layouts, global styles
│   ├── index.tsx         # Entry point
│   ├── index.css         # Global styles (Tailwind)
│   ├── layouts/          # Route layouts
│   └── provider/         # App-wide providers (router, tooltip, etc.)
│
├── pages/                # Pages layer — route-level components
│   └── {page}/
│       ├── {page}.route.tsx      # Route definition with lazy loading
│       ├── {page}.ui.tsx         # Page component
│       └── {page}.skeleton.tsx   # Loading skeleton
│
├── widgets/              # Widgets layer — composite UI blocks
├── features/             # Features layer — user interactions & business logic
├── entities/             # Entities layer — business domain models & queries
│
└── shared/               # Shared layer — non-business infrastructure code
    ├── assets/           # Static assets
    ├── components/       # Shared components
    │   └── ui/           # shadcn/ui components
    ├── hooks/            # Reusable hooks
    └── lib/              # Library wrappers & utilities
        ├── react/        # React helpers (compose, withSuspense)
        ├── react-router/ # Router configuration & path keys
        └── shadcn/       # shadcn/ui utilities (cn)
```

### Layer Dependency Rule

Imports follow a strict **bottom-up hierarchy** — each layer can only import from layers below it:

```
shared → entities → features → widgets → pages → app
```

### Path Aliases

The project uses `@/` path aliases mapped to FSD layers:

```typescript
"@/shared/*"   // → src/shared/*
"@/entities/*"  // → src/entities/*
"@/features/*"  // → src/features/*
"@/widgets/*"   // → src/widgets/*
"@/pages/*"     // → src/pages/*
"@/app/*"       // → src/app/*
```

## Key Patterns

### Page Route Definition

Pages are lazy-loaded with Suspense and error boundaries applied via HOC composition:

```tsx
// pages/root/root-page.route.tsx
const RootPage = React.lazy(() =>
  import("./root-page.ui").then((module) => ({ default: module.RootPage })),
);

const enhance = compose(
  (component) => withSuspense(component, { FallbackComponent: RootPageSkeleton }),
  (component) => withErrorBoundary(component, { FallbackComponent: ErrorHandler }),
);

export const rootPageRoute: RouteObject = {
  path: pathKeys.root,
  Component: enhance(RootPage),
};
```

### Adding shadcn/ui Components

shadcn/ui is pre-configured to install components into `src/shared/components/ui/`:

```bash
npx shadcn@latest add <component-name>
```

### File Naming Conventions

| Suffix              | Purpose                        |
| ------------------- | ------------------------------ |
| `*.ui.tsx`          | Presentational components       |
| `*.route.tsx`       | Route configuration             |
| `*.skeleton.tsx`    | Loading skeleton components     |
| `*.lib.ts`          | Utility functions & helpers     |
| `*.hoc.tsx`         | Higher-Order Components         |
| `*.config.ts`       | Configuration objects           |
| `*.service.ts`      | API service classes             |
| `*.schemas.ts`      | Zod validation schemas          |
| `*.queries.ts`      | SWR query hooks                 |
| `index.ts`          | Barrel exports                  |

## License

MIT
