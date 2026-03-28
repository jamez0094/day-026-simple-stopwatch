import React, { useState, useEffect, useRef, useCallback } from 'react';
import StopwatchDisplay from './components/StopwatchDisplay';
import StopwatchControls from './components/StopwatchControls';
import LapList from './components/LapList';

function App() {
  const [time, setTime] = useState(0); // Time in milliseconds
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);
  const lastLapTimeRef = useRef(0);

  // Effect to manage the stopwatch timer
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(prevTime => prevTime + 10);
      }, 10);
    } else {
      clearInterval(intervalRef.current);
    }

    // Cleanup function
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  // Handlers for controls
  const handleStartStop = useCallback(() => {
    setIsRunning(prevIsRunning => !prevIsRunning);
  }, []);

  const handleReset = useCallback(() => {
    clearInterval(intervalRef.current);
    setTime(0);
    setIsRunning(false);
    setLaps([]);
    lastLapTimeRef.current = 0;
  }, []);

  const handleLap = useCallback(() => {
    if (isRunning) {
      const currentLapDuration = time - lastLapTimeRef.current;
      setLaps(prevLaps => [...prevLaps, currentLapDuration]);
      lastLapTimeRef.current = time;
    }
  }, [isRunning, time]);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <div className="bg-gray-800 p-8 rounded-lg shadow-2xl flex flex-col items-center space-y-6 w-full max-w-md">
        <h1 className="text-4xl font-bold text-teal-400 mb-4">Stopwatch</h1>
        <StopwatchDisplay time={time} />
        <StopwatchControls
          isRunning={isRunning}
          onStartStop={handleStartStop}
          onReset={handleReset}
          onLap={handleLap}
        />
        {laps.length > 0 && <LapList laps={laps} totalTime={time} />}
      </div>
    </div>
  );
}

export default App;
