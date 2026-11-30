import useRequiredContext from "@/hooks/useRequiredContext";
import Search from "../../common/Search";
import { SearchTermContext } from "@/contexts";
import ProductListNote from "../../common/ProductListNote";
import Button from "../../common/Button";
import { ArrowRight } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

type Props = {
  isLoading: Dispatch<SetStateAction<boolean>>;
};

function SearchSection({ isLoading }: Props) {
  const { searchTerm, setSearchTerm } = useRequiredContext(SearchTermContext);

  function handleInputChange(value: string) {
    isLoading(true);
    setSearchTerm(value);
  }

  return (
    <>
      <section className="bg-purple-2">
        <div className="stn-pad-x py-8 space-y-4">
          <div className="grid grid-cols-12 gap-4 lg:gap-0">
            <Search
              placeHolder="Search By Name"
              classNames="col-span-12 md:col-span-6 xl:col-span-4 bg-white"
              searchTerm={searchTerm}
              handleChange={handleInputChange}
              inputClassNames="placeholder:text-black-3-1 p-0 lg:py-2.5"
              btnClassNames="bg-purple-4 lg:px-6 lg:py-2.5 text-sm"
              showButton={false}
            />
            <Button
            link="/industrial-products-list"
              classNames="flex ml-auto col-span-12 md:col-span-4 xl:col-span-2 w-fit h-fit items-center justify-center rounded-xl md:col-start-9 xl:col-start-11 gap-2 px-4 py-3 text-white bg-white/35"
              label="View All Products"
              Icon={ArrowRight}
              iconClassNames="-rotate-45"
            />
          </div>
          <div>
            <ProductListNote
              classNames="text-white"
              linkClassNames="text-gray-1 underline"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default SearchSection;
