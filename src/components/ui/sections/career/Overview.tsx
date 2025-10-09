import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, X } from "lucide-react";

const Overview = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    return (
        <section className="stn-pad-x py-[25px] md:py-[50px] max-w-6xl mx-auto">
            {/* for mobile view */}
            <div className="mobile-view-only mb-10 xl:hidden block">
                <div className="relative flex flex-col  md:items-center gap-6">
                    <div className="w-full">
                        <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-3">
                            Overview
                        </h2>
                        <p className="text-black-1 text-base leading-relaxed text-justify  mb-2">
                            Discover the possibilities and opportunities that our cohesive work environment will offer you,
                            where personal development and career growth are just not merely encouraged but celebrated.
                        </p>
                    </div>
                    {/* Main image with blue overlay for desktop */}
                    <div className="mx-auto w-full h-[200px] md:h-[400px] rounded-2xl z-10 relative mb-4 md:mb-0 flex-shrink-0">
                        <Image
                            src="/career/side.webp"
                            alt="Rapid Growth"
                            fill
                            className="object-cover w-full h-full"
                            priority
                        />

                        {/* Section title */}

                    </div>

                    {/* Floating card, overlays desktop, below image on mobile */}
                    <div className=" bg-white rounded-2xl shadow-lg p-6 md:p-8  w-full">
                        <h3 className=" text-2xl md:text-3xl font-medium mb-3 text-black-1">
                            Our Rapid Growth and Team Expansion
                        </h3>
                        <p className="text-black-1 leading-relaxed text-justify text-base  mb-6">
                            Having over 380 members today from just 112 in 2020, we witness a 50% annual growth,
                            showcasing our diverse community and team achievements in a dynamic environment.
                        </p>
                        <Link
                            href="/careers"
                            className="inline-flex items-center gap-1 text-purple-1 group hover:underline text-base md:text-lg"
                        >
                            Get To Know Us
                            <span className="transition-transform bg-purple-1 px-0.5 py-0.5 rounded-xs text-white  duration-300 group-hover:translate-x-1.5">
                                <ChevronRight size={20} />
                            </span>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="overview-container space-y-10 lg:space-y-28" id="overview">
                {/* Card + Image block */}
                <div className="relative flex flex-col md:flex-row-reverse md:items-center gap-6 d-none xl:block">
                    {/* Main image with blue overlay for desktop */}
                    <div className="mx-auto w-full h-[320px] md:h-[600px] rounded-2xl z-10 relative mb-4 md:mb-0 flex-shrink-0">
                        <Image
                            src="/career/side.webp"
                            alt="Rapid Growth"
                            fill
                            className="w-full h-full"
                            priority
                        />

                        {/* Section title */}
                        <div className="max-w-xl">
                            <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-3">
                                Overview
                            </h2>
                            <p className="text-black-1 text-base text-justify mb-7 max-w-3xl">
                                Discover the possibilities and opportunities that our cohesive work environment will offer you,
                                where personal development and career growth are just not merely encouraged but celebrated.
                            </p>
                        </div>

                        {/* Floating card, overlays desktop, below image on mobile */}
                        <div className="absolute left-16 top-60 z-20 bg-white rounded-2xl shadow-lg p-6 md:p-8 md:-ml-24 md:my-auto w-full md:w-[50%]">
                            <h3 className="font-serif text-2xl md:text-3xl font-medium mb-3 text-black-1">
                                Our Rapid Growth and Team Expansion
                            </h3>
                            <p className="text-black-1 leading-relaxed text-justify text-base  mb-6">
                                Having over 380 members today from just 112 in 2020, we witness a 50% annual growth,
                                showcasing our diverse community and team achievements in a dynamic environment.
                            </p>
                            <Link
                                href="/careers"
                                className="link-custom"
                            >
                                Get To Know Us
                                <span className="link-custom-span">
                                    <ChevronRight size={20} />
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="leadership-section" id="leadership">
                    <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-3">
                        Leadership
                    </h2>
                    <p className="text-black-1 text-base md:text-lg  mb-8 leading-relaxed text-justify">
                        Professionals with years of expertise and innovative minds committed at guiding clients through the evolving market research environment.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        {/* Image Block */}
                        <div className="col-span-1 overflow-hidden">
                            <Image
                                src="/career/right.webp"
                                alt="Leadership"
                                width={600}
                                height={370}
                                className="object-cover w-full h-full"
                                priority
                            />
                        </div>
                        {/* Text Block */}
                        <div className="col-span-1 flex flex-col justify-center h-full">
                            <h3 className="text-2xl md:text-3xl font-medium mb-4 text-black-1">
                                Developing a Force That is Reckoned With
                            </h3>
                            <p className="text-black-1 text-base  text-justify mb-7">
                                With the help of dedicated leaders, driving our company becomes easy along with fostering a friendly working environment and inspiring the team members to deliver unmatched market research solutions.
                            </p>
                            <button
                                onClick={openModal}
                                className="link-custom flex items-center gap-1"
                            >
                                Letter From CEO
                                <span className="link-custom-span">
                                    <ChevronRight size={20} />
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

             {/* ====modal === */}

            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white  max-w-4xl relative">
                        {/* Modal Header */}
                        <div className="p-3 md:p-5  pb-3 xl:sticky xl:top-0 bg-cover bg-center text-white"
                            style={{ backgroundImage: 'url("career/ceo-banner.webp")' }}
                        >
                            <div className="flex flex-col justify-between md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-4 mb-4">
                                <h4 className="md:text-4xl text-xl font-medium">Letter From Our CEO</h4>


                                <button
                                    onClick={closeModal}
                                    className="text-lg text-white flex justify-center items-center h-[30px] w-[30px] border border-white   hover:bg-purple-1 hover:border hover:border-transparent rounded-full"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-4">
                                <p className="text-base mb-4">
                                    A Decade of Innovation and Excellence: Celebrating the Journey and Envisioning the Future
                                </p>
                            </div>

                            <div className="flex space-x-4 mt-4 md:mt-0">
                                <Link href="https://www.facebook.com" passHref>
                                    <Image
                                        src="/career/facebook.webp" // Replace with your image path
                                        alt="Facebook"
                                        width={38}
                                        height={38}
                                        className="cursor-pointer"
                                    />
                                </Link>
                                <Link href="https://www.instagram.com" passHref>
                                    <Image
                                        src="/career/ig.webp" // Replace with your image path
                                        alt="Instagram"
                                        width={38}
                                        height={38}
                                        className="cursor-pointer"
                                    />
                                </Link>
                                <Link href="https://www.linkedin.com" passHref>
                                    <Image
                                        src="/career/linkdin.webp" // Replace with your image path
                                        alt="LinkedIn"
                                        width={38}
                                        height={38}
                                        className="cursor-pointer"
                                    />
                                </Link>
                                <Link href="https://www.youtube.com" passHref>
                                    <Image
                                        src="/career/youtube.webp" // Replace with your image path
                                        alt="YouTube"
                                        width={38}
                                        height={38}
                                        className="cursor-pointer"
                                    />
                                </Link>
                            </div>




                        </div>

                        {/* Modal Body */}
                        <div className="modal-body p-3 md:pr-5 md:pl-5 md:pt-[40px] md:pb-[40px] overflow-y-auto max-h-[400px]">
                            <span className="block text-purple-1 text-xl md:text-2xl main-lora font-medium mb-3">
                                Dear Valued Partners and Customers,
                            </span>
                            <p className="text-black-1 text-lg leading-relaxed text-justify xl:mb-8 mb-4">
                                As I look back on the past decade of Clalight Corporation&apos;s remarkable journey, I am filled with a lot of pride and gratitude for all the trust you have placed on us. From our small beginning as a small startup to becoming a global leader in the market research industry, our trajectory has been exceptional. Today, I am excited to share not just our achievements but also our vision for a future that holds even greater promise.
                            </p>
                            <span className="block text-purple-1 text-xl md:text-2xl main-lora font-medium mb-3">
                                Our relentless pursuit of innovation has enabled us to develop cutting-edge solutions that cater to the evolving needs of our clients.
                            </span>
                            <p className="text-black-1 text-lg leading-relaxed text-justify xl:mb-8 mb-4">
                                We have expanded our services to include advanced analytics, which empower businesses to make data-driven decisions that drive success.
                            </p>
                            <span className="block text-purple-1 text-xl md:text-2xl main-lora font-medium  mb-3">
                                Looking ahead, we are committed to sustainability and ethical practices in all our operations.
                            </span>
                            <p className="text-black-1 text-lg leading-relaxed text-justify xl:mb-8 xl:mb-8 mb-4">
                                We believe that our responsibility extends beyond profit; we strive to make a positive impact on the communities we serve.
                            </p>
                            <span className="block text-purple-1 text-xl md:text-2xl main-lora font-medium  mb-3">
                                Our team, comprised of passionate and talented individuals, continues to grow, bringing diverse perspectives and expertise.
                            </span>
                            <p className="text-black-1 text-lg leading-relaxed text-justify xl:mb-8 mb-4">
                                Together, we are not just keeping pace with industry trends but setting them.
                            </p>
                            <span className="block text-purple-1 text-xl md:text-2xl main-lora font-medium  mb-3">
                                We invite you to join us on this exciting journey as we explore new horizons and navigate the future together.
                            </span>
                            <p className="text-black-1 text-lg leading-relaxed text-justify xl:mb-8 mb-4">
                                Your continued support and collaboration are invaluable to us, and we are eager to forge ahead as partners in innovation.
                            </p>
                            <span className="block text-purple-1 text-xl md:text-2xl main-lora font-medium mb-3">
                                Thank you for being part of our story,
                            </span>
                            <p className="text-black-1 text-lg leading-relaxed text-justify  xl:mb-6 mb-4">
                                and we look forward to achieving new milestones together as we embrace the future with optimism and determination.
                            </p>

                            <span className="block border-t border-gray-5 xl:mb-6 mb-4"></span>


                            <div className="flex justify-between items-center wrap">
                                <div>
                                    <span className="block text-purple-1  text-xl md:text-2xl main-lora font-semibold mb-3 mt-3">
                                        Vishal Ranjan
                                    </span>
                                    <span className="block text-black font-medium mb-3">
                                        CEO & Founder | First Analyst
                                    </span>
                                    <span className="block text-black font-medium mb-3">
                                        Clalight Corporation
                                    </span>
                                </div>

                                <div className="max-w-[200px]">
                                    <Image
                                        src="/career/vishal-sign-b&w.png"
                                        alt="sign"
                                        width={641}   // Specify the width
                                        height={351}  // Specify the height
                                        className="w-full h-auto"
                                        priority

                                    />
                                </div>
                            </div>


                        </div>

                        {/* Modal Footer */}
                        <div className="flex p-3 md:p-5  justify-end  pt-3">
                            <button
                                onClick={closeModal}
                                className="px-4 py-2 bg-purple-1 text-white rounded-lg hover:bg-purple-2 transition"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}


        </section>
    );
};

export default Overview;
