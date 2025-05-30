"use client";

// components/Counter.tsx
import { useCounter } from "@/hooks/useCounter";
import React from "react";

interface CounterProps {
  target: number;
  duration?: number; // optional with default
  content?: string;
  className?: string;
}

const Counter: React.FC<CounterProps> = ({
  target,
  duration = 2000,
  content = "",
  className = "",
}) => {
  const count = useCounter(target, duration);

  return (
    <p className={className}>
      {count}
      {content}
    </p>
  );
};

export default Counter;
