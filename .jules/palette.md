# Palette's Journal - Critical Learnings

## 2024-05-22 - Accessibility in Audio Visualization
**Learning:** Screen readers cannot interpret canvas-based visualizations.
**Action:** Always provide a text-based summary or alternative view for complex data visualizations.

## 2024-05-23 - Lazy Loading Suspense
**Learning:** Users perceive "broken" UI when lazy-loaded components lack a skeleton that matches dimensions.
**Action:** Create explicit skeleton loaders (like `WaveformSkeleton`) that mirror the layout of heavy components.

## 2024-05-24 - Keyboard Shortcuts vs. Native Navigation
**Learning:** Global keyboard shortcuts (like Space for playback) can hijack native accessibility features if not scoped correctly. For example, Space is used to activate buttons.
**Action:** Always check `e.target` to ignore `INPUT`, `TEXTAREA`, `BUTTON`, and `A` tags when implementing global shortcuts.
