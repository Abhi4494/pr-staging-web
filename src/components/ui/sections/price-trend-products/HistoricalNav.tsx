"use client";
import { useRef, useState } from "react";
import Button from "../../common/Button";
import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";


 const HistoricalNav = () => {
    const [openIndex, setOpenIndex] = useState(0);
    const [activeTab, setActiveTab] = useState(1);

    const sectionRefs: Record<number, React.RefObject<HTMLDivElement | null>> = {
        1: useRef<HTMLDivElement>(null),
        2: useRef<HTMLDivElement>(null),
        3: useRef<HTMLDivElement>(null),
        4: useRef<HTMLDivElement>(null),
        5: useRef<HTMLDivElement>(null),
    };

    const handleScroll = (id: number) => {
        setActiveTab(id);
        sectionRefs[id]?.current?.scrollIntoView({ behavior: "smooth" });
    };
    const tabs = [
        { id: 1, label: "Historical Price Trends" },
        { id: 2, label: "Product Overview" },
        { id: 3, label: "Methodology" },
        { id: 4, label: "Schedule a demo" },
        { id: 5, label: "Other Reports" },
    ];

    const regions = [
        {
            name: "Asia Pacific",
            countries: [
                "China",
                "India",
                "Indonesia",
                "Pakistan",
                "Bangladesh",
                "Japan",
                "Philippines",
                "Vietnam",
                "Iran",
                "Thailand",
                "South Korea",
                "Iraq",
                "Saudi Arabia",
                "Malaysia",
                "Nepal",
                "Taiwan",
                "Sri Lanka",
                "UAE",
                "Israel",
                "Hong Kong",
                "Singapore",
                "Oman",
                "Kuwait",
                "Qatar",
                "Australia",
                "New Zealand",
            ],
        },
        {
            name: "Europe",
            countries: [
                "Germany",
                "France",
                "United Kingdom",
                "Italy",
                "Spain",
                "Russia",
                "Turkey",
                "Netherlands",
                "Poland",
                "Sweden",
                "Belgium",
                "Austria",
                "Ireland",
                "Switzerland",
                "Norway",
                "Denmark",
                "Romania",
                "Finland",
                "Czech Republic",
                "Portugal",
                "Greece",
            ],
        },
        {
            name: "North America",
            countries: ["United States", "Canada"],
        },
        {
            name: "Latin America",
            countries: [
                "Brazil",
                "Mexico",
                "Argentina",
                "Colombia",
                "Chile",
                "Ecuador",
                "Peru",
            ],
        },
        {
            name: "Africa",
            countries: ["South Africa", "Nigeria", "Egypt", "Algeria", "Morocco"],
        },
    ];

    return (
        <section className="w-full">
            <div className="max-w-full bg-white shadow-[0px_4px_18.399999618530273px_0px_rgba(190,190,190,1.00)] sticky top-0 z-20 stn-pad-x">
                <ul className="flex  flex-nowrap text-center justify-between items-center gap-4 overflow-x-auto pt-8 pb-4">
                    {tabs.map((tab) => {
                        const isActive = activeTab === tab.id;
                        const isSchedule = tab.label === "Schedule a demo";

                        return (
                            <li
                                key={tab.id}
                                className="shrink-0 min-w-[100px] md:min-w-[230px]"
                            >
                                <Button
                                    onClick={() => handleScroll(tab.id)}
                                    label={
                                        <span
                                            className={`inline-block relative ${isSchedule
                                                ? "pb-0 text-white"
                                                : isActive
                                                    ? "pb-1  text-transparent bg-clip-text bg-purple-2"
                                                    : "pb-1 text-black"
                                                }`}
                                        >
                                            {tab.label}
                                            {!isSchedule && isActive && (
                                                <span className="absolute  bottom-0 left-0 w-full h-[3px] gradient-border gradient-border-active rounded-lg" />
                                            )}
                                        </span>
                                    }
                                    classNames={`md:text-lg text-base text-center py-2 rounded-full ${isSchedule
                                        ? "px-4 p-0 border-none bg-gradient-to-r from-[#4908D9] to-[#FF6A2E] "
                                        : "bg-transparent"
                                        }`}
                                />
                            </li>
                        );
                    })}
                </ul>
            </div>

            <div className="w-full  bg-gray-1 py-8 space-y-10">
                <div ref={sectionRefs[1]}>
                    <div className="space-y-4 stn-pad-x">
                        {[
                            {
                                title: "Acetoin Price Trend",
                                subtitle: "for the Second Half of 2023",
                                content: {
                                    Asia: "European acetoin markets showed a predominantly bearish trend throughout 2024. Q1 saw price increases driven by demand from solvents and cosmetics industries, with pressure from rising feedstock costs. By Q2, the market reversed as oversupply emerged alongside abundant propylene availability. The third quarter brought temporary relief in some countries, though plant shutdowns at CEPSA and Seqens Group and port worker strikes created disruptions. Q4 remained under pressure from persistent oversupply and reduced demand from key sectors.",
                                    Europe: "",
                                },
                            },
                            {
                                title: "Propylene Glycol Insights",
                                subtitle: "for the First Half of 2024",
                                content: {
                                    Asia: "Content for Propylene Glycol - Asia.",
                                    Europe: "Content for Propylene Glycol - Europe.",
                                },
                            },
                            {
                                title: "Solvent Market Summary",
                                subtitle: "Outlook and Demand Factors",
                                content: {
                                    Asia: "Content for Solvent Market - Asia.",
                                    Europe: "Content for Solvent Market - Europe.",
                                },
                            },
                        ].map((item, idx) => {
                            const isOpen = openIndex === idx;

                            return (
                                <div
                                    key={idx}
                                    className={`relative border  border-gray-4 rounded-lg  overflow-hidden transition-all duration-300 ${isOpen
                                        ? "bg-[#2B0064] text-white"
                                        : "bg-white border shadow-[1px_2px_4px_0px_rgba(235,239,255,1.00)] border-[#E7E7FB] text-[#2B0064]"
                                        }`}
                                >
                                    <Button
                                        onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                                        classNames={`w-full text-left px-6 pt-3 pb-3  ${isOpen
                                            ? "bg-purple-dark-1 text-white"
                                            : "bg-white border-l-[10px] border-purple-dark-1 text-purple-dark-1"
                                            }`}
                                        label={
                                            <div className="w-full  flex items-center justify-between relative">
                                                <div>
                                                    <h3 className="stn-h3 font-normal">{item.title}</h3>
                                                    <p
                                                        className={`text-base font-normal mt-1 ${isOpen ? "text-gray-5" : "text-black-3-1"
                                                            }`}
                                                    >
                                                        {item.subtitle}
                                                    </p>
                                                </div>

                                                <div className="absolute  right-0">
                                                    {isOpen ? (
                                                        <ChevronUp className="w-7 h-7 rounded-full border border-white stroke-white" />
                                                    ) : (
                                                        <ChevronDown className="w-7 rounded-full h-7 border border-dark-purple-1 stroke-dark-purple-1" />
                                                    )}
                                                </div>
                                            </div>
                                        }
                                    />

                                    <div
                                        className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? "max-h-[500px] py-6 px-6" : "max-h-0"
                                            } bg-white`}
                                    >
                                        {Object.entries(item.content).map(([region, desc]) => (
                                            <div key={region} className="mb-4">
                                                <h4 className="md:text-3xl text-lg  font-normal text-purple-1">
                                                    {region}
                                                </h4>
                                                <hr className="my-3 border-gray-200" />
                                                <p className="text-base md:text-lg text-black-2  leading-relaxed">
                                                    {desc}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* {All other diss cards } */}

            <div className="all-others-components">
                <div ref={sectionRefs[2]}>
                    <div className=" bg-gray-4 stn-pad-x py-3">
                        <h4 className=" px-4 text-lg md:text-4xl font-normal! text-purple-2 text-left border-l-2 border-purple-2">
                            {" "}
                            About Acetoin
                        </h4>
                    </div>
                    <p className="my-6 stn-pad-x text-base md:text-lg text-black-2 leading-relaxed">
                        Acetoin is a faint yellow compound with high solubility in water,
                        and it’s a member of the ketone family. It has a buttery sweet odor
                        and thus is extensively used in the flavors and fragrance sector. In
                        food and flavoring industries, it is produced by the microbial
                        fermentation process to give the food products a creamy, sweet
                        taste. In addition to this, it is also a central component of the
                        pharmaceutical and chemical synthesis sector.
                    </p>

                    <div className="gradient-header-acetoin md:px-12 px-8 md:py-12 py-6">
                        <div className="w-full mx-auto">
                            <h5 className="text-center md:text-3xl text-2xl  font-normal text-purple-2 mb-6">
                                Acetoin Product Detail
                            </h5>
                            <div className="rounded-2xl  md:p-10 p-6  bg-[rgba(255,255,255,0.5)]">
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
                                    <div>
                                        <div className="gradient-header text-white rounded-t-lg py-2 text-center md:text-2xl text-lg  main-lora font-normal">
                                            Hs Code
                                        </div>
                                        <div className="bg-white text-black-1 text-base rounded-b-lg py-5 text-center">
                                            29012400
                                        </div>
                                    </div>
                                    <div>
                                        <div className="gradient-header text-white rounded-t-lg py-2 text-center md:text-2xl text-lg  main-lora font-normal">
                                            Chemical Formula
                                        </div>
                                        <div className="bg-white text-black-1 text-base rounded-b-lg py-5 text-center">
                                            C4H8O2
                                        </div>
                                    </div>
                                    <div>
                                        <div className="gradient-header text-white rounded-t-lg py-2 text-center md:text-2xl text-lg main-lora  font-normal">
                                            Cas Number
                                        </div>
                                        <div className="bg-white text-black-1 text-base rounded-b-lg py-5 text-center">
                                            513-86-0
                                        </div>
                                    </div>
                                    <div>
                                        <div className="gradient-header text-white rounded-t-lg py-2 text-center md:text-2xl text-lg  main-lora font-normal">
                                            Molecular Weight
                                        </div>
                                        <div className="bg-white text-black-1 text-base rounded-b-lg py-5 text-center">
                                            88.104g/mol
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white border  border-gray-4 rounded-md py-4 px-6 mb-4 flex items-center flex-wrap gap-10">
                                    <span className="font-semibold text-lg  block  md:w-[20%]">
                                        Industrial Uses
                                    </span>
                                    <p className="md:text-lg text-base text-black-1 md:w-[70%] mt-1">
                                        Food Flavoring, Microbial Fermentation, Pharmaceuticals,
                                        Fragrance and Perfume industries, Beverage Production
                                    </p>
                                </div>

                                <div className="bg-white border border-gray-4 rounded-md py-4 px-6 flex items-center flex-wrap gap-10">
                                    <span className="font-semibold text-lg  block md:w-[20%]">
                                        Supplier Database
                                    </span>
                                    <p className="md:text-lg text-base text-black-1  md:w-[70%] mt-1">
                                        Sinopec, Braskem, Shell Chemical, CNPC, BASF,
                                        LyondellBasell, Ineos OandP
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 pt-8 space-y-6">
                            <h5 className="md:text-3xl text-2xl font-medium text-purple-1  mb-8">
                                Regions Countries Covered
                            </h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                                {regions.map((region, index) => (
                                    <div
                                        key={index}
                                        className="bg-white-50  rounded-lg  hover:shadow-lg transition-shadow duration-300"
                                    >
                                        <h3 className="text-xl rounded-t-lg  text-center bg-purple-2 text-white p-2 font-medium mb-2">
                                            {region.name}
                                        </h3>
                                        <div className="list-disc py-2 px-4 leading-relaxed text-black-1 space-y-1">
                                            {region.countries.map((country, countryIndex) => (
                                                <span key={countryIndex}>
                                                    {country}
                                                    {countryIndex < region.countries.length - 1 && ", "}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className=" bg-white-50 p-6  rounded-lg  hover:shadow-lg transition-shadow duration-300">
                                <div className="space-y-2">
                                    <p className="flex flex-col sm:flex-row justify-between items-start sm:items-center  pb-4">
                                        <span className="text-black-1 main-lora font-medium text-xl  sm:text-xl mb-2 sm:mb-0 w-full sm:w-3/10">
                                            Currency
                                        </span>
                                        <span className="text-black-2 text-base sm:text-lg  w-full sm:w-7/10">
                                            US$ (Data can also be provided in local currency)
                                        </span>
                                    </p>

                                    <p className="flex flex-col sm:flex-row justify-between items-start sm:items-center  pb-4">
                                        <span className="text-black-1 main-lora font-medium text-xl  sm:text-xl mb-2 sm:mb-0 w-full sm:w-3/10">
                                            Supplier Database availability
                                        </span>
                                        <span className="text-black-2 text-base sm:text-lg  w-full sm:w-7/10">
                                            Yes
                                        </span>
                                    </p>

                                    <p className="flex flex-col sm:flex-row justify-between items-start sm:items-center  pb-4">
                                        <span className="text-black-1 main-lora font-medium text-xl  sm:text-xl mb-2 sm:mb-0 w-full sm:w-3/10">
                                            Customize Scope
                                        </span>
                                        <span className="text-black-2 text-base sm:text-lg  w-full sm:w-7/10">
                                            The report can be customized as per the requirements of
                                            the customer
                                        </span>
                                    </p>

                                    <p className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                                        <span className="text-black-1 main-lora font-medium text-xl  sm:text-xl mb-2 sm:mb-0 w-full sm:w-3/10">
                                            Post-Sale Analyst Support
                                        </span>
                                        <span className="text-black-2 text-base sm:text-lg  w-full sm:w-7/10">
                                            360-degree analyst support after report delivery
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div ref={sectionRefs[3]}>
                    <div className="relative w-full">
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-gradient-to-br from-[#00B3FF80] to-[#006C9900] blur-[71px] z-0" />

                        <div className="pt-6 pb-4 flex bg-dark-purple-1 rounded-b-full justify-center items-center w-full relative z-10">
                            <p className="main-lora stn-h2 text-center text-white font-medium">
                                Our Price Analysis Methodology
                            </p>
                        </div>
                    </div>

                    <div className="w-full flex flex-col stn-pad-x items-center py-[25px] md:py-[50px] justify-center ">
                        <div className="relative w-full h-auto">
                            <Image
                                src="/price-trend-products/our-methodolgy.webp"
                                alt="100% Authentic Report Gauge"
                                width={1200}
                                height={450}
                                layout="responsive"
                                priority
                            />
                        </div>

                        <a
                            href="/procurement-resource-product-coverage"
                            className=" mt-8 md:mt-10 bg-purple-1 text-white relative px-6 py-4  rounded-3xl flex items-center gap-2 hover:bg-purple-2 xl:text-[20px] text-base transition-colors"
                        >
                            View Detail Methodology
                            <ArrowUpRight size={25} />
                        </a>
                    </div>
                </div>

                <div ref={sectionRefs[4]}>
                    <div
                        className={` w-full py-[25px] md:py-[50px] xl:pb-[50px]`}
                        style={{
                            backgroundImage: "url('/price-trend-products/demo.webp')",
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "center",
                            backgroundSize: "cover",
                        }}
                    >
                        <div className="flex mx-auto max-w-7xl 2xl:max-w-7xl px-4 stn-pad-x items-center flex-col md:flex-row gap-12">
                            {/* LEFT SIDE */}
                            <div className="relative w-full md:w-1/2   rounded-xl overflow-hidden min-h-[300px] sm:min-h-[auto] md:min-h-[auto]">
                                <div className="w-full p-3 md:p-4">
                                    <div className="p-3   rounded-md">
                                        <h2 className="stn-h2 text-[#ba99ff] mb-4">
                                            Schedule A Demo
                                        </h2>
                                        <p className="text-[15px] text-white md:text-[17px] 2xl:text-lg leading-relaxed font-light text-justify">
                                            According to Procurement Resource, Acetoin prices will
                                            likely follow feedstock cost trajectories and downstream
                                            industry performance in the coming year. Regional
                                            supply-demand balances will remain crucial determinants,
                                            with potential recovery dependent on improvements in key
                                            end-use sectors.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* RIGHT SIDE */}
                            <div className="w-full md:w-1/2 schedule-demo-price-product rounded-xl p-4 md:p-5 flex flex-col justify-between">
                                <div>
                                    <p className="text-md md:text-xl font-light text-white mb-1">
                                        Our Team will be happy to assist you
                                    </p>
                                    <p className="text-sm text-white font-light opacity-[0.6] mb-6">
                                        We are just a text away
                                    </p>

                                    <form className="space-y-4">
                                        <div className="flex flex-col md:flex-row gap-4">
                                            <div className="w-full md:w-1/2">
                                                <label className="block mb-1 text-white text-base font-light">
                                                    Name
                                                </label>
                                                <input
                                                    type="text"
                                                    placeholder="Full Name"
                                                    className="w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40"
                                                />
                                            </div>
                                            <div className="w-full md:w-1/2">
                                                <label className="block mb-1 text-white text-base font-light">
                                                    Contact Number
                                                </label>
                                                <input
                                                    type="tel"
                                                    placeholder="Mobile"
                                                    className="w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block mb-1 text-white text-base font-light">
                                                E-Mail
                                            </label>
                                            <input
                                                type="email"
                                                placeholder="Business Email Id"
                                                className="w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40"
                                            />
                                        </div>

                                        <div>
                                            <label className="block mb-1 text-white text-base font-light">
                                                Message
                                            </label>
                                            <textarea
                                                placeholder="Mention Your Required Product And Region"
                                                className="w-full text-white font-light px-4 py-2 border border-[#4E4E4E] rounded-md focus:outline-none focus:ring-1 focus:ring-gray-200 placeholder:text-sm placeholder:text-white placeholder:font-light placeholder:opacity-40"
                                            ></textarea>
                                        </div>

                                        <button
                                            type="submit"
                                            className="w-full bg-purple-1 text-white py-3 rounded-md hover:bg-purple-2 transition-all text-center text-base font-normal"
                                        >
                                            Send Message
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* {Still need help section} */}

                    <div className="w-full new-ger rounded-b-lg border-b border-gray-4 py-8 md:py-12 stn-pad-x">
                        <div className="max-w-6xl 2xl:max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                            {/* Left Heading */}
                            <p className="md:text-3xl text-xl  font-semibold text-purple-1 main-inter whitespace-nowrap">
                                Still Need Help ?
                            </p>

                            {/* Contact Cards */}
                            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                                {[
                                    {
                                        region: "Europe & Africa",
                                        phone: "+44 7573 171117",
                                        email: "Sales@prourementresource.com",
                                    },
                                    {
                                        region: "USA & Canada",
                                        phone: "+1 307 363 1045",
                                        email: "Sales@prourementresource.com",
                                    },
                                    {
                                        region: "APAC",
                                        phone: "+91 8850629517",
                                        email: "Sales@prourementresource.com",
                                    },
                                ].map(({ region, phone, email }) => (
                                    <div
                                        key={region}
                                        className="border border-gray-4 bg-white/70 backdrop-blur-[2px] rounded-md px-4 py-3 flex-1 min-w-[220px]"
                                    >
                                        <p className="text-purple-3 font-medium text-lg">
                                            {region}
                                        </p>
                                        <p className="text-purple-3  mt-1 text-base">{phone}</p>
                                        <p className="text-purple-3 text-base mt-1 break-all">
                                            {email}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div ref={sectionRefs[5]}>
                    <div className="main-order-report-sec stn-pad-x  py-10 bg-white">
                        <h2 className="text-purple-1 font-light stn-h2  mb-8">
                            Related Reports
                        </h2>

                        <div className="space-y-6">
                            {/* Card 1 */}
                            <div className="bg-white border border-gray-4 rounded-xl shadow-sm hover:shadow-md transition">
                                <div className="pt-6 pl-6 bg-gradient-to-b from-white to-indigo-50 md:rounded-br-4xl w-full md:max-w-xl">
                                    <h3 className="md:text-2xl font-medium main-inter text-lg text-purple-1 pb-4">
                                        Indium Acetate Production Cost Report 2025
                                    </h3>
                                </div>
                                <div className="px-6 pb-6">
                                    <p className="text-black-1 my-4 text-base leading-relaxed">
                                        Acetoin prices are expected to be influenced by the trends
                                        in feedstock costs and the performance of industries that
                                        utilize this chemical. As market dynamics shift, these
                                        factors will play a crucial role in determining pricing
                                        strategies.
                                    </p>

                                    <div className="flex flex-col justify-end md:flex-row gap-3 mt-4 md:mt-0 shrink-0">
                                        <button className="flex  items-center justify-center px-4 py-2 text-base font-medium border border-purple-1 text-purple-1 rounded-lg hover:bg-purple-2 hover:text-white transition">
                                            <Download className="h-5 w-5 mr-2" />
                                            Download Free Sample
                                        </button>
                                        <button className="bg-purple-1 hover:bg-purple-2 text-white text-base font-medium rounded-lg px-8 py-2 transition">
                                            View More
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Card 2 */}
                            <div className="bg-white border border-gray-4 rounded-xl shadow-sm hover:shadow-md transition">
                                <div className="pt-6 pl-6 bg-gradient-to-b from-white to-indigo-50 md:rounded-br-4xl w-full md:max-w-3xl">
                                    <h3 className="md:text-2xl font-medium main-inter text-lg text-purple-1 pb-4">
                                        Indium Acetate Manufacturing Plant Project Report 2025
                                    </h3>
                                </div>
                                <div className="px-6 pb-6">
                                    <p className="text-black-1 my-4 text-base leading-relaxed">
                                        The pricing of Acetoin is anticipated to align with the
                                        fluctuations in feedstock costs and the overall performance
                                        of related industries. Monitoring these elements will be
                                        essential for understanding future price movements.
                                    </p>

                                    <div className="flex flex-col justify-end md:flex-row gap-3 mt-4 md:mt-0 shrink-0">
                                        <button className="flex  items-center justify-center px-4 py-2 text-base font-medium border border-purple-1 text-purple-1 rounded-lg hover:bg-purple-2 hover:text-white transition">
                                            <Download className="h-5 w-5 mr-2" />
                                            Download Free Sample
                                        </button>
                                        <button className="bg-purple-1 hover:bg-purple-2 text-white text-base font-medium rounded-lg px-8 py-2 transition">
                                            View More
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HistoricalNav;
