import { OnChangeValue } from "@/types";

type Props = {
  placeHolder?: string;
  searchTerm?: string;
  id?: string;
  classNames?: string;
  inputClassNames?: string;
  btnClassNames?: string;
  handleChange: OnChangeValue;
};

function Search({
  placeHolder,
  searchTerm,
  handleChange,
  classNames,
  inputClassNames,
  btnClassNames,
}: Props) {
  return (
    <div
      className={`rounded-xl border border-gray-4 px-3 py-2 flex gap-2 ${
        classNames ?? ""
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
          onChange={(e) => handleChange(e.target.value)}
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
      <button
        className={`bg-purple-1 rounded-[10px] px-4 py-1 border border-transparent hover:border-purple-1 transition hover:bg-white text-white  hover:text-purple-1 ${
          btnClassNames ?? ""
        }`}
      >
        Search
      </button>
    </div>
  );
}

export default Search;
