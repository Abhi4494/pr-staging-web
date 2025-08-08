import Banner from "../../common/CustomBanner";

type Props = {
  image?: string;
};

function BlogDetailBanner({ image }: Props) {
  const breadcrumbs = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "Blogs", href: "/blog-detail", isCurrent: false },
    { name: "Efficient Market Research", isCurrent: true },
  ];

  return (
    <div className="mob-xs:h-52 h-45 xl:h-54 lg:h-50 md:h-56">
      <Banner
        sectionClassName={`${
          !image && "pr-gradient-1"
        } bg-center bg-cover bg-no-repeat min-h-[280px] md:min-h-[412px] text-white absolute w-full`}
        style={{
          backgroundImage: `url(${image})`,
        }}
        containerClassName="pt-[25px]"
        defaultPadding={false}
        h1text="Blogs"
        headClassName="mb-0"
        breadcrumbsList={breadcrumbs}
      >
        <h2 className="text-lg md:text-2xl mt-5 md:mt-13 mb-6 font-semibold capitalize">
          The Impact of Efficient Market Research on Business Growth
        </h2>
      </Banner>
    </div>
  );
}

export default BlogDetailBanner;
