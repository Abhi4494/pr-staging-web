import React, { ReactNode } from "react";

interface TooltipProps {
  //   className: string;
  text: string;
  children: ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ children, text }) => {
  return (
    <div className={`relative group inline-block`}>
      {children}
      <span
        className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2
                       px-2 py-1 rounded bg-gray-900 text-white text-xs
                       opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none
                       whitespace-nowrap z-10"
      >
        {text}
      </span>
    </div>
  );
};

export default Tooltip;
