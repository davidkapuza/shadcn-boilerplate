# Feature-Sliced Design (FSD) Architecture

> **This project is built entirely on [Feature-Sliced Design](https://feature-sliced.design/docs/get-started/overview).**
> Every file in `src/` MUST belong to one of the FSD layers listed below.
> When generating, refactoring, or moving code, always respect the layer hierarchy and slice isolation rules.

## Current Project Layer Map

```
src/
├── app/        ← App layer: providers, layouts, global styles, entry point
├── pages/      ← Pages layer: route-level components
├── widgets/    ← Widgets layer: composite UI blocks (create when needed)
├── features/   ← Features layer: user actions & workflows (create when needed)
├── entities/   ← Entities layer: business domain models (create when needed)
└── shared/     ← Shared layer: UI kit, libs, utils, config (no business logic)
```

Layers that don't exist yet (`entities/`, `features/`, `widgets/`) should be created inside `src/` as soon as the first slice for that layer is needed.

# Layer Organization Principles

## Business Entity Layers

### `entities/` - Business Entities
- **Organization:** Separated by **business entity** (domain object)
- **Examples:** `user/`, `post/`, `request/`, `order/`, `product/`
- **Contents:** Data models, query hooks, entity-specific logic
- **Purpose:** Represent core business domain objects

### `features/` - User Features
- **Organization:** Separated by **business entity** and user action
- **Examples:** `user/auth/`, `post/create-post/`, `request/submit-request/`
- **Contents:** User interactions, business logic, entity mutations
- **Purpose:** Implement specific user capabilities and workflows

## UI Composition Layers

### `pages/` - Application Pages
- **Organization:** Separated by **page/route**
- **Examples:** `root/`, `dashboard/`, `profile/`, `settings/`
- **Contents:** Page components, route definitions, page-level layouts
- **Purpose:** Top-level routing and page composition

### `widgets/` - Complex UI Blocks
- **Organization:** Separated by **large composite components**
- **Examples:** `header/`, `sidebar/`, `user-profile-card/`, `request-summary-panel/`
- **Contents:** Self-contained UI blocks that group multiple features
- **Purpose:** Reusable complex components combining features and entities

## Infrastructure Layer

### `shared/` - Non-Business Code
- **Organization:** Separated by **technical purpose** (not business domain)
- **Examples:** `api/`, `lib/`, `ui/`, `config/`, `types/`, `utils/`
- **Contents:** 
  - `lib/` - Third-party library wrappers and configurations
  - `ui/` - Generic UI components (buttons, inputs, modals)
  - `api/` - HTTP client, API services
  - `config/` - App configuration
  - `types/` - Shared TypeScript types
  - `utils/` - Generic helper functions
- **Purpose:** Framework-level code with no business logic

## Organizational Rules

- **Entities & Features:** Use business domain terminology (user, post, order)
- **Pages:** Mirror application routes and URL structure
- **Widgets:** Name by UI purpose and composition role
- **Shared:** Use technical/framework terminology (api, lib, ui, config)

# Import/Export Conventions
- Use barrel exports (`index.ts`) in each module for clean imports
- Import from layer aliases: `@/pages/root`, `@/shared/lib`
- Follow strict bottom-up hierarchy: `shared` → `entities` → `features` → `widgets` → `pages` → `app`

# ⚠️ Critical FSD Constraints

1. **Layer dependency rule:** A layer may only import from layers **below** it. Never import upward (e.g., `shared` must NOT import from `entities`, `features` must NOT import from `pages`).
2. **Slice isolation:** Slices within the same layer must NOT import from each other (e.g., `entities/user` must NOT import from `entities/post`). Cross-entity composition belongs in `features` or `widgets`.
3. **No business logic in `shared/`:** The shared layer contains only technical, framework-level code — UI primitives, library wrappers, utilities, and configuration.
4. **Public API via `index.ts`:** Every slice must expose its public API through a barrel `index.ts`. Other layers import only from this public API, never from internal files.
5. **New layer creation:** If a layer folder doesn't exist yet in `src/`, create it when the first slice for that layer is needed — do not hesitate to introduce `entities/`, `features/`, or `widgets/` as the project grows.
