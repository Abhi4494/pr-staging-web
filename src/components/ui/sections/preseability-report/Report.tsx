import Icon from "@/components/svgs";
import type { Report } from "@/types";
import { Phone } from "lucide-react";
import Image from "next/image";

// interface ReportProps {
//     report: Report;
// };

type props = {
  productName: string;
};

const report: Report[] = [
  {
    id: "1",
    title: "Isopropyl Alcohol Production from Acetone",
    description:
      "Colloidal Silica Manufacturing Plant Project Report 2025: Market by Region, Market by Application, Key Players, Pre-feasibility, Capital Investment Costs, Production Cost Analysis, Expenditure Projections, Return on Investment (ROI), Economic Feasibility, CAPEX, OPEX, Plant Machinery Cost",
    imageUrl: "/report-sec-img.webp", // use a real path or public folder
    details: "Details : Germany - based plant Q1 2025",
    price: {
      old: "$ 2499.00 USD",
      current: "$ 2499.00 USD",
    },
    tag: "Basic Report From",
  },
  {
    id: "2",
    title: "Isopropyl Alcohol Production from Acetone",
    description:
      "Colloidal Silica Manufacturing Plant Project Report 2025: Market by Region, Market by Application, Key Players, Pre-feasibility, Capital Investment Costs, Production Cost Analysis, Expenditure Projections, Return on Investment (ROI), Economic Feasibility, CAPEX, OPEX, Plant Machinery Cost",
    imageUrl: "/report-sec-img.webp",
    details: "Details : Germany - based plant Q1 2025",
    price: {
      old: "$ 2499.00 USD",
      current: "$ 2499.00 USD",
    },
    tag: "Basic Report From",
  },
  {
    id: "3",
    title: "Isopropyl Alcohol Production from Acetone",
    description:
      "Colloidal Silica Manufacturing Plant Project Report 2025: Market by Region, Market by Application, Key Players, Pre-feasibility, Capital Investment Costs, Production Cost Analysis, Expenditure Projections, Return on Investment (ROI), Economic Feasibility, CAPEX, OPEX, Plant Machinery Cost",
    imageUrl: "/report-sec-img.webp",
    details: "Details : Germany - based plant Q1 2025",
    price: {
      old: "$ 2499.00 USD",
      current: "$ 2499.00 USD",
    },
    tag: "Basic Report From",
  },
];

