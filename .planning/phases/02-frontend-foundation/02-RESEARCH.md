# Phase 2: Frontend Foundation - Research

**Date:** 2026-05-03
**Status:** Complete

## Objective
Investigate the technical foundation for a React 19 frontend integrated with a Spring Boot 4 backend.

---

## 1. React 19 + Vite 6 Setup

- **Framework**: Vite 6 is the recommended build tool for React 19.
- **Scaffolding**: `npx -y create-vite@latest frontend --template react-ts`
- **React 19 Features**:
  - **Ref as Prop**: No more `forwardRef` for most cases.
  - **`use` Hook**: Simplifies handling promises and context.
  - **Improved Hydration**: Error reporting is much cleaner.

## 2. Vite Proxy Configuration

To avoid CORS issues and simplify development, configure `vite.config.ts`:
```typescript
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
```

## 3. Styling Strategy: Vanilla CSS & CSS Modules

- **Foundation**: Use a global `src/styles/base.css` for CSS variables (Custom Properties).
- **CSS Modules**: Use `[name].module.css` for component-specific styles.
- **Dark Mode Implementation**:
  - Use `[data-theme='dark']` on `<html>` or `<body>`.
  - Palette Recommendation:
    - Background: Slate-950 (`#020617`)
    - Surface: Slate-900 (`#0f172a`)
    - Primary: Indigo-500 (`#6366f1`)
    - Text: Slate-100 (`#f1f5f9`)

## 4. Feature-Based Folder Structure

The project will follow a feature-based structure for scalability:
```
src/
  features/
    tasks/
      components/
      hooks/
      services/
      styles/
  shared/
    components/
    hooks/
    styles/
```

## 5. Validation Architecture

- **Test Runner**: **Vitest** (Native Vite support, fast).
- **Component Testing**: **React Testing Library** (RTL).
- **Environment**: `jsdom`.
- **API Mocking**: **MSW (Mock Service Worker)** to intercept `/api` calls during testing.

## 6. Critical Pitfalls

- **React 19 Compatibility**: Ensure all libraries (like TanStack Query in Phase 3) are React 19 ready.
- **Vite Proxy Port**: Ensure Spring Boot is actually running on 8080 before starting the dev server.
- **H2 Console**: Avoid proxying `/h2-console` if not needed, or ensure the proxy doesn't break its frame-based UI.

---

*Phase: 2-Frontend Foundation*
*Research complete: 2026-05-03*
