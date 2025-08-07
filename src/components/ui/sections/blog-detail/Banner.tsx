import Banner from "../../common/CustomBanner";

function BlogDetailBanner() {
  const breadcrumbs = [
    { name: "Home", href: "/", isCurrent: false },
    { name: "Blogs", href: "/blog-detail", isCurrent: false },
    { name: "Efficient Market Research", isCurrent: true },
  ];

  return (
    <>
      <Banner
        sectionClassName="bg-[url('/blog-detail/blog-detail-banner.webp')] bg-center bg-cover bg-no-repeat min-h-[280px] md:min-h-[412px] text-white"
        containerClassName="pt-[25px]"
        defaultPadding={false}
        h1text="Blogs"
        headClassName="mb-0"
        breadcrumbsList={breadcrumbs}
      >
        <h2 className="text-lg md:text-2xl mt-13 mb-6 font-semibold capitalize">The Impact of Efficient Market Research on Business Growth</h2>
      </Banner>
    </>
  );
}

export default BlogDetailBanner;
