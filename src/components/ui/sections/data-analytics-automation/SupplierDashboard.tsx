import React from 'react'
import Image from "next/image";

const SupplierDashboard = () => {
    return (
        <section className="stn-pad-x py-[25px] md:py-[50px] bg-gray-1">
            <div className="main-class">
                <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-8 md:gap-10">
                    {/* Left: Title */}
                    <div className="xl:col-span-4 col-span-12">
                        <h2 className="text-xl md:text-2xl stn-h3 font-medium text-purple-1">
                            Supplier Performance
                            Dashboards
                        </h2>
                    </div>

                    {/* Center: Image */}
                    <div className="xl:col-span-4 col-span-12">
                        <div className="rounded-xl overflow-hidden">
                            <Image
                                src="/data-analytics/list.webp"
                                alt="Supplier performance dashboards preview"
                                width={404}
                                height={484}
                                className="h-auto w-full object-cover"
                                priority
                            />
                        </div>
                    </div>

                    {/* Right: Feature bullets */}
                    <div className="xl:col-span-4 xl:h-full col-span-12">
                        <ul className="space-y-6 text-base flex-col flex justify-between xl:h-full md:text-lg leading-relaxed">
                            <li>
                                <span className="text-purple-1 main-lora font-semibold">
                                    Seamless integration with existing platforms ensuring
                                </span>{" "}
                                a continuous flow of supplier performance insights.
                            </li>
                            <li>
                                <span className="text-purple-1 main-lora font-semibold">
                                    Always-on monitoring
                                </span>{" "}
                                enabling real-time tracking and proactive issue resolution.
                            </li>
                            <li>
                                <span className="text-purple-1 main-lora font-semibold">
                                    Key KPI tracking
                                </span>{" "}
                                covering delivery performance, product quality and cost adherence
                            </li>
                            <li>
                                <span className="text-purple-1 main-lora font-semibold">
                                    Risk and compliance management
                                </span>{" "}
                                monitoring regulatory adherence, ethical sourcing practices, and
                                operational stability.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SupplierDashboard;