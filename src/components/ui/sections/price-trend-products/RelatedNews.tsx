'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const newsItems = [
    {
        id: 1,
        image: '/price-trend-products/assistance-from-experts.webp', // Replace with actual image paths
        title: 'Keep your customers in the loop with live chat\nKeep your customers in the loop with live chat\nKeep your customers in the loop with live chat',
    },
    {
        id: 2,
        image: '/price-trend-products/assured-quality.webp',
        title: 'Keep your customers in the loop with live chat\nKeep your customers in the loop with live chat\nKeep your customers in the loop with live chat',
    },
    {
        id: 3,
        image: '/price-trend-products/client-satisfaction.webp',
        title: 'Keep your customers in the loop with live chat\nKeep your customers in the loop with live chat\nKeep your customers in the loop with live chat',
    },
];

const RelatedNews = () => {
    return (
        <section className="stn-pad-x md:py-14 py-8">
            <div className="flex justify-between items-center mb-4 md:mb-8">
                <h2 className="stn-h2 text-purple-1">Related News</h2>
                <Link
                    href="/news"
                    className="border border-purple-1 text-purple-1 text-base font-medium px-4 py-2 rounded-md hover:bg-purple-2  hover:text-white transition flex items-center gap-1"
                >
                    View All
                    <ArrowUpRight className="w-5 h-5" />
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-2 lg:grid-cols-3 gap-5">
                {newsItems.map((item) => (
                    <div
                        key={item.id}
                        className="rounded-lg bg-gray-1 shadow-sm  p-3 hover:shadow-md transition"
                    >
                        <div className="relative w-full h-48 rounded-md overflow-hidden">
                            <Image
                                src={item.image}
                                alt={`News ${item.id}`}
                                layout="fill"
                                objectFit="cover"
                                className="rounded-md"
                            />
                        </div>
                        <p className="text-base text-purple-1 mt-3 whitespace-pre-line leading-relaxed">
                            {item.title}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default RelatedNews;
