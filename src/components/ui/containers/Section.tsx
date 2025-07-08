import React from "react";

type Props = {
  className?: string; // Applies to the <section>
  containerClassName?: string; // Applies to the container div
  children?: React.ReactNode;
};

function Section({
  className,
  containerClassName,
  children,
}: Props) {
  return (
    <section className={className ?? ""}>
      <div className={`stn-pad-x ${containerClassName ?? ""}`}>
        {children}
      </div>
    </section>
  );
}

export default Section;
