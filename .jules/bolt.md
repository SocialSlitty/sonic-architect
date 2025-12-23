## 2024-05-23 - Separation of Concerns in Visualizers
**Learning:** React components wrapping D3 visualizers often mistakenly rebuild the entire DOM tree in `useEffect` when only an animation state changes (like `isPlaying`). This causes unnecessary DOM thrashing.
**Action:** Split `useEffect` into two: one for static initialization (DOM creation) dependent on data, and a second for the animation loop dependent on playback state. Use `requestAnimationFrame` for the loop to enable efficient, pause-able updates without touching the DOM structure.
