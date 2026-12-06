import { useCallback, useEffect, useState } from 'react';

export function usePlayback(totalSteps: number, initialSpeedMs = 450) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(initialSpeedMs);

  const maxIndex = Math.max(0, totalSteps - 1);

  useEffect(() => {
    if (stepIndex > maxIndex) {
      setStepIndex(maxIndex);
    }
  }, [maxIndex, stepIndex]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIndex >= maxIndex) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, maxIndex));
    }, speedMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIndex, maxIndex, speedMs]);

  const play = useCallback(() => {
    if (stepIndex >= maxIndex) {
      setStepIndex(0);
    }
    setIsPlaying(true);
  }, [stepIndex, maxIndex]);

  const pause = useCallback(() => setIsPlaying(false), []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const stepForward = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(prev + 1, maxIndex));
  }, [maxIndex]);

  const stepBackward = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setStepIndex(0);
  }, []);

  const jumpTo = useCallback(
    (index: number) => {
      setIsPlaying(false);
      setStepIndex(Math.max(0, Math.min(index, maxIndex)));
    },
    [maxIndex]
  );

  return {
    stepIndex,
    isPlaying,
    speedMs,
    setSpeedMs,
    play,
    pause,
    togglePlay,
    stepForward,
    stepBackward,
    reset,
    jumpTo,
    isAtStart: stepIndex === 0,
    isAtEnd: stepIndex >= maxIndex,
  };
}
