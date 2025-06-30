"use client";

import React, { ReactNode, useState } from "react";

type tab = {
  id: number;
  label: string;
  classNames: string;
};

type Props = {
  tabs: tab[];
  children: ReactNode;
  className?: string;
  onTabChange?: (value: unknown) => void;
};

export const ActiveTabContext = React.createContext<{ activeTab: number }>({
  activeTab: 0,
});

function ReportOverview({ children, tabs, onTabChange }: Props) {
  const [activeTab, setActiveTab] = useState(1);

  const navGradient = {
    background: "linear-gradient(90deg, #1E0047 0%, #5837D1 100%)",
  };

  function handleClick(id: number) {
    setActiveTab(id);
    if (onTabChange) {
      onTabChange(id === 1 ? true : false);
    }
  }

  return (
    <>
      <ActiveTabContext.Provider value={{ activeTab }}>
        <div className="">
          <nav
            className="text-white flex rounded-t-xl overflow-hidden"
            style={navGradient}
          >
            {tabs.map(({ id, label, classNames }) => {
              return (
                <button
                  key={label}
                  onClick={() => handleClick(id)}
                  className={`capitalize px-4 py-3 ${classNames} ${
                    activeTab === id ? "bg-purple-1 font-medium" : ""
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>
          {children}
        </div>
      </ActiveTabContext.Provider>
    </>
  );
}

export default ReportOverview;
