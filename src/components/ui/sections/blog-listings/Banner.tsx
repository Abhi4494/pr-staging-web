import { REF } from "@/types";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";
import Banner from "../../common/CustomBanner";
import Search from "../../common/Search";
// see note 1
import SearchWithSuggestions, {
  SearchDropdownItem,
} from "../../common/SearchWithSuggestions";

type Props = {
  searchTerm?: string;
  handleSearchChange?: (value: string) => void;
  h1Text?: string;
  breadCrumb?: string;
  blogsListRef?: REF<HTMLDivElement | null>;
  searchSuggestions?: SearchDropdownItem[];
  searchSuggestionsLoading?: boolean;
};

function RightSection({
  searchTerm,
  handleSearchChange,
  blogsListRef,
  searchSuggestions,
  searchSuggestionsLoading,
}: Props) {
  const handleScrollToBlogs = () => {
    if (blogsListRef && blogsListRef.current) {
      blogsListRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };
  return (
    <div className="text-white w-full">
      <SearchWithSuggestions
        searchTerm={searchTerm ?? ""}
        results={searchSuggestions}
        loading={searchSuggestionsLoading}
      >
        <Search
          containerClassName="border-0 bg-black/12"
          placeHolder="Search for Headlines"
          btnClassNames="bg-white/19 lg:py-3 lg:px-10"
          searchTerm={searchTerm}
          onBtnClick={handleScrollToBlogs}
          handleChange={handleSearchChange}
          inputClassNames="placeholder:text-white"
        />
      </SearchWithSuggestions>
    </div>
  );
}

function BlogListingBanner({
  searchTerm,
  handleSearchChange,
  h1Text = "Blogs",
  breadCrumb = "Blogs",
  blogsListRef,
  searchSuggestions,
  searchSuggestionsLoading,
}: Props) {
  const breadcrumbsList = [
    { name: "Home", href: "/", isCurrent: false },
    { name: breadCrumb, isCurrent: true },
  ];

  return (
    <>
      <Banner
        h1text={h1Text}
        // paraText="A collection of well-structured articles offering deeper perspectives on commodities, production economics, supply-chain movements, and procurement strategy."
        defaultPadding={false}
        containerClassName="py-[25px]"
        // breadcrumbsList={breadcrumbsList}
        headClassName="mb-0"
        // paraclassName="xl:max-w-2xl leading-7"
        rowClassName="items-start flex-wrap gap-2 md:gap-0"
        // leftColClassName="md:w-6/12"
        leftColProps={{ xs: 12, md: 6 }}
        rightColProps={{ xs: 12, md: 6 }}
        rightColClassName="max-md:hidden"
        rightSection={
          <RightSection
            searchTerm={searchTerm}
            handleSearchChange={handleSearchChange}
            blogsListRef={blogsListRef}
            searchSuggestions={searchSuggestions}
            searchSuggestionsLoading={searchSuggestionsLoading}
          />
        }
      >
        <p className="max-w-2xl leading-7 my-3 md:my-4">
          A collection of well-structured articles offering deeper perspectives
          on commodities, production economics, supply-chain movements, and
          procurement strategy.{" "}
        </p>
        <BreadCrumbs className={`capitalizen`}>
          {breadcrumbsList &&
            breadcrumbsList.length > 0 &&
            breadcrumbsList.map((item, index) => {
              return (
                <BreadCrumb
                  key={index}
                  name={item.name}
                  href={item.href}
                  isCurrent={item.isCurrent}
                />
              );
            })}
        </BreadCrumbs>
        <div className="md:hidden mt-3">
          <RightSection
            searchTerm={searchTerm}
            handleSearchChange={handleSearchChange}
            searchSuggestions={searchSuggestions}
            searchSuggestionsLoading={searchSuggestionsLoading}
          />
        </div>
      </Banner>
    </>
  );
}

export default BlogListingBanner;

/* NOTES

[1] `SearchWithSuggestions` (2026-09-09) — wraps the existing `<Search>`
input/button (unchanged) so a floating white "matching results" dropdown
appears under it while typing, mirroring the identical behaviour on the RD
listing pages (`BrowseByCategoryV2`'s built-in dropdown) and on the News &
Articles listing banner (same component, same fetch pattern). `searchTerm`/
`handleSearchChange` still flow straight into `<Search>` exactly as before —
this is a pure addition around it, not a replacement. `searchSuggestions`/
`searchSuggestionsLoading` are threaded down from `BlogListClient`, which
owns the debounced suggestion fetch (see its NOTES).

*/
