import React from 'react'
import Link from "next/link";
import { MapPin, ChevronRight } from "lucide-react";

type Job = {
    id: string;
    category: string;
    title: string;
    description: string;
    locations: string[]; // e.g. ["Delhi NCR", "Remote"]
    href: string;
};

const jobs: Job[] = [
    {
        id: "1",
        category: "Market Research and Analytics",
        title: "Financial Analyst",
        description:
            "You will be evaluating supplier financial health. Responsibilities include conducting assessments, analysing financial statements, developing financial models, preparing reports, and monitoring market trends.",
        locations: ["Delhi NCR", "in-office"],
        href: "/jobs/financial-analyst",
    },
    {
        id: "2",
         category: "Market Research and Analytics",
        title: "Financial Analyst",
        description:
            "You will be evaluating supplier financial health. Responsibilities include conducting assessments, analysing financial statements, developing financial models, preparing reports, and monitoring market trends.",
        locations: ["Delhi NCR", "in-office"],
        href: "/jobs/financial-analyst",
    },
    {
        id: "3",
        category: "Market Research and Analytics",
        title: "Financial Analyst",
        description:
            "You will be evaluating supplier financial health. Responsibilities include conducting assessments, analysing financial statements, developing financial models, preparing reports, and monitoring market trends.",
        locations: ["Delhi NCR", "in-office"],
        href: "/jobs/financial-analyst",
    },
    {
        id: "4",
         category: "Market Research and Analytics",
        title: "Financial Analyst",
        description:
            "You will be evaluating supplier financial health. Responsibilities include conducting assessments, analysing financial statements, developing financial models, preparing reports, and monitoring market trends.",
        locations: ["Delhi NCR", "in-office"],
        href: "/jobs/financial-analyst",
    },
    {
        id: "5",
         category: "Market Research and Analytics",
        title: "Financial Analyst",
        description:
            "You will be evaluating supplier financial health. Responsibilities include conducting assessments, analysing financial statements, developing financial models, preparing reports, and monitoring market trends.",
        locations: ["Delhi NCR", "in-office"],
        href: "/jobs/financial-analyst",
    },
];

const JobCards = () => {
    return (
        <div className="max-w-6xl mx-auto flex flex-col gap-4 md:gap-6">
            {jobs.map((job) => (
                <article
                    key={job.id}
                    className="rounded-xl bg-white border border-gray-4  hover:shadow-sm transition-shadow"
                >
                    <div className="p-4 md:p-6">
                        <p className="text-lg main-lora md:text-xl font-medium text-black">
                            {job.category}
                        </p>

                        <h3 className="mt-2 main-inter text-2xl md:text-3xl font-semibold text-black">
                            {job.title}
                        </h3>

                        <p className="mt-3 text-black leading-relaxed text-justify ">
                            {job.description}
                        </p>

                        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            {/* Left: location */}
                            <div className="flex items-center text-black-2">
                                <MapPin className="mr-2 h-5 w-5  text-purple-1" size={21} aria-hidden="true" />
                                <div className="flex items-center text-base md:text-lg">
                                    <span>{job.locations[0]}</span>
                                    {job.locations[1] ? (
                                        <>
                                            <span className="mx-3 h-6 w-px bg-black/40 inline-block" />
                                            <span>{job.locations[1]}</span>
                                        </>
                                    ) : null}
                                </div>
                            </div>

                            {/* Right: Apply */}
                            <Link href={job.href} className="link-custom text-base inline-flex items-center gap-3">
                                <span>Apply Now</span>
                                <span className="link-custom-span">
                                    <ChevronRight size={21} />
                                </span>
                            </Link>
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
};

export default JobCards