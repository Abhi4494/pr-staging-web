import { ElementType, ReactNode } from "react";
import Btn from "./Btn";

// 2026-09-01 — now renders through the shared `Btn` (same file the rest of
// the site is being migrated to) so its 16 existing callers pick up the
// centralized press effect with NO call-site changes. This component's own
// label/Icon-slot API is unchanged — only the rendered element underneath
// swapped from a raw <Link>/<button> to <Btn href=.../>Btn>.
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
    <Btn href={link} className={`${classNames ?? ""} ${className ?? ""}`}>
      <span className={`${labelclassName ?? ""}`}>{label}</span>
      {Icon && <Icon className={`${iconClassNames ?? ""}`} />}
    </Btn>
  ) : (
    <Btn
      type={type}
      className={`${classNames ?? ""} ${className ?? ""}`}
      onClick={onClick}
    >
      <span className={`${labelclassName ?? ""}`}>{label}</span>
      {Icon && <Icon className={`${iconClassNames ?? ""}`} />}
    </Btn>
  );
}

export default Button;
