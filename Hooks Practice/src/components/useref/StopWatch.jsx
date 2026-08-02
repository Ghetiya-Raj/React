import React, { useEffect, useRef, useState } from "react";

const StopWatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const interval = useRef(null);

  useEffect(() => {
    if (isRunning) {
      interval.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      clearInterval(interval.current);
    };
  }, [isRunning]);

  function handleStart() {  
    setIsRunning(true);
  }

  function handlePause() {
    setIsRunning(false);
  }

  function handleStop() {
    setIsRunning(false);
    clearInterval(interval.current);
    setTime(0);
  }

  return (
    <div>
      <h1>{time}</h1>

      <button onClick={handleStart}>Start</button>

      <button onClick={handlePause}>Pause</button>

      <button onClick={handleStop}>Stop</button>
    </div>
  );
};

export default StopWatch;
