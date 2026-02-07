// StopWatch.jsx
// This component demonstrates a real-world use case of:
// useState + useEffect + useRef working together.
//
// Key idea:
// - useState → UI state (causes re-render)
// - useRef → mutable values (NO re-render)
// - useEffect → side effects (interval lifecycle)

import { useState, useEffect, useRef } from "react";
import "./index.css";

function StopWatch() {

  // -------------------------------
  // STATE (triggers re-render)
  // -------------------------------

  // Controls whether the stopwatch is running or paused
  const [isRunning, setIsRunning] = useState(false);

  // Stores elapsed time in milliseconds
  // Updating this value re-renders the UI
  const [elapsed, setElapsed] = useState(0);

  // -------------------------------
  // REFS (do NOT trigger re-render)
  // -------------------------------

  // Stores the interval ID so we can clear it later
  // useRef is perfect here because the interval ID
  // should persist without causing re-renders
  const intervalRef = useRef(null);

  // Stores the exact start time of the stopwatch
  // This allows pause/resume functionality
  const startTimeRef = useRef(0);

  // -------------------------------
  // EFFECT (side effects)
  // -------------------------------

  useEffect(() => {
    // If stopwatch is running, start an interval
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        // Calculate elapsed time based on real clock time
        setElapsed(Date.now() - startTimeRef.current);
      }, 10);
    }

    // Cleanup function:
    // - Runs when component unmounts
    // - Runs before effect re-executes
    // Prevents memory leaks and duplicate intervals
    return () => {
      clearInterval(intervalRef.current);
    };
  }, [isRunning]); // Effect runs ONLY when isRunning changes

  // -------------------------------
  // CONTROL FUNCTIONS
  // -------------------------------

  function start() {
    // Set the start time while preserving already elapsed time
    // This enables pause → resume behavior
    startTimeRef.current = Date.now() - elapsed;
    setIsRunning(true);
  }

  function stop() {
    // Stopping the stopwatch
    // useEffect cleanup will clear the interval
    setIsRunning(false);
  }

  function reset() {
    // Reset everything to initial state
    setElapsed(0);
    setIsRunning(false);
  }

  // -------------------------------
  // TIME FORMATTER
  // -------------------------------

  function formatTime() {
    // Convert milliseconds into readable time
    let hours = Math.floor(elapsed / (1000 * 60 * 60));
    let minutes = Math.floor((elapsed / (1000 * 60)) % 60);
    let seconds = Math.floor((elapsed / 1000) % 60);
    let milliseconds = Math.floor((elapsed % 1000) / 10);

    // Ensure two-digit formatting
    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    milliseconds = String(milliseconds).padStart(2, "0");

    // Returning formatted string
    return `${minutes}:${seconds}:${milliseconds}`;
  }

  // -------------------------------
  // UI
  // -------------------------------

  return (
    <div className="stop-watch">
      {/* Display formatted time */}
      <div className="display">{formatTime()}</div>

      {/* Control buttons */}
      <div className="controls">
        <button className="start-button" onClick={start}>
          Start
        </button>

        <button className="stop-button" onClick={stop}>
          Stop
        </button>

        <button className="reset-button" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default StopWatch;
