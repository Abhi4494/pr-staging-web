import React, { useState } from 'react';
import { ChevronDown, Calculator, Tag, Lock } from 'lucide-react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';


const CheckoutForm = () => {
    const [planOpen, setPlanOpen] = useState(false);
    const [licenseOpen, setLicenseOpen] = useState(false);
    const [formatOpen, setFormatOpen] = useState(false);

    const [selectedPlan, setSelectedPlan] = useState('Premium');
    const [selectedLicense, setSelectedLicense] = useState('Single User License');
    const [selectedFormat, setSelectedFormat] = useState('Printable Format No');

   const planGradient = selectedPlan === 'Premium'
    ? 'check-bg'
    : selectedPlan === 'Basic'
    ? 'check-bg-normal'
    : selectedPlan === 'Enterprise'
    ? 'check-bg-en'
    : 'bg-gray-200'; // Default color when no selection

    const logos = [
        '/price-trend-products/danfoss.webp',
        '/price-trend-products/ecolab.webp',
        '/price-trend-products/uniliver.webp',
        '/price-trend-products/nestle.webp'
    ];
    const slides = Array.from({ length: 12 }, (_, i) => logos[i % 4]);


    return (
        <section className={`stn-pad-x py-6 md:py-12 mb-0 ${planGradient}`}>
            <div className="bg-white rounded-xl">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 bg-white rounded-xl items-stretch">
                    {/* Left Form */}
                    <div className="col-span-12 md:col-span-5 h-full">
                        <div className="py-6 h-full flex flex-col">
                            <h2 className="text-lg main-inter md:text-xl font-medium mb-2">Enter Details</h2>
                            <form className="flex flex-col border p-4 rounded-md border-gray-4 gap-7">
                                <div>
                                    <label className="block text-black-2 text-base mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        className="px-4 py-2 border rounded-md bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
                                        placeholder="Jack"
                                        defaultValue="Jack"
                                    />
                                </div>
                                <div>
                                    <label className="block text-black-2 text-base mb-1">Email</label>
                                    <input
                                        type="email"
                                        className="px-4 py-2 border rounded-md bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
                                        placeholder="Jack@mail.com"
                                        defaultValue="Jack@mail.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-black-2 text-base mb-1">Phone number</label>
                                    <div className="flex gap-3">
                                        <select className="px-4 py-2 border rounded-md bg-gray-1 border-gray-4 focus:outline-gray-2">
                                            <option>+91</option>
                                        </select>
                                        <input
                                            type="text"
                                            className="border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
                                            placeholder="9999555410"
                                            defaultValue="9999555410"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-black-2 text-base mb-1">Company Name</label>
                                    <input
                                        type="text"
                                        className="border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
                                        placeholder="Imarc"
                                        defaultValue="Imarc"
                                    />
                                </div>
                                <div>
                                    <label className="block text-black-2 text-base mb-1">Enter Captcha</label>
                                    <div className="flex justify-between flex-wrap lg:flex-wrap items-center">
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="text"
                                                value="3 4 0 7"
                                                readOnly
                                                className="px-4 py-2 rounded border border-dotted border-gray-4 bg-white w-24 text-center"
                                            />
                                            <button
                                                type="button"
                                                className="rounded bg-purple-1 text-white px-4 py-2 flex items-center"
                                            >
                                                &#8635;
                                            </button>
                                        </div>

                                        <div className="relative flex bg-gray-1 flex-row items-center gap-2 rounded-md border border-gray-4 mt-3 xl:mt-0 lg:mt-3">
                                            <input
                                                type="text"
                                                value="3 4 0 7"
                                                readOnly
                                                className="w-28 text-center"
                                            />
                                            <div className="text-gray-2">|</div>
                                            <button
                                                type="button"
                                                className="text-blue-1 bg-transparent font-medium px-2 py-2 ml-2 rounded text-base border-r border-gray-4"
                                            >
                                                Verify
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Right Order Summary */}
                    <div className="col-span-12 md:col-span-7 h-full transition-all duration-300 py-6 flex flex-col">
                        <h2 className="text-lg main-inter md:text-xl font-medium mb-2">Order Summary</h2>
                        <div className="flex items-center md:item-start gap-3 rounded-md p-4 border border-gray-4 mb-2">
                            <Image
                                src="/report-sec-img.webp"
                                alt="Book"
                                width={100}
                                height={50}
                                className="rounded mr-3"
                            />
                            <div className="flex-1">
                                <div className="flex items-center flex-col md:flex-row justify-between gap-4 wrap">
                                    <div className="font-medium text-base leading-relaxed">
                                        Isopropyl Alcohol Production from Acetone from Heavy Oils
                                    </div>

                                    {/* Plan Dropdown */}
                                    <div className="relative flex-shrink-0">
                                        <button
                                            onClick={() => setPlanOpen(!planOpen)}
                                            className={`px-3 py-1.5 rounded text-white  border border-gray-4 text-base  flex items-center justify-between w-[120px] ${planGradient}`}
                                        >
                                            <span className={selectedPlan === '' ? '' : 'text-white'}>
                                                {selectedPlan}
                                            </span>
                                            <ChevronDown className="ml-2 w-5 h-5 text-white" />
                                        </button>
                                        {planOpen && (
                                            <div className="absolute right-0 mt-2 w-32 bg-white shadow-lg rounded z-10  border border-gray-4">
                                                {['Basic', 'Premium', 'Enterprise'].map(option => (
                                                    <div
                                                        key={option}
                                                        onClick={() => {
                                                            setSelectedPlan(option);
                                                            setPlanOpen(false);
                                                        }}
                                                        className={`px-4 py-2 hover:bg-gray-1 border-b border-gray-4 cursor-pointer text-sm ${selectedPlan === option ? 'text-purple-1 border-b bg-gray-1' : 'text-black'
                                                            }`}
                                                    >
                                                        {option}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="flex justify-between flex-col md:flex-row items-center my-4 wrap">
                                    <div className="text-base text-black-2">Quantity: 1 user</div>
                                    <div className="mt-2 flex gap-2 items-center">
                                        <span className="text-blue-1 font-normal text-lg">USD 2,699</span>
                                        <span className="line-through text-red text-base">USD 3,200</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-md p-4 border border-gray-4">
                            {/* License Dropdown */}
                            <div className="mb-2">
                                <div className="flex justify-between items-center mb-3">
                                    <button
                                        onClick={() => setLicenseOpen(!licenseOpen)}
                                        className="flex items-center bg-white px-3 py-2 rounded border border-gray-4  text-base min-w-[200px] justify-between"
                                    >
                                        <span className={selectedLicense === '' ? '' : 'text-purple-1'}>
                                            {selectedLicense}
                                        </span>
                                        <ChevronDown className="ml-2 w-4 h-4 text-purple-1" />
                                    </button>
                                    <span className="text-black text-base font-medium">USD 0</span>
                                </div>
                                {licenseOpen && (
                                    <div className="mb-3 border border-gray-4 rounded bg-white shadow-sm">
                                        {['Single User License', 'Multi User License', 'Enterprise'].map(option => (
                                            <div
                                                key={option}
                                                onClick={() => {
                                                    setSelectedLicense(option);
                                                    setLicenseOpen(false);
                                                }}
                                                className={`px-4 py-2 hover:bg-gray-1  border-b border-gray-4  cursor-pointer text-sm ${selectedLicense === option ? 'text-purple-1 border-b bg-gray-1 ' : 'text-black '
                                                    }`}
                                            >
                                                {option}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Print Format Dropdown */}
                                <div className="flex justify-between items-center">
                                    <button
                                        onClick={() => setFormatOpen(!formatOpen)}
                                        className="flex items-center bg-white px-3 py-2 rounded border border-gray-4  text-base  min-w-[200px] justify-between"
                                    >
                                        <span className={selectedFormat === '' ? '' : 'text-purple-1'}>
                                            {selectedFormat}
                                        </span>
                                        <ChevronDown className="ml-2 w-4 h-4 text-purple-1" />
                                    </button>
                                    <span className="text-black text-base font-medium">USD 0</span>
                                </div>
                                {formatOpen && (
                                    <div className="mb-3 border border-gray-4 rounded bg-white  shadow-sm mt-2">
                                        {['Printable Format No', 'Printable Format Yes'].map(option => (
                                            <div
                                                key={option}
                                                onClick={() => {
                                                    setSelectedFormat(option);
                                                    setFormatOpen(false);
                                                }}
                                                className={`px-4 py-2 hover:bg-gray-1  border-b border-gray-4  cursor-pointer text-sm ${selectedFormat === option ? 'text-purple-1 border-b bg-gray-1 ' : 'text-black'
                                                    }`}
                                            >
                                                {option}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="border-b border-gray-2 my-3"></div>

                            {/* Subtotal and Special Discount */}
                            <div className="flex justify-between items-center mt-3 text-black  text-base">
                                <div className="flex items-center gap-2">
                                    <Calculator className="h-5 w-5 text-black-2" />
                                    <span className="text-black-2 font-medium text-base">Subtotal</span>
                                </div>
                                <span className="font-medium">USD 2,898</span>
                            </div>
                            <div className="flex justify-between items-center mb-3 mt-2">
                                <div className="flex items-center gap-2">
                                    <Tag className="h-5 w-5 text-green-2" />
                                    <span className="text-green-2 font-medium">Special Discount</span>
                                </div>
                                <span className="text-green-2 font-medium">USD 900</span>
                            </div>

                            <div className="border-b border-gray-2 my-3"></div>

                            {/* Final Price and Proceed */}
                            <div className="mt-3 flex justify-between items-center text-lg font-semibold">
                                <span>Final Price</span>
                                <span className="text-2xl text-black font-semibold">USD 2,000</span>
                            </div>
                            <button className="w-full mt-4 py-3 bg-purple-3 hover:bg-purple-4 text-white rounded-md text-lg font-normal flex items-center justify-center gap-2 transition">
                                <Lock className="w-4 h-4"/>
                                Proceed
                            </button>
                        </div>
                    </div>
                </div>

                <div className="px-6 py-6">
                    <div className="mb-3 text-lg md:text-xl font-medium">Trusted By Clients</div>
                    <Swiper
                        modules={[Autoplay]}
                        autoplay={{ delay: 1200, disableOnInteraction: false }}
                        loop
                        slidesPerView={2}
                        spaceBetween={12}
                        breakpoints={{
                            640: { slidesPerView: 6 },
                            1024: { slidesPerView: 10 }
                        }}
                        className="w-full"
                    >
                        {slides.map((src, idx) => (
                            <SwiperSlide key={idx}>
                                <div className="rounded-xl flex items-center justify-center h-20 w-full  transition hover:scale-105">
                                    <Image
                                        src={src}
                                        alt={`Client logo ${idx + 1}`}
                                        width={130}
                                        height={64}
                                        className="object-contain"
                                        priority
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

export default CheckoutForm;
