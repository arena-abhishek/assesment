// Tabs.tsx
import React, { useState } from "react";
import { theme } from "../constants/theme-data";
import { tabs } from "../constants/tab-data";

const Tabs = () => {
  const [activeTab, setActiveTab] = useState("Forex");

  return (
    <nav
      className="flex gap-4 sm:gap-6 px-3 sm:px-6 py-3 overflow-x-auto scrollbar-hide"
      style={{ scrollBehavior: "smooth" }}
    >
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className="whitespace-nowrap font-semibold text-[clamp(0.875rem,2vw,1rem)] pb-1 transition-colors rounded focus:outline-none"
          style={{ color: activeTab === tab ? theme.nav.active : theme.nav.inactive }}
        >
          {tab}
        </button>
      ))}
    </nav>
  );
};

export default Tabs;
