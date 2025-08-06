import Banner from "../../common/CustomBanner";
import Search from "../../common/Search";

type Props = {
  searchTerm?: string;
  handleSearchChange?: (value: string) => void;
};

function RightSection({ searchTerm, handleSearchChange }: Props) {
  return (
    <div className="text-white w-full">
      <Search
        containerClassName="border-0 bg-black/12"
        placeHolder="Search for Headlines"
        btnClassNames="bg-white/19 lg:py-3 lg:px-10"
        searchTerm={searchTerm}
        handleChange={handleSearchChange}
        inputClassNames="placeholder:text-white"
      />
    </div>
  );
}

function BlogListingBanner({ searchTerm, handleSearchChange }: Props) {
  const breadcrumbsList = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "Blogs", isCurrent: true },
  ];

  return (
    <>
      <Banner
        h1text="Blogs"
        defaultPadding={false}
        containerClassName="py-[25px]"
        breadcrumbsList={breadcrumbsList}
        headClassName="mb-0"
        rowClassName="items-center flex-wrap gap-2 md:gap-0"
        // leftColClassName="md:w-6/12"
        leftColProps={{ xs: 12, md: 6 }}
        rightColProps={{ xs: 12, md: 6 }}
        rightSection={
          <RightSection
            searchTerm={searchTerm}
            handleSearchChange={handleSearchChange}
          />
        }
      />
    </>
  );
}

export default BlogListingBanner;
