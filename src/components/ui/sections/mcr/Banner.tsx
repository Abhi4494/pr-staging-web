import { BreadCrumbProps } from "@/types";
import Counter from "../../common/Counter";
import Banner from "@/components/ui/common/CustomBanner";

type Props = {
  content?: {
    h1: string;
    para: string;
  }; // Adjust type as needed
  breadCrumbsList: BreadCrumbProps[];
  stats: string[];
};

function MCRBanner({ content, breadCrumbsList, stats }: Props) {
  return (
    <>
      <Banner
        sectionClassName="bg-[url(/mcr-images/banner.webp)] bg-no-repeat bg-cover text-white"
        h1text={content?.h1}
        paraText={content?.para}
        breadcrumbsList={breadCrumbsList}
        paraclassName="text-gray-5"
        leftColProps={{ xs: 12, md: 9, xl: 6 }}
        leftColClassName="xl:w-6/12"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-left text-white max-w-4xl my-4 md:my-8">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-black-1/50 p-6 flex flex-col justify-center min-h-[138px]"
            >
              <Counter
                target={index === 0 ? 3133 : index === 1 ? 1000 : 79}
                duration={4000}
                content="+"
                className="text-[30px] md:text-[38px] lg:text-[43px] font-normal"
              />
              <p className="mt-1 opacity-60">{item}</p>
            </div>
          ))}
        </div>
      </Banner>
    </>
  );
}

export default MCRBanner;
