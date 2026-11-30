// components/Buttons.tsx
// import { Link } from "lucide-react";
import { ReactNode } from "react";
import Btn from "./Btn";

type ButtonsProps = {
  children: ReactNode;
  className?: string;
};

type ButtonItemProps = {
  icon?: ReactNode;
  label: string;
  type?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
};

export const ButtonItem = ({
  icon,
  label,
  type,
  href,
  onClick,
  className = "",
}: ButtonItemProps) => {
  return type === "link" ? (
    href && (
      <Btn href={href} className={`flex gap-2 px-4 py-3 ${className}`}>
        {icon}
        {label}
      </Btn>
    )
  ) : (
    <Btn onClick={onClick} className={`flex gap-2 px-4 py-3 ${className}`}>
      {icon}
      {label}
    </Btn>
  );
};

export const Buttons = ({ children, className = "" }: ButtonsProps) => {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {children}
    </div>
  );
};
