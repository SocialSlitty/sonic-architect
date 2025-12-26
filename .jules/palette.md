## 2024-05-24 - Accessible Focus States
**Learning:** Default browser focus rings are often invisible on dark-themed UIs (like zinc-950), making keyboard navigation nearly impossible for users relying on it. Custom `focus-visible` styles matching the brand color (blue-500) drastically improve usability.
**Action:** Always implement explicit `focus-visible:ring-2` styles for interactive elements in dark mode interfaces.

## 2025-05-22 - Invisible Status Updates
**Learning:** Visual-only status changes (like spinners or text appearing) are invisible to screen readers unless marked with `role="status"` or `aria-live`. Adding these attributes is a "zero-cost" high-impact fix.
**Action:** Always wrap dynamic loading states in `role="status"` and error messages in `role="alert"`.

## 2025-05-22 - Drag and Drop Expectations
**Learning:** Users instinctively try to drag files into "upload" areas in creative tools. Clicking "Import" is often a secondary behavior. Supporting both (click + drop) with shared validation logic reduces friction significantly.
**Action:** When implementing file uploaders, always wrap the empty state in a drop zone handler, reusing the validation logic from the input handler.
