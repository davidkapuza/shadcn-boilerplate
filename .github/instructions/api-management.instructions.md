
# API and Query Management

This document describes the patterns and conventions used for API calls and data fetching in the application.

## Architecture Overview

The application uses a **three-layer architecture** for API management:

1. **API Layer** (`shared/api/`) - HTTP client and service definitions
2. **Entity Layer** (`entities/`) - Query hooks and data access logic
3. **Presentation Layer** (`pages/`, `widgets/`, `features/`) - Component consumption

## HTTP Client Setup

### Base Configuration

The application uses **Axios** as the HTTP client, configured in [`shared/api/api.instance.ts`](../../src/shared/api/api.instance.ts):

```typescript
import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "X-Timezone": Intl.DateTimeFormat().resolvedOptions().timeZone,
  },
});
```

**Key features:**
- Base URL from environment variable (`VITE_API_URL`)
- Automatic timezone header for all requests
- Centralized configuration for interceptors and middleware

### Environment Configuration

API URL is configured via environment variables:
- Development: Set in `.env` file (e.g., `VITE_API_URL="http://localhost:8000"`)
- Production: Set via deployment environment

## Service Layer Pattern

Services are organized by domain/entity in `shared/api/{entity}/`:

### File Structure

Each entity has three files:
- `{entity}.service.ts` - API methods and endpoint definitions
- `{entity}.schemas.ts` - Zod schemas for validation
- `index.ts` - Barrel exports

### Service Class Pattern

```typescript
// shared/api/user/user.service.ts
import { responseContract } from "@/shared/lib/zod";
import { api } from "../api.instance";
import { UserSchema } from "./user.schemas";

export class UserService {
  // Centralized endpoint definitions
  static endpoints = {
    getUser: "/api/user",
  };

  // Static methods for API calls
  static async getUser() {
    return api
      .get(UserService.endpoints.getUser)
      .then(responseContract(UserSchema))
      .then((response) => response.data);
  }
}
```

**Conventions:**
- Use **static class methods** for service functions
- Define `endpoints` object for route constants
- Apply **Zod validation** via `responseContract()`
- Return typed data (not full Axios response)

## Response Validation

### Zod Schema Contract

The application uses Zod for runtime type validation:

```typescript
// shared/lib/zod/zod.lib.ts
export function responseContract<Data>(schema: ZodType<Data>) {
  return function parseResponse(
    response: AxiosResponse<unknown>,
  ): AxiosResponse<Data> {
    const data = schema.parse(response.data);
    return { ...response, data };
  };
}
```

**Usage pattern:**
```typescript
// Define schema
export const UserSchema = z.object({
  id: z.number(),
  firstName: z.string(),
  lastName: z.string(),
});

// Apply in service
static async getUser() {
  return api
    .get(UserService.endpoints.getUser)
    .then(responseContract(UserSchema)) // Validates and types response
    .then((response) => response.data);
}
```

## Query Layer (SWR)

### Library

