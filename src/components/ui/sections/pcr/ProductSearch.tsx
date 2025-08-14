'use client';

import Link from 'next/link';
import React from 'react';

const ProductSearch = () => {
    return (
        <section className='mb-0'>
            <div className="w-full px-4 stn-pad-x py-[25px] md:py-[50px] flex flex-col">
                <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1  mb-6">
                    Check Our Reports - Search by Product
                </h2>

                <div className="w-full max-w-8xl flex items-center 2xl:w-full 2xl:max-w-none  gap-8 flex-wrap sm:flex-nowrap">
                    <div className="relative w-full px-3 py-2 flex gap-2 bg-[#eeeff5de] border border-gray-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500">
                        <input
                            type="text"
                            placeholder="Search for Products"
                            className="w-full outline-none pr-4"
                        />
                        <button className="bg-purple-1 text-white px-8 py-3 rounded-xl hover:bg-purple-2 transition md:w-[150px]">
                            Search
                        </button>
                    </div>

                    <Link href={"/industrial-products-covered"} className="flex items-center justify-center w-full sm:w-[250px] h-[58px] border border-indigo-400 text-indigo-700 rounded-xl hover:bg-indigo-50 transition">
                        View All Reports
                    </Link>
                    {/* <button className="w-[150px] h-[58px] border border-indigo-400 text-indigo-700 rounded-xl hover:bg-indigo-50 transition text-md ">
                        Contact Us
                    </button> */}
                </div>
            </div>
        </section>
    );
};

export default ProductSearch;
