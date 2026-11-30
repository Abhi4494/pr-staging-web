import { ReactNode } from "react";
import Btn from "./Btn";

interface BreadCrumbsProps {
  children: ReactNode;
  classes?: string;
  className?: string;
}

interface BreadCrumbProps {
  name: string;
  href?: string;
  separator?: ReactNode;
  classes?: string;
  className?: string;
  isCurrent?: boolean;
}

export function BreadCrumb({
  name,
  href,
  separator = <span className={`mx-1 text-gray-2/70`}>/</span>,
  classes = "",
  className = "",
  isCurrent = false,
}: BreadCrumbProps) {
  return (
    <>
      <li className={`flex items-center text-gray-2/70 ${classes} ${className}`}>
        {href && !isCurrent ? (
          <Btn
            href={href}
            pressScale={0.98}
            className={`${isCurrent ? "text-gray-2" : ""} `}
          >
            {name}
          </Btn>
        ) : (
          <span
            className={`${
              isCurrent ? "text-gray-2" : "text-gray-2/70"
            } cursor-default`}
            aria-current={isCurrent ? "page" : undefined}
          >
            {name}
          </span>
        )}
        {!isCurrent && separator}
      </li>
    </>
  );
}

export default BreadCrumb;

export function BreadCrumbs({ children, classes = "", className="", }: BreadCrumbsProps) {
  return (
    <>
      <nav aria-label="Breadcrumb" className={`${classes} ${className}`}>
        <ol className="flex flex-wrap items-center text-md gap-x-1 gap-y-2">
          {children}
        </ol>
      </nav>
    </>
  );
}
