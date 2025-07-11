import Image from "next/image";
import React from "react";
import Section from "../../containers/Section";

type Report = {
  id: number;
  image: string;
  label: string;
  date: string;
  title: string;
  summary: string;
  tag?: string;
};

type Props = {
  className?: string;
};

const reports: Report[] = [
  {
    id: 1,
    image: "/product-overview-image.webp",
    label: "Startup Report",
    date: "July 2025",
    title:
      "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
    summary:
      "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
    tag: "New",
  },
  {
    id: 2,
    image: "/product-overview-image.webp",
    label: "Market Insight",
    date: "June 2025",
    title: "Acetone Cost Trends and Market Overview for 2025",
    summary:
      "Comprehensive overview of current market dynamics and pricing projections.",
  },
  {
    id: 3,
    image: "/product-overview-image.webp",
    label: "Startup Report",
    date: "July 2025",
    title:
      "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
    summary:
      "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
    tag: "New",
  },
  {
    id: 4,
    image: "/product-overview-image.webp",
    label: "Market Insight",
    date: "June 2025",
    title: "Acetone Cost Trends and Market Overview for 2025",
    summary:
      "Comprehensive overview of current market dynamics and pricing projections.",
  },
  {
    id: 5,
    image: "/product-overview-image.webp",
    label: "Startup Report",
    date: "July 2025",
    title:
      "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
    summary:
      "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
    tag: "New",
  },
  {
    id: 6,
    image: "/product-overview-image.webp",
    label: "Market Insight",
    date: "June 2025",
    title: "Acetone Cost Trends and Market Overview for 2025",
    summary:
      "Comprehensive overview of current market dynamics and pricing projections.",
  },
  {
    id: 7,
    image: "/product-overview-image.webp",
    label: "Startup Report",
    date: "July 2025",
    title:
      "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
    summary:
      "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
    tag: "New",
  },
  {
    id: 8,
    image: "/product-overview-image.webp",
    label: "Market Insight",
    date: "June 2025",
    title: "Acetone Cost Trends and Market Overview for 2025",
    summary:
      "Comprehensive overview of current market dynamics and pricing projections.",
  },
  {
    id: 9,
    image: "/product-overview-image.webp",
    label: "Startup Report",
    date: "July 2025",
    title:
      "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
    summary:
      "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
    tag: "New",
  },
  {
    id: 10,
    image: "/product-overview-image.webp",
    label: "Market Insight",
    date: "June 2025",
    title: "Acetone Cost Trends and Market Overview for 2025",
    summary:
      "Comprehensive overview of current market dynamics and pricing projections.",
  },
  {
    id: 11,
    image: "/product-overview-image.webp",
    label: "Startup Report",
    date: "July 2025",
    title:
      "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
    summary:
      "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
    tag: "New",
  },
  {
    id: 12,
    image: "/product-overview-image.webp",
    label: "Market Insight",
    date: "June 2025",
    title: "Acetone Cost Trends and Market Overview for 2025",
    summary:
      "Comprehensive overview of current market dynamics and pricing projections.",
  },
  // ➕ Add more objects to simulate the full grid
];

function MCRReportsList({ className }: Props) {
  return (
    <Section
      className={`${className ?? "px-4 py-10 md:px-8 lg:px-16 bg-gray-1"}`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report) => (
          <div
            key={report.id}
            className="bg-white shadow-md rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition"
          >
            <Image
              src={report.image}
              width={500}
              height={500}
              alt={report.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 space-y-2">
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>{report.label}</span>
                {report.tag && (
                  <span className="bg-red-500 text-white px-2 py-0.5 rounded text-xs">
                    {report.tag}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-400">{report.date}</p>
              <h3 className="text-md font-semibold line-clamp-2">
                {report.title}
              </h3>
              <p className="text-sm text-gray-600 line-clamp-3">
                {report.summary}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default MCRReportsList;
