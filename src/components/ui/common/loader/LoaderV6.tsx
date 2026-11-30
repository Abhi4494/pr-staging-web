interface Props {
  className?: string;
  dotBG?: string;
  animation?: string;
}

function LoaderV6(props: Props) {
  const { className, dotBG, animation = "animate-bounce" } = props;

  return (
    <>
        <div className={`min-h-[24px] flex space-x-1 items-center relative ${className || ""}`}>
          <span
            className={`w-2 h-2 rounded-full ${dotBG || "bg-gray-2"} ${
              animation || "animate-pulse"
            } [animation-delay:0s]`}
          ></span>
          <span
            className={`w-2 h-2 rounded-full ${dotBG || "bg-gray-2"} ${
              animation || "animate-pulse"
            } [animation-delay:0.2s]`}
          ></span>
          <span
            className={`w-2 h-2 rounded-full ${dotBG || "bg-gray-2"} ${
              animation || "animate-pulse"
            } [animation-delay:0.4s]`}
          ></span>
        </div>
    </>
  );
}

export default LoaderV6;
