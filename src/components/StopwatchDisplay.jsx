import React from 'react';

function StopwatchDisplay({ time }) {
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
    <div className="text-7xl font-mono tracking-wide text-gray-100 bg-gray-700 p-4 rounded-lg select-none">
      {formatTime(time)}
    </div>
  );
}

export default React.memo(StopwatchDisplay);
