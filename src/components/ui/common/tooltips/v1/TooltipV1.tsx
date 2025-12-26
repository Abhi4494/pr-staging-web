import { Children } from "@/types";

type Placement = "top" | "bottom" | "left" | "right";

type Props = {
  children?: Children;
  label: string;
  parentClass?: string;
  defaultClass?: string;
  defaultStyle?: string;
  defaultTheme?: string;
  customClass?: string;
  tipClass?: string;
  body?: Placement;
  tip?: Placement;
  placement: Placement;
};

function ToolTip(props: Props) {
  const {
    children,
    label,
    defaultClass = "hidden group-hover:block",
    defaultStyle = "absolute w-max max-w-xs px-3 py-1.5 text-sm rounded shadow-lg opacity-100 pointer-events-none",
    defaultTheme = "bg-gray-700 text-white",
    customClass,
    tipClass = "",
    parentClass,
    placement,
  } = props;

  const bodyPlacements = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };
  const tipPlacements = {
    top: "left-1/2 -translate-x-1/2 -bottom-2 border-t-gray-700",
    bottom: "left-1/2 -translate-x-1/2 -top-2 border-b-gray-700",
    left: "top-1/2 -translate-y-1/2 -right-2 border-l-gray-700",
    right: "top-1/2 -translate-y-1/2 -left-2 border-r-gray-700",
  };

  return (
    <>
      {children ? (
        <div className={`relative group ${parentClass || ""}`}>
          {children}
          <div
            className={`${defaultClass} ${defaultStyle} ${defaultTheme} ${
              customClass || ""
            } ${bodyPlacements[placement || "top"]}`}
          >
            {label}
            <span
              className={`absolute w-0 h-0 border-4 border-transparent ${
                tipPlacements[placement || "top"]
              }`}
            ></span>
          </div>
        </div>
      ) : (
        <div
          className={`${defaultClass} ${defaultStyle} ${defaultTheme} ${
            customClass || ""
          } ${bodyPlacements[placement || "top"]}`}
        >
          {label}
          <span
            className={`absolute w-0 h-0 border-4 border-transparent ${
              tipPlacements[placement || "top"]
            } ${tipClass || ""}`}
          ></span>
        </div>
      )}
    </>
  );
}
// "border w-max max-w-xs px-3 py-1.5 text-sm bg-gray-700 text-white rounded shadow-lg opacity-100 pointer-events-none"
export default ToolTip;
