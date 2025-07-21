"use client";
import React from "react";
import Counter from "../../common/Counter";


const ReportsCounter = () => {
    const count = 3133;
    return (
        <section className=" bg-gray-1 w-full stn-pad-x px-4 py-[25px] md:py-[50px]">
            <div className="max-w-7xl text-center mx-auto">
                <h2 className="text-xl md:text-2xl mb-4 md:mb-0 stn-h2 text-center text-purple-1 md:pt-7 font-normal">
                    We draw on our experience, but<br className="hidden sm:block" />
                    never rest on our laurels
                </h2>

                <div className="md:pt-18 md:pb-9 grid grid-cols-1 md:grid-cols-3 gap-8 md:divide-x-1 divide-gray-5">
                    {[...Array(3)].map((_, index) => (
                        <div key={index} className="flex flex-col items-center px-4">
                            <div className="text-purple-2 main-new-cls text-5xl md:text-6xl font-medium">
                                <span className="flex items-center">
                                    <Counter target={count} duration={2500} />
                                    <span>+</span>
                                </span>
                            </div>
                            <p className="text-black-2 text-2xl mt-2.5">Reports</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ReportsCounter