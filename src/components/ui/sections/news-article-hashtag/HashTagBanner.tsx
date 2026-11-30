import { capitalize } from "@/utils/helpers";
import Banner from "../../common/CustomBanner";
import Search from "../../common/Search";
import { useNewsArticalHashTagProps } from "./NewsArticleHashTagContainer";

// type Props = {
//   searchTerm?: string;
//   handleSearchChange?: (value: string) => void;
// };
// { searchTerm, handleSearchChange }: Props
function RightSection() {
  const { searchTerm, setSearchTerm, handleNewsArticleTagRef } =
    useNewsArticalHashTagProps();

  return (
    <div className="text-white w-full">
      <Search
        containerClassName="border-0 bg-black/12"
        placeHolder="Search for Headlines"
        btnClassNames="bg-white/19 lg:py-3 lg:px-10"
        searchTerm={searchTerm}
        handleChange={setSearchTerm}
        inputClassNames="placeholder:text-white"
        onBtnClick={() => handleNewsArticleTagRef("scrollIntoView")}
      />
    </div>
  );
}

function HashtagBanner() {
  const { hashTag, slug } = useNewsArticalHashTagProps();

  const breadcrumbs = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "News and Articles", href: "/news-and-articles", isCurrent: false },
    {
      name: hashTag.breadcrumb || hashTag.name || capitalize(slug),
      isCurrent: true,
    },
  ];

  return (
    <>
      <Banner
        defaultPadding={false}
        containerClassName="news-banner-main bg-top-center bg-cover bg-no-repeat stn-pad-x py-[25px] md:py-[40px] space-y-4 text-white"
        headClassName="mb-0"
        h1text="News and Articles"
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
