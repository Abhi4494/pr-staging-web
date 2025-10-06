import React, { useState } from "react";
import { ChevronDown, Globe, ArrowDown } from "lucide-react";
import Link from "next/link";
import JobCards from "./JobCards";

const filters = [
    { label: "Industry", icon: <Globe size={20} className="mr-2" /> },
    { label: "Department", icon: <Globe size={20} className="mr-2" /> },
    { label: "Roles", icon: null },
    { label: "Location", icon: null },
];

type DummyModalProps = {
    open: boolean;
    onClose: () => void;
    title: string;
};



const DummyModal = ({ open, onClose, title }: DummyModalProps) => {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-40 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="bg-white rounded-xl shadow-lg w-full max-w-md mx-4 p-6 relative">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 text-black-1 hover:text-black-2 text-xl font-bold"
                >
                    ×
                </button>
                <h4 className="text-xl font-semibold mb-2">{title} Filter Modal</h4>
                <p className="mb-4">This is a dummy popup for the {title} filter. Add your filter content here.</p>
                <button
                    onClick={onClose}
                    className="bg-purple-1 text-white px-5 py-2 rounded hover:bg-purple-2"
                >
                    Close
                </button>
            </div>
        </div>
    );
};

const Jobfilter = () => {
    const [modal, setModal] = useState({ open: false, title: "" });

    const openModal = (title: string) =>
        setModal({ open: true, title });

    const closeModal = () =>
        setModal({ open: false, title: "" });

    return (
        <section className="main-job-portal">

            {/* =========Job Filter Section==========  */}
            <div className="job-filter z-10 shadow-[0_2px_8px_0_rgba(99,99,99,0.2)] bg-white rounded-lg pt-8 sticky top-0 pb-6">
                <div className="px-4 max-w-6xl mx-auto">
                    <h3 className="text-xl md:text-2xl font-semibold text-purple-1 main-inter mb-3">
                        Filter By
                    </h3>
                    <hr className="mb-4 border-gray-2" />
                    <div className="w-full flex flex-wrap md:flex-nowrap gap-y-2 gap-x-2 md:gap-x-7 justify-between">
                        {filters.map((filter) => (
                            <button
                                key={filter.label}
                                type="button"
                                onClick={() => openModal(filter.label)}
                                className="w-full md:w-auto flex items-center justify-start md:justify-center px-4 py-3 text-lg text-black font-medium bg-transparent hover:bg-gray-2 rounded transition border-none shadow-none"
                            >
                                {filter.icon}
                                {filter.label}
                                <ChevronDown size={20} className="ml-2 text-black-2" />
                            </button>
                        ))}
                    </div>
                </div>
            </div>
              
             {/* =========Jobs Available Section==========  */}
            <div className="counter-jobs-strip  max-w-4xl mx-auto flex flex-col items-center justify-center my-5 gap-3">
                <span className="text-5xl md:text-8xl font-medium leading-none text-purple-1">
                    34
                </span>

                <p className="text-lg md:text-xl font-normal text-black">
                    Jobs Available
                </p>

                <Link href="#jobs" aria-label="Go to jobs" className="inline-flex items-center justify-center">
                    <ArrowDown className="w-8 h-8 text-purple-1 animate-bounce" strokeWidth={2} />
                </Link>
            </div>

             {/* jobs section anchor */}
            <div className="jobs-section-card stn-pad-x md:py-[40px] py-[20px] bg-gray-1">
              <JobCards/>
            </div>

            {/* Dummy Modal */}
            <DummyModal open={modal.open} onClose={closeModal} title={modal.title} />
        </section>
    );
};

export default Jobfilter;
