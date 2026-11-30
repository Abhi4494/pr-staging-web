import React from 'react'
import Image from 'next/image'
import Link from 'next/link';
import { Clock, Share2 } from 'lucide-react';
import NewsList from '../news-article-listings/NewsList';

const comments = [
    {
        title: 'Gold prices have been recently rising amid slipping dollar value and global market instability.',
        description: 'Steadily due to increased demand from investors, who are now seeking gold as a safe investment during uncertain times in the market. Several factors, such as economic instability, global conflicts (including the',
        date: 'Sep 15, 2024',
        imageUrl: '/news-article/gold.webp',
        link: '/gold-prices/sep-15-2024'
    },
    {
        title: 'Ukraine crisis), and inflation concerns, have pushed investors towards gold.',
        description: 'Additionally, central banks have been increasing their gold reserves, further driving up prices and creating a stronger market for this precious metal.',
        date: 'Sep 15, 2024',
        imageUrl: '/news-article/gold.webp',
        link: '/gold-prices/sep-15-2024'
    },
    {
        title: 'With geopolitical tensions rising globally, the demand for safe-haven assets continues to surge.',
        description: 'Moreover, advancements in technology are enhancing gold extraction methods, potentially increasing supply.',
        date: 'Sep 15, 2024',
        imageUrl: '/news-article/gold.webp',
        link: '/gold-prices/sep-15-2024'
    },
    {
        title: 'Renewed interest in gold-backed cryptocurrencies is attracting a younger investor demographic.',
        description: 'This trend may alter traditional investment strategies as digital assets gain popularity.',
        date: 'Sep 15, 2024',
        imageUrl: '/news-article/gold.webp',
        link: '/gold-prices/sep-15-2024'
    },
    {
        title: 'Environmental concerns over mining practices are prompting discussions on sustainable gold sourcing.',
        description: 'Investors are increasingly looking for ethical options that align with their values.',
        date: 'Sep 15, 2024',
        imageUrl: '/news-article/gold.webp',
        link: '/gold-prices/sep-15-2024'
    },
    {
        title: 'Inflation rates are projected to remain high, making gold an attractive hedge against currency devaluation.',
        description: 'Experts predict a continued upward trajectory for gold prices in the upcoming quarters.',
        date: 'Sep 15, 2024',
        imageUrl: '/news-article/gold.webp',
        link: '/gold-prices/sep-15-2024'
    },
    {
        title: 'The impact of global supply chain disruptions on gold availability is raising questions among traders.',
        description: 'Market analysts are keeping a close watch on how these disruptions could affect pricing and distribution.',
        date: 'Sep 15, 2024',
        imageUrl: '/news-article/gold.webp',
        link: '/gold-prices/sep-15-2024'
    }
]

const GoldHashListings = () => {
    return (
        <section className="stn-pad-x py-[25px] md:py-[40px] ">
            <div className="space-y-4 mb-4">
                <h2 className="stn-h2 lg:mb-6 mb-4 text-purple-1">#Gold</h2>
                {comments.map((comment, index) => (
                    <div key={index} className="w-full p-4 bg-gray-1 border border-gray-4">
                        <div className="flex flex-col md:flex-row items-center md:space-x-4">
                            {/* Image section */}
                            <div className="flex-shrink-0 mb-4 md:mb-0">
                                <Image
                                    src={comment.imageUrl}
                                    alt="Gold Bars"
                                    width={165}
                                    height={165}
                                    className="overflow-hidden object-cover"
                                />
                            </div>

                            {/* Text section */}
                            <div className="w-full">
                                <Link href={comment.link}>

                                    <h3 className="lg:text-2xl text-purple-3 font-semibold text-xl leading-snug  hover:underline cursor-pointer">
                                        {comment.title}
                                    </h3>

                                </Link>
                                <p className="text-black-2 lg:text-lg text-base leading-relaxed  font-normal mt-2">
                                    {comment.description}
                                </p>
                                <div className="flex items-center lg:justify-end space-x-2 text-sm text-black-2 mt-2">
                                    <Clock size={16} /> <span>{comment.date}</span>
                                    <Share2 size={16} />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <NewsList />
        </section>
    );
};

export default GoldHashListings