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

function BlogHashtagBanner({ searchTerm, handleSearchChange }: Props) {
  const breadcrumbs = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "News and Articles", href: "/", isCurrent: false },
    { name: "Chemicals", isCurrent: true },
  ];

  return (
    <>
      <Banner
        defaultPadding={false}
        containerClassName="py-[25px]"
        headClassName="mb-0"
        h1text="Blogs"
        breadcrumbsList={breadcrumbs}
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

export default BlogHashtagBanner;
