import React from 'react'
import Image from 'next/image'
import { Zap, Check } from 'lucide-react'

const CostDashboard = () => {
    return (
        <section className="md:pl-9 pt-10 md:pt-16">
            <div className="w-full  mx-auto grid grid-cols-1 lg:grid-cols-12 gap-2 md:gap-0 items-center">
                {/* Left: Features/Uses (4 columns on lg+) */}
                <div className="col-span-12 lg:col-span-5">
                    <div className="bg-white rounded-2xl border border-gray-4  p-4 md:p-6 flex flex-col h-full">
                        <div className="flex flex-col items-start">
                            <div className="p-2 mb-2.5 flex items-center justify-center cost-bg-new rounded-full">
                                <div className="w-8 h-8  flex items-center justify-center cost-bg rounded-full">
                                    <Zap className="w-5 h-5  text-purple-1" strokeWidth={2.2} />
                                </div>
                            </div>

                            <span className="mb-1 text-xl md:text-3xl font-semibold text-black-1">Uses Of Our Dashboard</span>
                        </div>
                        <ul className="mt-2 space-y-4">
                            {[
                                'Keep your customers in the loop with live chat',
                                'Embed help articles right on your website',
                                'Customers never have to leave the page',
                                'Users enjoy a seamless shopping experience.',
                                'Enhanced navigation keeps customers engaged.',
                                'Quick access to support improves satisfaction.'
                            ].map((text, i) => (
                                <li key={i} className="flex items-start gap-2">
                                    <Check className="mt-0.5 cost-bg p-1 rounded-full flex items-center justify-center text-purple-1 w-6 h-6 flex-shrink-0" />
                                    <span className="text-black-2 text-base">{text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                {/* Right: Dashboard Image (8 columns on lg+) */}
                <div className="col-span-12 lg:col-span-7">
                    <div className="rounded-2xl overflow-hidden">
                        <Image
                            src="/cost-model/side-new.webp"
                            alt="Dashboard Example"
                            width={755}
                            height={554}
                            className="object-cover w-full h-auto"
                            unoptimized={true}
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CostDashboard;