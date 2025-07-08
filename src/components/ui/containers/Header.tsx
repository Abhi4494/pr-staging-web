// src/components/typography/Headings.tsx
import React from "react";

type HeadingProps = {
  children: React.ReactNode;
  className?: string;
  color?: string;
  defaultClass?: boolean; // Optional color prop for custom text color
};

export const H1 = ({
  children,
  className = "",
  color = "text-purple-1",
  defaultClass = true,
}: HeadingProps) => (
  <h1 className={`${defaultClass && "stn-h1"} ${color} ${className && ""}`}>
    {children}
  </h1>
);

export const H2 = ({
  children,
  className = "",
  color = "text-purple-1",
  defaultClass = true,
}: HeadingProps) => (
  <h2 className={`${defaultClass && "stn-h2"} ${color} ${className && ""}`}>
    {children}
  </h2>
);

export const H3 = ({
  children,
  className = "",
  color = "text-purple-1",
  defaultClass = true,
}: HeadingProps) => (
  <h3
    className={`${defaultClass && "text-lg md:text-2xl"} ${color} ${
      className && ""
    }`}
  >
    {children}
  </h3>
);

export const H4 = ({
  children,
  className = "",
  color = "text-purple-1",
  defaultClass = true,
}: HeadingProps) => (
  <h4
    className={`${defaultClass && "text-lg md:text-2xl"} ${color} ${
      className && ""
    }`}
  >
    {children}
  </h4>
);

export const H5 = ({
  children,
  className = "",
  color = "text-purple-1",
  defaultClass = true,
}: HeadingProps) => (
  <h5 className={`${defaultClass && "text-lg"} ${color} ${className && ""}`}>
    {children}
  </h5>
);

export const H6 = ({
  children,
  className = "",
  color = "text-purple-1",
  defaultClass = true,
}: HeadingProps) => (
  <h6 className={`${defaultClass && "text-lg"} ${color} ${className && ""}`}>
    {children}
  </h6>
);
