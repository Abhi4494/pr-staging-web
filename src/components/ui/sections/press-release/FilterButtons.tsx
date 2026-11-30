"use client";
// import { notFound } from "next/navigation";

import React from "react";
import { X } from "lucide-react";
import { usePressReleasesProps } from "./PressReleaseContainer";
import Btn from "../../common/Btn";

function FilterButtons() {
  //   const [active, setActive] = useState("Prefeasibility Reports");
  const { activeFilter: active, setActiveFilter: setActive, filters:FILTERS } =
    usePressReleasesProps();
  return (
    <div className="stn-pad-x flex gap-3 flex-wrap bg-transparent pt-[25px]">
      {FILTERS.map((filter) => (
        <Btn
          key={filter.label}
          pressScale={0.98}
          className={`flex items-center px-7 py-2 rounded-md font-medium border-2
             ${
               active === filter.label
                 ? "border-2 border-purple-1 bg-white text-purple-1 relative"
                 : "bg-black/10 border-2 border-transparent text-gray-6 blur-[26.4]"
             }
            transition focus:outline-none`}
          onClick={() => setActive(filter.label)}
        >
          <span className="mr-2">{filter.label}</span>
          {active === filter.label && filter.label !== "All" && (
            <span
              className="ml-1 text-purple-500 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                setActive("All");
              }}
              tabIndex={0}
            >
              <X size={20} />
            </span>
          )}
        </Btn>
      ))}
    </div>
  );
}

export default FilterButtons;
