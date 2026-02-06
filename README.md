# ⏱️ React Stopwatch — useState, useEffect & useRef

## Overview

This project is a **Stopwatch application built with React** to demonstrate how  
`useState`, `useEffect`, and `useRef` work **together** in a real-world scenario.

It focuses on:
- Managing UI state
- Handling intervals safely
- Avoiding unnecessary re-renders
- Persisting values across renders

---

## Core Hooks Used

- `useState` → UI state (running / elapsed time)
- `useEffect` → side effects (interval lifecycle)
- `useRef` → mutable values that **do NOT trigger re-renders**

---

## Why This Example Is Important

Timers and intervals are **one of the best use cases** for `useRef`.

This project shows:
- Why intervals should NOT be stored in state
- How refs survive re-renders
- How React cleans up side effects properly

---

## Hook Responsibilities

### 🔹 useState

```js
const [isRunning, setIsRunning] = useState(false);
const [elapsed, setElapsed] = useState(0);
