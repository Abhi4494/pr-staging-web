"use client";
// import { notFound } from "next/navigation";

import React, { useState } from 'react';
import { X } from 'lucide-react';

const FILTERS = [
  { label: 'All' },
  { label: 'Prefeasibility Reports' },
  { label: 'Plant Project Reports' },
  { label: 'Forecasting' },
  { label: 'Manufacturing' },
];

function test() {
    const [active, setActive] = useState('Prefeasibility Reports');
  return (
    <div className="flex gap-3 flex-wrap bg-transparent py-4">
      {FILTERS.map((filter) => (
        <button
          key={filter.label}
          className={`flex items-center px-7 py-2 rounded-md font-medium
            ${active === filter.label
              ? 'border-2 border-purple-500 bg-white text-purple-600 relative'
              : 'bg-[#F3F4F8] text-[#757B8A]'
            }
            transition focus:outline-none`}
          onClick={() => setActive(filter.label)}
        >
          <span className="mr-2">{filter.label}</span>
          {active === filter.label && filter.label !== 'All' && (
            <span
              className="ml-1 text-purple-500 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                setActive('All');
              }}
              tabIndex={0}
            >
              <X size={20} />
            </span>
          )}
        </button>
      ))}
    </div>
  );
};

export default test;
