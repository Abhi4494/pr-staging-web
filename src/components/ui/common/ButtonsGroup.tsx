// components/Buttons.tsx
// import { Link } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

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
      <Link href={href} className={`flex gap-2 px-4 py-3 ${className}`}>
        {icon}
        {label}
      </Link>
    )
  ) : (
    <button onClick={onClick} className={`flex gap-2 px-4 py-3 ${className}`}>
      {icon}
      {label}
    </button>
  );
};

export const Buttons = ({ children, className = "" }: ButtonsProps) => {
  return (
    <div className={`flex flex-wrap gap-3  py-6 ${className}`}>
      {children}
    </div>
  );
};
