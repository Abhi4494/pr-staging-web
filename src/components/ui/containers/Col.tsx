import React from "react";

type ColProps = {
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  className?: string;
  children?: React.ReactNode;
  padding?: boolean; // Optional: adds p-4 if true
};

const getWidthClass = (prefix: string, span: number) => {
  const fraction = span / 12;
  return `${prefix}:w-[${fraction * 100}%]`;
};

export function Col({
  xs = 12,
  sm,
  md,
  lg,
  xl,
  className,
  children,
}: ColProps) {
  const classes = [
    `w-[${(xs / 12) * 100}%]`,
    sm && getWidthClass("sm", sm),
    md && getWidthClass("md", md),
    lg && getWidthClass("lg", lg),
    xl && getWidthClass("xl", xl),
    className,
  ].join(" ");

  return <div className={classes}>{children}</div>;
}