import React, { CSSProperties } from "react";

type Props = {
  id?: string;
  className?: string; // Applies to the <section>
  style?: CSSProperties; //Applies to the <section>
  containerClassName?: string; // Applies to the container div
  children?: React.ReactNode;
  secRef?:
    | React.RefObject<HTMLDivElement>
    | ((node: HTMLDivElement | null) => void); // Optional ref for the section
  containerRef?:
    | React.RefObject<HTMLDivElement>
    | ((node: HTMLDivElement | null) => void); // Optional ref for the container div
};

function Section({
  id,
  className,
  style,
  containerClassName,
  children,
  secRef,
  containerRef,
}: Props) {
  return (
    <section
      id={id ?? ""}
      ref={secRef}
      className={className ?? ""}
      style={style}
    >
      <div
        ref={containerRef}
        className={`stn-pad-x ${containerClassName ?? ""}`}
      >
        {children}
      </div>
    </section>
  );
}

export default Section;
