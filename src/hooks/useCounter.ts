// hooks/useCounter.ts
import { useEffect, useRef, useState } from "react";

export const useCounter = (
  start: number = 0,
  target: number,
  duration: number,
  active: boolean,
): number => {
  const [count, setCount] = useState(start);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return;

    const step = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = timestamp - startTimeRef.current;
      const progressRatio = Math.min(progress / duration, 1);
      const currentCount = Math.floor(progressRatio * target);
      setCount(currentCount);

      if (progress < duration) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(step);
  }, [target, duration, active]);

  return count;
};
