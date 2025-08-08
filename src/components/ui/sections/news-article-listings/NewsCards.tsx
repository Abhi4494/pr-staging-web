"use client";

import React from 'react';
import Image from "next/image";
import Link from 'next/link';
import { Clock,  Share2 } from "lucide-react";


const posts = [
    {
        date: 'Sep 13, 2024',
        image: "/news-article/card-1.webp",
        title: 'Indian Government Tightens Sugar Sector Rules with Revised Control Order for Transparency',
        description: 'The Stopping Home Office Work’s Unproductive Problems (SHOW UP, get it?) Act of 2023 passed the Republican-majority US House of Representatives...',
        slug: 'sugar-sector-rules-update'
    },
    {
        date: 'Sep 13, 2024',
        image: "/news-article/card-2.webp",
        title: 'Tech Giants Announce Major Investments in Renewable Energy Initiatives',
        description: 'The Stopping Home Office Work’s Unproductive Problems (SHOW UP, get it?) Act of 2023 passed the Republican-majority US House of Representatives...',
        slug: 'sugar-sector-rules-update'
    },
    {
        date: 'Sep 13, 2024',
        image: "/news-article/card-3.webp",
        title: 'Global Coffee Prices Surge as Brazil Faces Production Challenges',
        description: 'The Stopping Home Office Work’s Unproductive Problems (SHOW UP, get it?) Act of 2023 passed the Republican-majority US House of Representatives...',
        slug: 'sugar-sector-rules-update'
    },
    // Add 3 more cards here when ready

];

const NewsCards = () => {

    return (
        <div className="w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {posts.map((post, index) => (
                    <div
                        key={index}
                        className="rounded-lg shadow-sm border bg-white overflow-hidden relative flex flex-col p-4"
                    >
                        {/* Date badge */}
                        <div className="absolute top-8 left-6 bg-black/50 text-white text-sm px-2 py-1 rounded-md z-10">
                            <div className="flex gap-2 items-center">
                                <Clock className="w-4 h-4 text-white" />
                                {post.date}
                            </div>
                        </div>

                        {/* Image */}
                        <Image
                            src={post.image}
                            alt={post.title}
                            width={400}
                            height={260}
                            className="w-full h-60 object-cover pb-3 rounded-t-lg overflow-hidden"
                        />

                        {/* Content */}
                        <div className="flex flex-col flex-grow">
                            <div className="text-gray-6  text-sm flex items-center gap-2 mb-2">
                                <Share2 size={16} />
                                <span>Share</span>
                            </div>

                            <div className='border-b border-gray-2 pt-1.5 mb-1.5'> </div>

                            <Link href={`/blog/${post.slug}`}>
                                <h3 className="lg:text-xl text-purple-3 font-semibold text-lg leading-snug mb-2 hover:underline cursor-pointer">
                                    {post.title}
                                </h3>
                            </Link>

                            <p className="text-black-2 text-base leading-relaxed line-clamp-3">
                                {post.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NewsCards;
