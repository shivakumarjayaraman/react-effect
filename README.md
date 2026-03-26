# React `useEffect` Examples

A hands-on demo project exploring the `useEffect` hook in React. Three interactive components illustrate the most common side-effect patterns you'll encounter in real applications.

## What's Inside

| Component | Concept |
|-----------|---------|
| `Timer` | `setInterval` with cleanup, dependency arrays, functional state updates |
| `WindowSize` | Event listeners with cleanup, empty dependency array (run-once) |
| `DataLoader` | Async data fetching, loading/error states, cancelled-flag pattern |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Key `useEffect` Concepts

### 1. The Cleanup Function

Effects can return a function that React calls before re-running the effect or when the component unmounts. Without cleanup, timers and event listeners keep running after the component is gone — a memory leak.

```jsx
useEffect(() => {
  const id = setInterval(() => { /* ... */ }, 1000);
  return () => clearInterval(id); // cleanup
}, [running]);
```

### 2. Dependency Array

The second argument controls *when* the effect runs:

| Dependency Array | Effect Runs |
|-----------------|-------------|
| Omitted | After every render |
| `[]` | Once on mount, cleanup on unmount |
| `[a, b]` | When `a` or `b` changes |

### 3. Async Data Fetching

`useEffect` can't be `async` directly. Use a local async function inside it, and a "cancelled" flag to skip state updates if the component unmounts before the request finishes.

```jsx
useEffect(() => {
  let cancelled = false;
  async function load() {
    const data = await fetchSomething();
    if (!cancelled) setData(data);
  }
  load();
  return () => { cancelled = true; };
}, []);
```

---

## Exercises

These exercises are ordered from easiest to hardest. Each one builds on the existing components — you don't need to create new files unless you want to.

### Exercise 1 — Change the Timer Interval

**File:** `src/components/Timer.jsx`

The timer currently ticks every second (`1000` ms). Change it so it ticks every **500 ms** (twice per second). Then add a **Reset** button that sets the seconds back to `0` without stopping the timer.

**Hints:**
- Look for the `setInterval` call and adjust the delay.
- Add a new `<button>` that calls `setSeconds(0)`.

---

### Exercise 2 — Show a Friendly Window Size Label

**File:** `src/components/WindowSize.jsx`

The component already tracks window width. Add a label below the numbers that describes the current breakpoint:

| Width | Label |
|-------|-------|
| < 768 px | `Small` |
| 768 – 1199 px | `Medium` |
| ≥ 1200 px | `Large` |

**Hints:**
- You can compute the label directly in the JSX using a ternary or a small helper function.
- No new state needed — the label can be derived from `windowSize.width`.

---

### Exercise 3 — Add a Retry Button to DataLoader

**File:** `src/components/DataLoader.jsx`

Right now, when a fetch fails the user sees an error message but can't do anything about it. Add a **Retry** button that re-runs the fetch.

**Hints:**
- Introduce a new piece of state like `retryCount`.
- Add `retryCount` to the effect's dependency array so the effect re-runs when it changes.
- Render the button only when `error` is not `null`.

---
