import React from "react";
import { BreadCrumbs, BreadCrumb } from "../../common/BreadCrumbs";
import Counter from "../../common/Counter";

const Banner: React.FC = () => {
    // Example: Replace with your actual data fetching logic
    // For demonstration, using a mock response object
    const response = {
        statusCode: 200,
        data: {
            total_reports: 9,
            happy_customers: 4500,
            total_industries: 300,
            total_countries: 40,
        },
    };

    let modifiedStats: Record<string, string | number>[] = [];
    if (
        typeof response !== "string" &&
        response.statusCode === 200 &&
        Object.keys(response.data).length > 0
    ) {
        const { data } = response;
        modifiedStats = [
            {
                id: 1,
                label: "Industries",
                count: data.total_reports,
            },
            {
                id: 2,
                label: "Projects",
                count: data.happy_customers,
            },
            {
                id: 3,
                label: "Clients",
                count: data.total_industries,
            },
            {
                id: 4,
                label: "Countries",
                count: data.total_countries,
            },
        ];
    }
    return (
        <section className="mb-0 indus-banner-main bg-top-center bg-cover bg-no-repeat">
            <div className="stn-pad-x py-[25px] md:py-[50px] space-y text-white">
                <div>
                    <h1 className="stn-h1">Industries We Serve</h1>
                    <p className="max-w-2xl leading-7 my-3 md:my-4">
                        Delivering comprehensive procurement solutions across diverse sectors with specialized expertise and industry-specific insights.
                    </p>
                </div>
                <div>
                    <BreadCrumbs className="py-2">
                        <BreadCrumb href={"/"} name="Home" />
                        {/* <BreadCrumb href={"/"} name="Page" /> */}
                        <BreadCrumb name="Industries We Serve" isCurrent={true} />
                    </BreadCrumbs>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left text-white max-w-4xl my-4 md:my-8">

                    {modifiedStats.map((item, index) => {
                        return (
                            <div
                                key={index}
                                className="bg-black/40 backdrop-blur-sm p-6 flex flex-col justify-center min-h-[138px]"
                            >
                                <Counter
                                    target={item.count as number}
                                    duration={4000}
                                    content="+"
                                    className="text-[30px] md:text-[38px] lg:text-[43px] font-normal"
                                />
                                <p className="text-md mt-1 opacity-60">{item.label}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Banner;


