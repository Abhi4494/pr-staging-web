import React from "react";

type RowProps = {
  className?: string;
  children?: React.ReactNode;
};

export default function Row({ className, children }: RowProps) {
  return <div className={`flex flex-wrap ${className ?? ""}`}>{children}</div>;
}