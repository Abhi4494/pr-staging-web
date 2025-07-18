import Image from "next/image";

const paymentIcons = [
    { src: "/price-trends/master.webp", alt: "Mastercard" },
    { src: "/price-trends/wire.webp", alt: "Wire" },
    { src: "/price-trends/visa.webp", alt: "VISA" },
    { src: "/price-trends/stripe.webp", alt: "Stripe" },
];

const features = [
    "Unlimited Users",
    "Historical Monthly Price",
    "USA, Europe, APAC Covered",
    "Monthly Forecast",
    "12 Months validity",
    "News & Events",
    "50 Products (Refer Next Page For List)",
];

const SubscriptionPlans = () => {
    return (
        <section className="w-full bg-gray-1 stn-pad-x px-4 py-[25px] md:py-[50px] md:pt-[80px]">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between gap-12 items-start">
                {/* LEFT */}
                <div className="flex-1">
                    <h2 className="text-3xl md:text-4xl font-semibold text-purple-700 mb-4">
                        Subscription Plans
                    </h2>
                    <p className="text-gray-700 text-base md:text-lg leading-relaxed max-w-xl mb-10">
                        Throughout 2024, the Asian acetoin market experienced fluctuating
                        trends with regional variations. Q1 began with moderate price
                        increases driven by supply constraints from
                    </p>

                    <div className="mt-10">
                        <p className="text-black text-lg font-medium mb-2">
                            Still have any Questions
                        </p>
                        <a
                            href="/contact"
                            className="inline-flex items-center text-xl font-bold text-purple-700 group"
                        >
                            Contact Us
                            <span
                                className="ml-2 bg-purple-700 group-hover:bg-purple-800 text-white rounded-md p-1 transition-all duration-200 transform group-hover:translate-x-1"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-4 w-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <polyline points="9 18 15 12 9 6" />
                                </svg>
                            </span>
                        </a>

                    </div>
                </div>

                {/* RIGHT */}
                <div className="flex-1 w-full max-w-2xl mx-auto">
                    {/* Payment Logos */}
                    <div className="grid grid-cols-4 gap-2 mb-4">
                        {paymentIcons.map((icon, idx) => (
                            <div
                                key={idx}
                                className="flex items-center justify-center  transition-all duration-200"
                            >
                                <Image
                                    src={icon.src}
                                    alt={icon.alt}
                                    width={152}
                                    height={77}
                                    layout="responsive"
                                    priority
                                    className="w-auto h-auto"
                                />
                            </div>
                        ))}
                    </div>

                    {/* Pricing Card */}
                    <div className="bg-gradient-to-br from-[#f2e9ff] to-[#ffffff] p-4 md:p-6 rounded-xl shadow-md flex flex-col md:flex-row items-start gap-4 md:gap-6 relative overflow-hidden">
                        {/* LEFT: Pricing Info */}
                        <div className="flex-1 min-w-[240px]">
                            <h3 className="text-lg font-semibold text-black mb-2">
                                Price Index Per Region
                            </h3>
                            <p className="text-purple-700 text-sm">Starting From</p>
                            <p className="text-4xl font-bold text-purple-700 mb-1">$399</p>
                            <p className="text-sm text-gray-500 mb-4">Onwards</p>
                            <button className="bg-purple-700 hover:bg-purple-800 text-white w-full py-2 rounded-md font-medium transition">
                                Subscribe Now
                            </button>
                        </div>

                        {/* RIGHT: Features List */}
                        <div className="bg-white rounded-xl shadow-md p-4 w-full md:w-[300px]">
                            <ul className="space-y-3">
                                {features.map((feature, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-start gap-2 text-sm text-purple-700"
                                    >
                                        <span className="w-5 h-5 mt-0.5 block">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <circle cx="8" cy="8" r="7" fill="#22c527" />
                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M13.1561 5.46639C13.3592 5.67974 13.3509 6.01732 13.1375 6.22041L6.97456 12.0871C6.86931 12.1873 6.72775 12.2402 6.58259 12.2336C6.43743 12.227 6.30126 12.1614 6.20555 12.0521L3.83518 9.34439C3.64116 9.12276 3.66354 8.78582 3.88517 8.5918C4.10679 8.39778 4.44374 8.42017 4.63776 8.64179L6.64186 10.9311L12.4021 5.44782C12.6154 5.24473 12.953 5.25305 13.1561 5.46639Z" fill="white" />
                                            </svg>


                                        </span>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SubscriptionPlans;
