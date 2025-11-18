// Home.tsx
import React from "react";
import Tabs from "../components/Tabs";
import PriceFormat from "../components/PriceFormat";
import Layout from "../layout/Layout";
import { listData } from "../constants/trade-list-data";
import { theme } from "../constants/theme-data";

const Home = () => {
  return (
    <Layout>
      <div className="flex-1 w-full overflow-y-auto pb-20">
        {/* Tabs */}
        <Tabs />

        {/* Trade List */}
        {listData.map((item) => (
          <div
            key={item.id}
            className="py-3 px-3 sm:py-4 sm:px-6 border-b border-gray-700 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2"
          >
            {/* Flags + Pair Info */}
            <div className="flex items-center min-w-[150px] gap-2">
              <div className="relative flex">
                <img
                  src={item.flag1}
                  alt={item.alt}
                  className="h-6 w-6 rounded-full border-2"
                  style={{ borderColor: theme.text.primary }}
                />
                <img
                  src={item.flag2}
                  alt={item.alt}
                  className="h-6 w-6 rounded-full border-2 -translate-x-4 translate-y-2"
                  style={{ borderColor: theme.text.primary }}
                />
              </div>

              <div className="flex flex-col justify-baseline min-w-0">
                <p className="truncate text-[clamp(0.625rem,1.5vw,0.75rem)] text-gray-400">
                  {item.time}
                </p>
                <p className="truncate font-bold text-[clamp(0.875rem,2vw,1rem)]">
                  {item.pair}
                </p>
                <p
                  className="truncate font-semibold text-[clamp(0.75rem,1.8vw,0.875rem)]"
                  style={{ color: theme.accent.green }}
                >
                  +{item.change}{" "}
                  <span style={{ color: theme.text.secondary }}>
                    (+{item.changePercent}%)
                  </span>
                </p>
              </div>
            </div>

            {/* Low Price */}
            <div className="text-right min-w-[70px] flex-1 sm:flex-none">
              <div className="truncate font-semibold text-[clamp(0.875rem,2vw,1.25rem)]">
                <PriceFormat
                  price={item.lowPrice}
                  isPositive={item.isLowPositive}
                  forceWhite={[2, 3, 6].includes(Number(item.id))}
                />
              </div>
              <div
                className="truncate text-[clamp(0.625rem,1.5vw,0.875rem)]"
                style={{ color: theme.text.secondary }}
              >
                {item.lowValue}
              </div>
            </div>

            {/* High Price */}
            <div className="text-right min-w-[70px] flex-1 sm:flex-none">
              <div className="truncate font-semibold text-[clamp(0.875rem,2vw,1.25rem)]">
                <PriceFormat
                  price={item.highPrice}
                  isPositive={item.isHighPositive}
                />
              </div>
              <div
                className="truncate text-[clamp(0.625rem,1.5vw,0.875rem)]"
                style={{ color: theme.text.secondary }}
              >
                {item.highValue}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default Home;
