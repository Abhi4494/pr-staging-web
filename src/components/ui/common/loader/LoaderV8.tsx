import { Children } from "@/types";
import { arr } from "@/utils/helpers";

interface Style {
  bg?: string;
  color?: string;
  paraClassName?: string;
  className?: string;
  children?: Children;
  line?: number;
}

export function HeadingSkeleton({
  bg = "bg-gray-5",
  color = "",
  className = "",
  children,
}: Style) {
  return (
    <>
      <div
        className={`h-10 mb-2.5 ${bg} animate-pulse text-${color} ${className}`}
      >
        {children}
      </div>
    </>
  );
}

export function ParaSkeleton({
  bg = "bg-gray-5",
  color = "",
  className = "",
  children,
  line = 1,
  paraClassName = "",
}: Style & { line?: number; paraClassName?: string }) {
  return (
    <>
      <div className={`w-full ${paraClassName}`}>
        {children}
        {arr(line).map((line, index) => {
          return (
            <div
              key={index}
              className={`h-5 mb-2.5 ${bg} animate-pulse text-${color} ${className} para--${line}`}
            ></div>
          );
        })}
      </div>
    </>
  );
}

export function UlSkeleton({
  bg = "bg-gray-5",
  color = "",
  className = "",
  children,
  line = 1,
  paraClassName = "flex flex-col gap-2.5",
  ulHeading = false,
  disc = true,
  liClassName = "",
}: Style & {
  line?: number;
  paraClassName?: string;
  liClassName?: string;
  ulHeading?: boolean;
  disc?: boolean;
}) {
  return (
    <>
      <ul className={`ml-2 w-full ${paraClassName}`}>
        {ulHeading && (
          <div
            className={`h-5 mb-2.5 ${bg} animate-pulse text-${color} ${className} para--${line}`}
          ></div>
        )}
        {arr(line).map((line, index) => {
          return (
            <li
              key={index}
              className={`flex items-center gap-2 ${liClassName}`}
            >
              {disc && (
                <span
                  className={`w-3 h-3 rounded-full animate-pulse ${bg}`}
                ></span>
              )}
              <span
                className={`w-full h-3 ${bg} animate-pulse text-${color} ${className} li-${line}`}
              ></span>
            </li>
          );
        })}
        {children && (
          <li className={`flex items-center gap-2 ${liClassName}`}>
            {children}
          </li>
        )}
      </ul>
    </>
  );
}

export function ImageSkeleton({
  bg = "bg-gray-5",
  color = "",
  paraClassName = "flex items-center justify-center",
  className = "",
  h = "48",
}: Style & { h?: string }) {
  return (
    <>
      <div className={`w-full-h-full ${bg} ${paraClassName} text-${color}`}>
        <div
          role="status"
          className={`flex items-center justify-center h-${h} max-w-sm rounded-base animate-pulse mb-4 sm:mb-6 ${className}`}
        >
          <svg
            className="w-11 h-11 text-fg-disabled"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 3v4a1 1 0 0 1-1 1H5m14-4v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7.914a1 1 0 0 1 .293-.707l3.914-3.914A1 1 0 0 1 9.914 3H18a1 1 0 0 1 1 1ZM9 12h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Zm5.697 2.395v-.733l1.269-1.219v2.984l-1.268-1.032Z"
            />
          </svg>
          <span className="sr-only">Loading...</span>
        </div>
      </div>
    </>
  );
}

export function SkeletonContainer({
  bg = "",
  color = "",
  className = "m-4 w-full",
  paraClassName = "w-full",
  children,
  line = 1,
}: Style) {
  return (
    <>
      <div className={`h-full overflow-hidden ${paraClassName} text-${color}`}>
        {arr(line).map((line, index) => {
          return (
            <div
              key={index}
              className={`${bg} ${className} text-${color}`}
            >
              {children}
            </div>
          );
        })}
      </div>
    </>
  );
}
