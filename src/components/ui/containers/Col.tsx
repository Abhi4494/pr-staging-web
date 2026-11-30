import React from "react";

type ColProps = {
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  className?: string;
  children?: React.ReactNode;
};

const getWidthClass = (prefix: string, span: number) => {
  // const fraction = span / 12;
  return `${prefix}:w-${span}/12`;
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
    `w-${xs}/12`,
    sm && getWidthClass("sm", sm),
    md && getWidthClass("md", md),
    lg && getWidthClass("lg", lg),
    xl && getWidthClass("xl", xl),
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={`w-full ${classes}`}>{children}</div>;
}
