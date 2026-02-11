import { REF } from "@/types";
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";
import Banner from "../../common/CustomBanner";
import Search from "../../common/Search";

type Props = {
  searchTerm?: string;
  handleSearchChange?: (value: string) => void;
  h1Text?: string;
  breadCrumb?: string;
  blogsListRef?: REF<HTMLDivElement | null>;
};

function RightSection({ searchTerm, handleSearchChange, blogsListRef }: Props) {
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
      <Search
        containerClassName="border-0 bg-black/12"
        placeHolder="Search for Headlines"
        btnClassNames="bg-white/19 lg:py-3 lg:px-10"
        searchTerm={searchTerm}
        onBtnClick={handleScrollToBlogs}
        handleChange={handleSearchChange}
        inputClassNames="placeholder:text-white"
      />
    </div>
  );
}

function BlogListingBanner({
  searchTerm,
  handleSearchChange,
  h1Text = "Blogs",
  breadCrumb = "Blogs",
  blogsListRef,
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
          />
        </div>
      </Banner>
    </>
  );
}

export default BlogListingBanner;
