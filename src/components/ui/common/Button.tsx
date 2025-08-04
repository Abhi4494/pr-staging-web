import Link from "next/link";
import { ElementType, ReactNode } from "react";

type Props = {
  type?: "button" | "submit" | "reset" | undefined;
  classNames?: string;
  className?: string;
  label: ReactNode;
  labelclassName?: string;
  Icon?: ElementType; // Optional icon component, must be a component type
  iconClassNames?: string;
  link?: string;
  onClick?: () => void; // Optional onClick handler for button
};

function Button({
  type = "button",
  classNames,
  className,
  label,
  labelclassName,
  Icon,
  iconClassNames,
  link,
  onClick,
}: Props) {
  return link ? (
    <Link href={link} className={`${classNames ?? ""} ${className ?? ""}`}>
      <span className={`${labelclassName ?? ""}`}>{label}</span>
      {Icon && <Icon className={`${iconClassNames ?? ""}`} />}
    </Link>
  ) : (
    <button
      type={type}
      className={`${classNames ?? ""} ${className ?? ""}`}
      onClick={onClick}
    >
      <span className={`${labelclassName ?? ""}`}>{label}</span>
      {Icon && <Icon className={`${iconClassNames ?? ""}`} />}
    </button>
  );
}

export default Button;