The application uses **SWR** for data fetching and caching: [SWR Documentation](https://swr.vercel.app/docs/getting-started)

### Query Hook Pattern

Query hooks are defined in the entity layer (`entities/{entity}/{entity}.queries.ts`):

```typescript
// entities/user/user.queries.ts
import useSWR from "swr";
import { UserService } from "@/shared/api";
import type { SWRConfiguration, SWRResponse } from "swr";

// Centralized key definitions
export const keys = {
  getUser: UserService.endpoints.getUser,
};

// Query hook
export function useUser<C extends SWRConfiguration>(config: C) {
  return useSWR(
    keys.getUser,
    () => UserService.getUser(),
    config as SWRConfiguration,
  ) as SWRResponse<Awaited<ReturnType<typeof UserService.getUser>>, unknown, C>;
}
```

**Conventions:**
- Export `keys` object with SWR cache keys (use endpoint URLs)
- Generic `config` parameter for SWR options
- Return properly typed `SWRResponse`
- Use service endpoint as the cache key for consistency


## Usage in Components

### Basic Query Usage

```typescript
import { userQueries } from "@/entities/user";

function UserProfile() {
  const { data, error, isLoading } = userQueries.useUser({});
  
  if (isLoading) return <Skeleton />;
  if (error) return <Error />;
  
  return <div>{data.firstName}</div>;
}
```

### With Suspense

```typescript
import { userQueries } from "@/entities/user";

function UserProfile() {
  const { data } = userQueries.useUser({ suspense: true });
  
  return <div>{data.firstName}</div>;
}
```

Wrap with `React.Suspense` and error boundary for automatic loading/error states.


## Naming Conventions

### Files
- Service: `{entity}.service.ts`
- Schemas: `{entity}.schemas.ts`
- Queries: `{entity}.queries.ts`

### Exports
- Service class: `{Entity}Service` (PascalCase)
- Schema: `{Entity}Schema` (PascalCase)
- Query hook: `use{Entity}` (camelCase with 'use' prefix)
- Query keys: `keys` object

### Functions
- Service methods: descriptive verb + noun (e.g., `getUser`, `updateProfile`)
- Query hooks: `use` prefix + entity name (e.g., `useUser`, `useOrders`)

## Best Practices

1. **Use Suspense** - Prefer SWR's Suspense mode for cleaner loading states and better UX
2. **Centralize endpoints** - Define all URLs in service `endpoints` object
3. **Validate responses** - Always use `responseContract()` with Zod schemas
4. **Type safety** - Leverage TypeScript inference from schemas
5. **Cache keys** - Use endpoint URLs as SWR keys for consistency
6. **Error context** - Include SWR key in errors for smart retry
7. **Barrel exports** - Use `index.ts` for clean imports
8. **Static methods** - Keep services stateless with static methods
9. **Layer separation** - Services in `shared/api`, queries in `entities`

## Adding New Endpoints

### Step 1: Define Schema

```typescript
// shared/api/product/product.schemas.ts
import z from "zod";

export const ProductSchema = z.object({
  id: z.number(),
  name: z.string(),
  price: z.number(),
});
```

### Step 2: Create Service

```typescript
// shared/api/product/product.service.ts
import { responseContract } from "@/shared/lib/zod";
import { api } from "../api.instance";
import { ProductSchema } from "./product.schemas";

export class ProductService {
  static endpoints = {
    getProducts: "/api/products",
    getProduct: (id: number) => `/api/products/${id}`,
  };

  static async getProducts() {
    return api
      .get(ProductService.endpoints.getProducts)
      .then(responseContract(z.array(ProductSchema)))
      .then((response) => response.data);
  }

  static async getProduct(id: number) {
    return api
      .get(ProductService.endpoints.getProduct(id))
      .then(responseContract(ProductSchema))
      .then((response) => response.data);
  }
}
```

### Step 3: Create Barrel Export

```typescript
// shared/api/product/index.ts
export * as productSchemas from "./product.schemas";
export { ProductService } from "./product.service";
```

### Step 4: Create Query Hooks

```typescript
// entities/product/product.queries.ts
import useSWR from "swr";
import { ProductService } from "@/shared/api";
import type { SWRConfiguration, SWRResponse } from "swr";

export const keys = {
  products: ProductService.endpoints.getProducts,
  product: ProductService.endpoints.getProduct, // Note: This is a function, handle accordingly in hooks
};

export function useProducts<C extends SWRConfiguration>(config: C) {
  return useSWR(
    keys.products,
    () => ProductService.getProducts(),
    config as SWRConfiguration,
  ) as SWRResponse<Awaited<ReturnType<typeof ProductService.getProducts>>, unknown, C>;
}

export function useProduct<C extends SWRConfiguration>(id: number, config: C) {
  return useSWR(
    keys.product(id),
    () => ProductService.getProduct(id),
    config as SWRConfiguration,
  ) as SWRResponse<Awaited<ReturnType<typeof ProductService.getProduct>>, unknown, C>;
}
```

### Step 5: Export from Entity

```typescript
// entities/product/index.ts
export * as productQueries from "./product.queries";
```

### Step 6: Use in Components

```typescript
import { productQueries } from "@/entities/product";

function ProductList() {
  const { data: products } = productQueries.useProducts({ suspense: true });
  
  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
```
