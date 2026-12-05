# ARIA Playground Comparison Notes (Hand-Rolled vs. shadcn/ui)

## What `shadcn/ui` (Radix Primitives) Handled That My Hand-Rolled Version Missed

1. **Background Scroll Locking, `inert` / `aria-hidden` Isolation & Portals (`Dialog`):**
   - **My version:** Rendered inline in the DOM and trapped `Tab` keystrokes, but background content was not marked `aria-hidden`/`inert` for screen readers, and page scrolling behind the modal was not locked.
   - **shadcn/ui:** Uses `DialogPortal` to render at `document.body`, locks body scroll (`react-remove-scroll`), and hides outside nodes from assistive technology.

2. **Focus Guard Sentinels & Dynamic DOM Focus Scope (`Dialog`):**
   - **My version:** Queried a static CSS selector (`querySelectorAll`) on each `Tab` press, which misses elements hidden via parent `display: none` or dynamically injected async content.
   - **shadcn/ui:** Wraps content in `@radix-ui/react-focus-scope` with invisible focus-guard sentinels to reliably trap and restore focus across dynamic updates.

3. **RTL Directionality, Vertical Orientation & Manual Activation (`Tabs`):**
   - **My version:** Hardcoded horizontal `ArrowLeft`/`ArrowRight` navigation with automatic activation.
   - **shadcn/ui:** Supports `dir="rtl"`, `orientation="vertical"` (`ArrowUp`/`ArrowDown`), and `activationMode="manual"` via `@radix-ui/react-tabs`.