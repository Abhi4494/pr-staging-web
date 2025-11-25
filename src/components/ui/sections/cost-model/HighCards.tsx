import React from 'react'
import Image from 'next/image'

const featuresLeft = [
    { title: 'Export Multiple Products', desc: 'Standardised format and size variants' },
    { title: 'Export Multiple Products', desc: 'Standardised format and size variants' },
    { title: 'Export Multiple Products', desc: 'Standardised format and size variants' }
];
const featuresRight = [
    { title: 'Export Multiple Products', desc: 'Standardised format and size variants' },
    { title: 'Export Multiple Products', desc: 'Standardised format and size variants' },
    { title: 'Export Multiple Products', desc: 'Standardised format and size variants' }
];
const featuresBottom = [
    { title: 'Editable Stimulator', desc: 'Standardised format and size variants' },
    { title: 'Refresh', desc: 'Standardised format and size variants' }
];

const HighCards = () => (
    <section className="w-full  cost-tr-new py-8 px-5  md:px-20 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 md:gap-5 relative">
            {/* Left Side */}
            <div className="flex flex-col gap-5 justify-center md:col-span-2 col-span-1 lg:col-span-4">
                {featuresLeft.map((f, i) => (
                    <div key={i} className="bg-white backdrop-blur  border border-gray-4   rounded-xl shadow-md px-5 py-4">
                        <div className="font-semibold text-lg md:text-xl text-purple-3 mb-1">{f.title}</div>
                        <div className="text-base font-medium text-black-1">{f.desc}</div>
                    </div>
                ))}
            </div>

            {/* Center Card */}
            <div className="col-span-1 lg:col-span-4 flex items-center justify-center order-first lg:order-none min-w-0">
                <div className="relative w-full max-w-[380px] h-full mx-auto flex flex-row justify-center items-center new-cost-mid shadow-2xl overflow-hidden px-6 py-10 text-white">
                    <div className="text-2xl md:text-4xl font-medium whitespace-pre-line leading-tight mb-7">Highlights of Our {'\n'} Feature</div>
                    {/* Image Icon Placeholder */}
                    <div className="mx-auto ">
                        <Image
                            src="/cost-model/cube.webp"
                            alt="Feature Icon"
                            width={200}
                            height={200}
                            className="object-contain w-full h-full"
                            priority
                        />
                    </div>
                </div>
            </div>

            {/* Right Side */}
            <div className="flex flex-col gap-5 justify-center col-span-1 lg:col-span-4">
                {featuresRight.map((f, i) => (
                    <div key={i} className="bg-white backdrop-blur  border border-gray-4  rounded-xl shadow-md px-5 py-4">
                        <div className="font-semibold text-lg md:text-xl text-purple-3 mb-1">{f.title}</div>
                        <div className="text-base font-medium text-black-1">{f.desc}</div>
                    </div>
                ))}
            </div>
        </div>

        <div className="md:my-6 my-4 w-full  mx-auto">
            <Image
                src="/cost-model/dash.webp"
                alt="Dashboard Image"
                width={1297}
                height={248}
                className="object-cover w-full  h-full"
                priority
            /> 
        </div>

        {/* Bottom Row (on wide screens) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-7 w-full">
             {featuresBottom.map((f, i) => (
                    <div key={i} className="bg-white backdrop-blur  border border-gray-4  rounded-xl shadow-md px-5 py-4">
                        <div className="font-semibold text-lg md:text-xl text-purple-3 mb-1">{f.title}</div>
                        <div className="text-base font-medium text-black-1">{f.desc}</div>
                    </div>
                ))}
        </div>
    </section>
);

export default HighCards;
