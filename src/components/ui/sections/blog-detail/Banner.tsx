import Banner from "../../common/CustomBanner";

type Props = {
  image?: string;
  breadcrumb?: string;
  h1Text?: string;
};

function BlogDetailBanner({ image, breadcrumb = "" }: Props) {
  const breadcrumbs = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "Blogs", href: "/blogs", isCurrent: false },
    { name: breadcrumb, isCurrent: true },
  ];

  return (
    <div className="h-auto xl:h-42 lg:h-36 md:h-36">
      <Banner
        sectionClassName={`${
          !image && "pr-gradient-1"
        } bg-center bg-cover bg-no-repeat md:min-h-[412px] text-white md:absolute w-full`}
        style={{
          backgroundImage: `url(${image})`,
        }}
        containerClassName="py-[25px] md:pb-0"
        defaultPadding={false}
        h1text="Blogs"
        headClassName="mb-0"
        breadcrumbsList={breadcrumbs}
      >
        {/*<h2 className="text-lg md:text-2xl mt-5 md:mt-13 mb-6 font-semibold capitalize">
          //  The Impact of Efficient Market Research on Business Growth 
          {h1Text}
        </h2>*/}
      </Banner>
    </div>
  );
}

export default BlogDetailBanner;
// h-auto xl:h-54 lg:h-50 md:h-56 old classes