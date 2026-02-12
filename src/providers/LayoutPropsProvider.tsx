"use client";

import React from "react";

// Generic flexible type for any layout props
export type LayoutProps = Record<string, unknown>;

// Create context with undefined as initial value
const LayoutPropsContext = React.createContext<LayoutProps | undefined>(
  undefined
);

type Props = {
  children: React.ReactNode;
  value: LayoutProps;
};

// Provider component (client component)
// Can accept any props shape - completely flexible
export function LayoutPropsProvider({ children, value }: Props) {
  return (
    <LayoutPropsContext.Provider value={value}>
      {children}
    </LayoutPropsContext.Provider>
  );
}

// Custom hook to use the layout props in any client component
export function useLayoutProps<T = LayoutProps>(): T {
  const context = React.useContext(LayoutPropsContext);

  if (context === undefined) {
    throw new Error(
      "useLayoutProps must be used within a LayoutPropsProvider"
    );
  }

  return context as T;
}

// Type-safe hook with specific prop access
export function useLayoutProp<T = unknown>(key: string): T | undefined {
  const context = React.useContext(LayoutPropsContext);

  if (context === undefined) {
    throw new Error(
      "useLayoutProp must be used within a LayoutPropsProvider"
    );
  }

  return context[key] as T;
}
