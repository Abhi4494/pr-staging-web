'use client';

import React from 'react';

const ProductSearch = () => {
    return (
        <section className='mb-0'>
            <div className="w-full px-4 stn-pad-x py-[25px] md:py-[50px] flex flex-col">
                <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1  mb-6">
                    Check Our Reports - Search by Product
                </h2>

                <div className="w-full max-w-7xl flex items-center 2xl:w-full 2xl:max-w-none  gap-8 flex-wrap md:flex-nowrap">
                    <div className="relative w-full">
                        <input
                            type="text"
                            placeholder="Search for Products"
                            className="w-full px-4 py-4.5 pr-[108px] bg-[#eeeff5de] border border-gray-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        />
                        <button className="absolute top-1/2 right-2 -translate-y-1/2 bg-purple-1 text-white px-8 py-3 rounded-xl hover:bg-purple-2 text-md transition w-[150px]">
                            Search
                        </button>
                    </div>

                    <button className="w-[150px] h-[58px] border border-indigo-400 text-indigo-700 rounded-xl hover:bg-indigo-50 transition text-md ">
                        Contact Us
                    </button>
                </div>
            </div>
        </section>
    );
};

export default ProductSearch;
