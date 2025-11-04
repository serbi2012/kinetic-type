import React, { useState, useEffect } from 'react';
import { usePracticeStore } from '@stores/practice_store';
import { formatTime } from '@utils/statistics';

interface TimerDisplayProps {
  className?: string;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ className = '' }) => {
  const { session } = usePracticeStore();
  const [elapsed_seconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (!session || session.status !== 'practicing' || !session.start_time) {
      return;
    }

    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - session.start_time!) / 1000);
      setElapsedSeconds(elapsed);
    }, 100);

    return () => clearInterval(interval);
  }, [session?.status, session?.start_time]);

  if (!session || session.status === 'idle') {
    return null;
  }

  const display_time =
    session.status === 'completed'
      ? session.statistics.elapsed_time
      : elapsed_seconds;

  return (
    <div className={`text-center ${className}`}>
      <div className="text-4xl font-bold font-mono text-gray-800 bg-white rounded-lg shadow-md px-6 py-3 inline-block">
        {formatTime(display_time)}
      </div>
      <div className="text-sm text-gray-500 mt-2">경과 시간</div>
    </div>
  );
};

