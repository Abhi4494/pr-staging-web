import Banner from "../../common/CustomBanner";

type Props = {
  authorName?: string;
  description?: string;
  breadcrumb?: string;
};

function AuthorBanner({
  authorName = "Vishal Ranjan",
  description = "Welcome to Procurement Resource. By using our services, including purchasing reports, you agree to our terms. Our offerings are designed for your internal business use, focusing on delivering accurate market research insights, price trends and consulting Services.",
  // breadcrumb = "Efficient Market Research",
}: Props) {
  const breadcrumbsList = [
    { name: "Home", href: "/", isCurrent: false },
    // { name: "Author", href: "/blogs", isCurrent: false },
    { name: authorName, isCurrent: true },
  ];

  return (
    <Banner
      h1text="Author"
      defaultPadding={false}
      containerClassName="py-[30px] md:pt-[30px] md:pb-[50px] xl:pb-[80px]"
      headClassName="mb-0"
      breadcrumbsList={breadcrumbsList}
    >
      <div className="mt-8 md:mt-10 space-y-3">
        <h2 className="text-lg md:text-2xl font-semibold text-white">
          {authorName}
        </h2>
        <p className="text-base md:text-lg text-white/80 leading-[30px]">
          {description}
        </p>
      </div>
    </Banner>
  );
}

export default AuthorBanner;
