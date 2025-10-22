"use client";

// components/Counter.tsx
import { useCounter } from "@/hooks/useCounter";
import React from "react";

interface CounterProps {
  start?: number;
  target: number;
  duration?: number; // optional with default
  content?: string;
  className?: string;
}

const Counter: React.FC<CounterProps> = ({
  start = 0,
  target,
  duration = 2000,
  content = "",
  className = "",
}) => {
  const count = useCounter(start, target, duration);

  return (
    <p className={className}>
      {count}
      {content}
    </p>
  );
};

export default Counter;
