import React from 'react';

function LapList({ laps }) {
  // Format time from milliseconds to MM:SS:ms
  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);

    return (
      String(minutes).padStart(2, '0') + ':' +
      String(seconds).padStart(2, '0') + ':' +
      String(milliseconds).padStart(2, '0')
    );
  };

  return (
    <div className="w-full max-h-48 overflow-y-auto mt-6 p-4 bg-gray-700 rounded-lg shadow-inner">
      <h2 className="text-xl font-bold mb-3 text-teal-300">Laps</h2>
      <ul className="space-y-2">
        {laps.map((lap, index) => (
          <li key={index} className="flex justify-between items-center text-gray-200 text-lg border-b border-gray-600 pb-1">
            <span className="font-mono">Lap {index + 1}:</span>
            <span className="font-mono text-teal-200">{formatTime(lap)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default React.memo(LapList);
