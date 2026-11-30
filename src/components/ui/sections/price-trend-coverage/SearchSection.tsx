import ProductListNote from "../../common/ProductListNote";
import Search from "../../common/Search";

type Props = {
  searchTerm?: string;
  setSearchTerm?: React.Dispatch<React.SetStateAction<string>>;
};

function SearchSection({  searchTerm, setSearchTerm }: Props) {
  function handleInputChange(value: string) {
    setSearchTerm?.(value);
  }

  return (
    <>
      <section className="bg-dark-purple-1">
        <div className="stn-pad-x pt-8 pb-4 space-y-4">
          <div className="grid grid-cols-12 gap-4 lg:gap-0">
            <Search
              placeHolder="Search By Product Title"
              classNames="col-span-12 md:col-span-6 xl:col-span-4 bg-white "
              searchTerm={searchTerm}
              handleChange={handleInputChange}
              inputClassNames="placeholder:text-black-3-1 lg:py-2.5"
              btnClassNames="bg-purple-4 lg:px-6 lg:py-2.5 text-sm"
              showButton={false}
            />
          </div>
          <div>
            <ProductListNote
              classNames="text-white"
              linkClassNames="text-gray-1 underline"
              pText="Browse the products below to explore available price trend reports. In case you don’t find what you are looking for."
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default SearchSection;
