import React from 'react';

function StopwatchControls({ isRunning, onStartStop, onReset, onLap }) {
  return (
    <div className="flex flex-wrap justify-center gap-4 mt-4 w-full">
      <button
        onClick={onStartStop}
        className={`px-6 py-3 rounded-full text-lg font-semibold transition duration-200
          ${isRunning ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'}
          text-white shadow-md focus:outline-none focus:ring-2 focus:ring-opacity-75
          ${isRunning ? 'focus:ring-red-500' : 'focus:ring-green-500'}`}
      >
        {isRunning ? 'Stop' : 'Start'}
      </button>
      <button
        onClick={onReset}
        className="px-6 py-3 rounded-full text-lg font-semibold bg-gray-600 hover:bg-gray-700 text-white shadow-md transition duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-75"
      >
        Reset
      </button>
      <button
        onClick={onLap}
        disabled={!isRunning} 
        className={`px-6 py-3 rounded-full text-lg font-semibold shadow-md transition duration-200 
          ${isRunning ? 'bg-blue-600 hover:bg-blue-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75'
                     : 'bg-blue-800 text-blue-300 cursor-not-allowed opacity-50'}`}
      >
        Lap
      </button>
    </div>
  );
}

export default React.memo(StopwatchControls);
