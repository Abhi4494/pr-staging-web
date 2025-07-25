'use client';
import { useRef, useState } from 'react';
import Button from '../../common/Button';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const HistoricalNav = () => {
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
        sectionRefs[id]?.current?.scrollIntoView({ behavior: 'smooth' });
    };
    const tabs = [
        { id: 1, label: 'Historical Price Trends' },
        { id: 2, label: 'Product Overview' },
        { id: 3, label: 'Methodology' },
        { id: 4, label: 'Schedule a demo' },
        { id: 5, label: 'Other Reports' },
    ];

    return (
        <section className="w-full  pb-10 ">
            <div className="max-w-full bg-white shadow-[0px_4px_18.399999618530273px_0px_rgba(190,190,190,1.00)] sticky top-0 z-20 stn-pad-x">
                <ul className="flex  flex-nowrap text-center justify-between items-center gap-4 overflow-x-auto pt-8 pb-4">
                    {tabs.map((tab) => {
                        const isActive = activeTab === tab.id;
                        const isSchedule = tab.label === 'Schedule a demo';

                        return (
                            <li key={tab.id} className="shrink-0 min-w-[100px] md:min-w-[230px]">
                                <Button
                                    onClick={() => handleScroll(tab.id)}
                                    label={
                                        <span
                                            className={`inline-block relative ${isSchedule
                                                ? 'pb-0 text-white'
                                                : isActive
                                                    ? 'pb-1  text-transparent bg-clip-text bg-purple-2'
                                                    : 'pb-1 text-black'
                                                }`}
                                        >
                                            {tab.label}
                                            {!isSchedule && isActive && (
                                                <span className="absolute  bottom-0 left-0 w-full h-[3px] gradient-border gradient-border-active rounded-lg" />
                                            )}
                                        </span>
                                    }
                                    classNames={`md:text-lg text-base text-center py-2 rounded-full ${isSchedule
                                        ? 'px-4 p-0 border-none bg-gradient-to-r from-[#4908D9] to-[#FF6A2E] '
                                        : 'bg-transparent'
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
                                title: 'Acetoin Price Trend',
                                subtitle: 'for the Second Half of 2023',
                                content: {
                                    Asia:
                                        'European acetoin markets showed a predominantly bearish trend throughout 2024. Q1 saw price increases driven by demand from solvents and cosmetics industries, with pressure from rising feedstock costs. By Q2, the market reversed as oversupply emerged alongside abundant propylene availability. The third quarter brought temporary relief in some countries, though plant shutdowns at CEPSA and Seqens Group and port worker strikes created disruptions. Q4 remained under pressure from persistent oversupply and reduced demand from key sectors.',
                                    Europe: '',
                                },
                            },
                            {
                                title: 'Propylene Glycol Insights',
                                subtitle: 'for the First Half of 2024',
                                content: {
                                    Asia: 'Content for Propylene Glycol - Asia.',
                                    Europe: 'Content for Propylene Glycol - Europe.',
                                },
                            },
                            {
                                title: 'Solvent Market Summary',
                                subtitle: 'Outlook and Demand Factors',
                                content: {
                                    Asia: 'Content for Solvent Market - Asia.',
                                    Europe: 'Content for Solvent Market - Europe.',
                                },
                            },
                        ].map((item, idx) => {
                            const isOpen = openIndex === idx;

                            return (
                                <div
                                    key={idx}
                                    className={`relative border  border-gray-4 rounded-lg  overflow-hidden transition-all duration-300 ${isOpen
                                        ? 'bg-[#2B0064] text-white'
                                        : 'bg-white border shadow-[1px_2px_4px_0px_rgba(235,239,255,1.00)] border-[#E7E7FB] text-[#2B0064]'
                                        }`}
                                >
                                    <Button
                                        onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                                        classNames={`w-full text-left px-6 pt-3 pb-3 pr-12 ${isOpen
                                            ? 'bg-purple-dark-1 text-white'
                                            : 'bg-white border-l-[10px] border-purple-dark-1 text-purple-dark-1'
                                            }`}
                                        label={
                                            <div className="w-full  flex items-center justify-between relative">
                                                <div>
                                                    <h3 className="stn-h3 font-normal">{item.title}</h3>
                                                    <p
                                                        className={`text-base font-normal mt-1 ${isOpen ? 'text-gray-5' : 'text-black-3-1'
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
                                        className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-[500px] py-6 px-6' : 'max-h-0'
                                            } bg-white`}
                                    >
                                        {Object.entries(item.content).map(([region, desc]) => (
                                            <div key={region} className="mb-4">
                                                <h4 className="md:text-3xl text-lg  font-normal text-purple-1">{region}</h4>
                                                <hr className="my-3 border-gray-200" />
                                                <p className="text-base md:text-lg text-black-2  leading-relaxed">{desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div ref={sectionRefs[2]}>
                    <div className=" bg-gray-4 stn-pad-x py-3">
                        <h4 className=" px-4 text-lg md:text-4xl font-normal! text-purple-2 text-left border-l-2 border-purple-2"> Report Details</h4>


                    </div>
                    <p className="my-4 stn-pad-x text-base md:text-lg text-black-2 leading-relaxed">Acetoin is a faint yellow compound with high solubility in water, and it’s a member of the ketone family. It has a buttery sweet odor and thus is extensively used in the flavors and fragrance sector. In food and flavoring industries, it is produced by the microbial fermentation process to give the food products a creamy, sweet taste. In addition to this, it is also a central component of the pharmaceutical and chemical synthesis sector.</p>
                </div>

                <div ref={sectionRefs[3]}>
                 
                </div>

                <div ref={sectionRefs[4]}>
                  
                </div>

                <div ref={sectionRefs[5]}>
                   
                </div>
            </div>
        </section>
    );
};
