import { useState, useEffect, useRef } from 'react';

interface UseTimerOptions {
  interval?: number; // ms
  autoStart?: boolean;
}

/**
 * 타이머 커스텀 훅
 */
export function useTimer({ interval = 1000, autoStart = false }: UseTimerOptions = {}) {
  const [seconds, setSeconds] = useState(0);
  const [is_running, setIsRunning] = useState(autoStart);
  const interval_ref = useRef<number | null>(null);

  useEffect(() => {
    if (is_running) {
      interval_ref.current = window.setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, interval);
    } else {
      if (interval_ref.current) {
        clearInterval(interval_ref.current);
        interval_ref.current = null;
      }
    }

    return () => {
      if (interval_ref.current) {
        clearInterval(interval_ref.current);
      }
    };
  }, [is_running, interval]);

  const start = () => setIsRunning(true);
  const stop = () => setIsRunning(false);
  const reset = () => {
    setSeconds(0);
    setIsRunning(false);
  };
  const restart = () => {
    setSeconds(0);
    setIsRunning(true);
  };

  return {
    seconds,
    is_running,
    start,
    stop,
    reset,
    restart,
  };
}

