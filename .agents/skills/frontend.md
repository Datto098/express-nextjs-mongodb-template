# Frontend Development Skill (Next.js + TypeScript + Ant Design)

This skill describes the patterns and standards for building the frontend in this project.

## Directory Structure
- `src/app/`: Next.js App Router root (Pages, Layouts).
- `src/components/`: Reusable React components.
- `src/lib/`: API client, utility functions, constants.
- `src/theme/`: Ant Design theme configuration and provider.

## Key Patterns

### 1. Ant Design Configuration
- Use `AntdProvider` wrapped around the root layout to handle SSR-friendly styling with `@ant-design/nextjs-registry`.
- Use the `theme.useToken()` hook to access design tokens like colors and spacing in custom styled components.

### 2. Full-Stack Connectivity
- Use the centralized `api` client in `src/lib/api.ts` for all backend requests.
- Endpoint URL: Defined via `NEXT_PUBLIC_API_URL`, defaults to `http://localhost:3000/api`.

### 3. Component Architecture
- Prefer Functional Components with TypeScript interfaces/types for props.
- Use `antd` components (Button, Input, Table) for consistent UI styling.

### 4. Layout & Navigation
- The main UI is built using the Ant Design `Layout` component (Header, Sider, Content).
- Sidebar navigation is managed via the `Menu` component with the `inline` mode.

## Best Practices
- Client-side features (hooks, state) MUST have the `'use client';` directive.
- Server components should be used for data fetching where possible for better performance.
- Use `message` or `notification` from `antd` for user feedback instead of raw `alert`.
- Centralize auth token management in the `lib/api.ts` interceptors.
