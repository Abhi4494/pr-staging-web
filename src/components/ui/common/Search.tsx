import { OnChangeValue } from "@/types";
import Btn from "./Btn";

type Props = {
  placeHolder?: string;
  searchTerm?: string;
  id?: string;
  classNames?: string;
  containerClassName?: string;
  inputClassNames?: string;
  btnClassNames?: string;
  handleChange?: OnChangeValue;
  results?: unknown[]; // or more specific type
  resultComponent?: React.ReactNode;
  noResultComponent?: React.ReactNode;
  buttonType?: "link" | "button";
  showButton?: boolean;
  href?: string;
  onBtnClick?: () => void;
};

function Search({
  placeHolder,
  searchTerm,
  href = "#",
  handleChange,
  classNames,
  containerClassName,
  inputClassNames,
  btnClassNames,
  results,
  resultComponent,
  noResultComponent,
  buttonType = "button",
  showButton = true,
  onBtnClick = () => {},
}: Props) {
  const ValidLink = href
    ? href.startsWith("/") || href.startsWith("#")
      ? href
      : `/${href}`
    : "#";

  return (
    <>
      <div className={`relative rounded-xl ${classNames ?? ""}`}>
        <div
          className={`relative z-1 rounded-xl border border-gray-4 px-3 py-2 flex gap-2 ${
            containerClassName ?? ""
          }`}
        >
          {searchTerm !== undefined ? (
            <input
              id="searchinput"
              type="search"
              value={searchTerm}
              placeholder={`${placeHolder ?? "Search For"}`}
              className={`w-full focus:outline focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-1 ${
                inputClassNames ?? "placeholder:text-gray-6 px-4"
              }`}
              onChange={(e) => handleChange?.(e.target.value)}
            />
          ) : (
            <input
              id="searchinput"
              type="search"
              placeholder={`${placeHolder ?? "Search For"}`}
              className={`w-full focus:outline focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-1 ${
                inputClassNames ?? "placeholder:text-gray-6 px-4"
              }`}
            />
          )}
          {showButton && (
            <>
              {buttonType === "link" ? (
                <Btn
                  href={ValidLink}
                  pressScale={0.97}
                  className={`bg-purple-1 inline-flex items-center rounded-[10px] px-4 py-1 border border-transparent hover:border-purple-1 transition hover:bg-white text-white  hover:text-purple-1 ${
                    btnClassNames ?? ""
                  }`}
                >
                  Search
                </Btn>
              ) : (
                <Btn
                  pressScale={0.97}
                  className={`bg-purple-1 rounded-[10px] px-4 py-1 border border-transparent hover:border-purple-1 transition hover:bg-white text-white  hover:text-purple-1 ${
                    btnClassNames ?? ""
                  }`}
                  onClick={onBtnClick}
                >
                  Search
                </Btn>
              )}
            </>
          )}
        </div>
        {searchTerm &&
          searchTerm?.length > 0 && ( // only show if something is typed
            <div className="absolute w-full -translate-y-2x z-11 bg-white shadow-md rounded-b-xl overflow-hidden">
              <div className="translate-y-2">
                {results && results.length > 0
                  ? resultComponent ?? null
                  : noResultComponent ?? null}
              </div>
            </div>
          )}
      </div>
    </>
  );
}

export default Search;