function Report({ productName }: props) {
  const faqList: { id: number; question: string; answer: string }[] = [
    {
      id: 1,
      question:
        `What are the key requirements for setting up a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 2,
      question: `How is ${productName} manufactured?`,
      answer: "coming soon",
    },
    {
      id: 3,
      question:
        `What is the process flow involved in producing ${productName}?`,
      answer: "coming soon",
    },
    {
      id: 4,
      question:
        `What are the raw materials used for manufacturing ${productName}?`,
      answer: "coming soon",
    },
    {
      id: 5,
      question:
        `What are the construction requirements of a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 6,
      question:
        `What is the land requirement of a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 7,
      question:
        `What are the construction requirements of a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 8,
      question:
        `What are the machinery requirements for producing ${productName}?`,
      answer: "coming soon",
    },
    {
      id: 9,
      question:
        `What are the raw material requirements for producing ${productName}?`,
      answer: "coming soon",
    },
    {
      id: 10,
      question:
        `What are the utility requirements for producing ${productName}?`,
      answer: "coming soon",
    },
    {
      id: 11,
      question:
        `What are the manpower requirements for a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 12,
      question: `What are the packaging requirements for ${productName}?`,
      answer: "coming soon",
    },
    {
      id: 13,
      question:
       `What is the capital cost for setting up a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 14,
      question:
        `What is the working capital requirement for a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 15,
      question:
        `What is the total cost for setting up a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
    {
      id: 16,
      question:
        `What will be the income and expenditures for a ${productName} manufacturing plant?`,
      answer: "coming soon",
    },
  ];
  return (
    <>
      <section id="reports-section" className="report-section scroll-m-[140px]">
        <div className="report-container">
          <div className="space-y-6">
            <div className="bg-gray-4 stn-pad-x py-4 leading-14">
              <h2 className="stn-h2 font-normal! text-purple-2 pl-4 border-l border-dark-purple-1">
                {productName} Reports
              </h2>
            </div>
            {/* Report List */}
            <div className="stn-pad-x text-black-2 space-y-4">
              <p className="text-black-1">
                2-Propanol Production Cost Processes with Cost Analysis
              </p>
              {report.map((report, id) => {
                //   console.log(report.imageUrl);
                return (
                  <div
                    key={id}
                    className="flex py-4 xl:pt-8 xl:pb-0 report-gradient"
                  >
                    <div className="h-full xl:min-w-[190px] mob-md:max-w-[90px]">
                      {report.imageUrl && (
                        <Image
                          src={report.imageUrl}
                          width={500}
                          height={500}
                          alt="Report Cover"
                          className="w-full h-full object-contain"
                        />
                      )}
                    </div>
                    <div className="flex-1 space-y-4">
                      <h3 className="font-medium text-black-1 text-lg">
                        {report.title}
                      </h3>
                      <p className="text-black-2 mt-1 line-clamp-3 xl:pr-4">
                        {report.description}
                      </p>
                      <div className="flex flex-col lg:flex-row justify-between gap-4 mt-2 pr-4">
                        {/* <p className="text-purple-2 mt-1">{report.details}</p> */}
                        <div className="flex flex-col mt-2">
                          <span className="text-purple-1 text-sm">
                            {report.tag}
                          </span>
                          <div className="">
                            <span className="line-through text-trend-down mr-1">
                              {report.price.old}
                            </span>
                            <span className="text-black-1">
                              {report.price.current}
                            </span>
                          </div>
                        </div>
                        <div className="flex md:items-center flex-col md:flex-row gap-2">
                          <button className="flex justify-center mob-sm:text-xs gap-2 py-3 sm:px-5  bg-white hover:bg-purple-1 rounded-xl text-purple-1 hover:text-white hover:border-white border border-purple-1">
                            {" "}
                            <Icon name="downloadDocument" />{" "}
                            <span>Download Free Sample</span>
                          </button>
                          <button className="py-3 px-5 bg-purple-1 hover:bg-white rounded-xl text-white hover:text-purple-1 hover:border-purple-1 border border-transparent">
                            View More
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {/* Cost Report Details */}
            <div className="py-6 bg-gray-1">
              <div className="stn-pad-x space-y-6">
                <h3 className="text-lg lg:text-2xl text-black-1 font-medium ">
                  How does our {productName} Production Cost Report Provide
                  Exhaustive Data and Extensive Insights?
                </h3>
                <p className="text-black-2 leading-8">
                  At Procurement Resource, we not only focus on optimizing the
                  should cost of production for 1,1-Difluoroethane but also
                  provide our clients with extensive intel and rigorous
                  information on every aspect of the production process. By
                  utilizing a comprehensive cost model, we help you break down
                  expenses related to raw materials, labor, and technology,
                  offering clear pathways to savings. We also assist in
                  evaluating the capital expenditure (CAPEX) and operating
                  expenses (OPEX), which are often measured as cost per unit of
                  production, such as USD/MT, ensuring that your financial
                  planning is aligned with industry benchmarks.
                </p>
                <p className="text-black-2 leading-8">
                  We offer valuable insights on the top technology providers,
                  in-depth supplier database, and best manufacturers, helping
                  you make informed decisions to improve efficiency.
                  Additionally, we design the most feasible layout for your
                  production needs, ensuring the entire process runs smoothly.
                  By minimizing the cash cost of production, we ensure that you
                  stay competitive while securing long-term profitability in the
                  growing 1,1-Difluoroethane market. Partnering with Procurement
                  Resource guarantees that every aspect of your production is
                  cost-efficient, advanced, and tailored to your specific
                  requirements.
                </p>
              </div>
            </div>
            {/* FAQs */}
            <div className="bg-white py-6">
              <div className="stn-pad-x space-y-6">
                <h3 className="stn-h3 font-normal! text-purple-1">
                  Key Questions Answered in This Report
                </h3>
                <div className="flex flex-col gap-2">
                  {faqList.map((faq) => {
                    return (
                      <div
                        key={faq.id}
                        className="bg-white relative faq-box-shadow border border-gray-4 px-4 py-6 rounded-lg w-full"
                      >
                        <div className="absolute h-full rounded-l-lg w-[8px] bg-purple-1 top-0 left-0"></div>
                        <p className="text-black-1">{faq.question}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            {/* Additional Help and Contact Info */}
            <div className="bg-gray-1">
              <div className="stn-pad-x space-y-6 py-6 xl:py-10">
                <h3 className="stn-h3 text-purple-1">Need more help?</h3>
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="left-area lg:w-1/2 w-full order-2 lg:order-1">
                    <ul className="list-disc pl-6 py-4 text-black-2 flex flex-col justify-between gap-4 h-full">
                      <li>
                        We can tailor the report as per your unique requirements
                        such as desired capacity, future expansion plans,
                        product specifications, mode of financing, plant
                        location, etc.
                      </li>
                      <li>
                        We can also provide a flexible, easy-to-use, dynamic
                        excel-based cost-model/ dashboard where you can change
                        the inputs to get different outputs
                      </li>
                      <li>
                        Speak to our highly skilled team of analysts for
                        insights on the recent trends and innovations, industry
                        best practices, key success and risk factors, product
                        pricing, margins, return on investment, industry
                        standards and regulations, etc.
                      </li>
                      <li>
                        Gain an unparalleled competitive advantage in your
                        domain by understanding how to optimize your business
                        operations and maximize profits
                      </li>
                      <li>
                        For further assistance, please connect with our analysts
                      </li>
                    </ul>
                  </div>
                  <div className="right-area lg:w-1/2 w-full lg:max-h-[450px] order-1 lg:order-2">
                    <Image
                      src={"/report-help-img.webp"}
                      width={600} // Replace with your actual path
                      height={600} // Replace with your actual path
                      alt="call center"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex flex-col lg:flex-row justify-between lg:items-center rounded-lg bg-blue-4 text-white">
                  <div className="var-fsize flex items-center tab-lg:h-20 tab-lg:mb-2">
                    {/* semi-circle */}
                    <div className="mr-2 tab-lg:overflow-hidden tab-lg:rotate-45">
                      <Icon name="disc" className="" />
                      {/* <span className="h-15 w-15 rounded-full bg-blue-4"></span> */}
                    </div>
                    <p>Still Need Help ?</p>
                  </div>
                  <div className="flex flex-col md:flex-row gap-3 md:gap-6 md:items-center self-center tab-lg:pb-5 md:mr-8 mob-sm:text-sm">
                    <span className="flex gap-2 bg-indigo-9 p-3 rounded-lg items-center">
                      <Phone size={18} />
                      +1 307 363 1045
                    </span>
                    <span className="text-center md:text-left">Or</span>
                    <span className="flex gap-2 bg-indigo-9 p-3 rounded-lg">
                      <Icon name="mail" />
                      sales@procurementresource.com
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Report;
