import { capitalize } from "@/utils/helpers";
import Banner from "../../common/CustomBanner";
import Search from "../../common/Search";
import { useBlogHashTagProps } from "./BlogHashtagContainer";

// type Props = {
//   searchTerm?: string;
//   handleSearchChange?: (value: string) => void;
// };
// { searchTerm, handleSearchChange }: Props
function RightSection() {
  const { searchTerm, setSearchTerm, handleBlogTagRef } = useBlogHashTagProps();

  return (
    <div className="text-white w-full">
      <Search
        containerClassName="border-0 bg-black/12"
        placeHolder="Search for Headlines"
        btnClassNames="bg-white/19 lg:py-3 lg:px-10"
        searchTerm={searchTerm}
        handleChange={(value) => setSearchTerm(value)}
        inputClassNames="placeholder:text-white"
        onBtnClick={() => handleBlogTagRef("scrollIntoView")}
      />
    </div>
  );
}

function HashtagBanner() {
  const { hashTag, slug } = useBlogHashTagProps();

  const breadcrumbs = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "Blogs", href: "/blogs", isCurrent: false },
    {
      name: hashTag.breadcrumb || hashTag.name || capitalize(slug),
      isCurrent: true,
    },
  ];

  return (
    <>
      <Banner
        defaultPadding={false}
        containerClassName="news-banner-main bg-top-center bg-cover bg-no-repeat stn-pad-x py-[25px] md:py-[40px] space-y-4 text-white "
        headClassName="mb-0"
        h1text="Blogs"
        breadcrumbsList={breadcrumbs}
        rowClassName="items-center flex-wrap gap-2 md:gap-0"
        // leftColClassName="md:w-6/12"
        leftColProps={{ xs: 12, md: 6 }}
        rightColProps={{ xs: 12, md: 6 }}
        rightSection={<RightSection />}
      />
    </>
  );
}

export default HashtagBanner;
