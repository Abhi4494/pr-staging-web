import { useEffect, useRef, useState } from "react";

export const useLatestApiFetch = <T>(
  apiFn: (signal: AbortSignal) => Promise<T>,
  deps: T[]
) => {
  const abortRef = useRef<AbortController | null>(null);
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    let isMounted = true; // Track whether the component is mounted
    if (abortRef.current) {
      abortRef.current.abort(); // Cancel the previous request
    }

    const controller = new AbortController();
    abortRef.current = controller;

    apiFn(controller.signal)
      .then((result) => {
        if (isMounted) {
          setData(result); // Only update state if the component is still mounted
        }
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error(err); // Handle errors except abortion
        }
      });

    return () => {
      isMounted = false; // Set flag to false when component unmounts
      controller.abort(); // Cleanup and cancel request
    };
  }, deps);

  return data;
};
