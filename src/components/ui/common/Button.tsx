import Link from "next/link";
import { ElementType } from "react";

type Props = {
  classNames?: string;
  label: string;
  Icon?: ElementType;
  iconClassNames?: string;
  link?: string;
  onClick?: () => void; // Optional onClick handler for button
};

function Button({ classNames, label, Icon, iconClassNames, link }: Props) {
  return link ? (
    <Link href={link} className={classNames}>
      <span>{label}</span>
      {Icon && <Icon className={`${iconClassNames ?? ""}`} />}
    </Link>
  ) : (
    <button className={classNames}>
      <span>{label}</span>
      {Icon && <Icon className={`${iconClassNames ?? ""}`} />}
    </button>
  );
}

export default Button;
