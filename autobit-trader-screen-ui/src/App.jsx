// App.jsx
// Required: npm install react react-dom tailwindcss lucide-react
// Font: Add <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" /> in your HTML head

import React, {useState} from 'react';
import {Menu, Filter, Home, TrendingUp, Clock, User, TextAlignStart} from 'lucide-react';

const theme = {
    background: '#0c0c0c',
    surface: '#0a0a0a',
    border: '#1a1a1a',
    text: {
        primary: '#fafafa',
        secondary: '#878787',
        muted: '#4a4a4a',
    },
    accent: {
        green: '#02f511',
        red: '#ff0000',
        positive: '#aeed09',
        negative: '#ef4444',
    },
    nav: {
        active: '#ffffff',
        inactive: '#666666',
        // icons:'#aeed09',
    },
};

const sampleData = [
    {
        id: '1',
        time: '15:00:00',
        pair: 'EUR/GBP',
        flag1: "https://flagcdn.com/w40/eu.png",
        flag2: "https://flagcdn.com/w40/gb.png",
        alt: "flag-img",
        change: 30,
        changePercent: 23.2,
        lowPrice: '1478.256369',
        lowValue: 'L:235698',
        highPrice: '1478.256369',
        highValue: 'H:25.3659',
        isLowPositive: false,
        isHighPositive: true,
    },
    {
        id: '2',
        time: '15:00:00',
        pair: 'EUR/GBP',
        flag2: "https://flagcdn.com/w40/gb.png",
        alt: "flag-img",
        change: 30,
        changePercent: 23.2,
        lowPrice: '1478.256369',
        lowValue: 'L:235698',
        highPrice: '1478.256369',
        highValue: 'H:25.3659',
        isLowPositive: true,
        isHighPositive: true,
    },
    {
        id: '3',
        time: '15:00:00',
        pair: 'EUR/GBP',
        flag1: "https://flagcdn.com/w40/eu.png",
        flag2: "https://flagcdn.com/w40/gb.png",
        alt: "flag-img",
        change: 30,
        changePercent: 23.2,
        lowPrice: '1478.256369',
        lowValue: 'L:235698',
        highPrice: '1478.256369',
        highValue: 'H:25.3659',
        isLowPositive: true,
        isHighPositive: false,
    },
    {
        id: '4',
        time: '15:00:00',
        pair: 'EUR/GBP',
        flag1: "https://flagcdn.com/w40/eu.png",
        flag2: "https://flagcdn.com/w40/gb.png",
        alt: "flag-img",
        change: 30,
        changePercent: 23.2,
        lowPrice: '1478.256369',
        lowValue: 'L:235698',
        highPrice: '1478.256369',
        highValue: 'H:25.3659',
        isLowPositive: false,
        isHighPositive: true,
    },
    {
        id: '5',
        time: '15:00:00',
        pair: 'EUR/GBP',
        flag1: "https://flagcdn.com/w40/eu.png",
        flag2: "https://flagcdn.com/w40/gb.png",
        alt: "flag-img",
        change: 30,
        changePercent: 23.2,
        lowPrice: '1478.256369',
        lowValue: 'L:235698',
        highPrice: '1478.256369',
        highValue: 'H:25.3659',
        isLowPositive: false,
        isHighPositive: true,
    },
    {
        id: '6',
        time: '15:00:00',
        pair: 'EUR/GBP',
        flag1: "https://flagcdn.com/w40/eu.png",
        flag2: "https://flagcdn.com/w40/gb.png",
        alt: "flag-img",
        change: 30,
        changePercent: 23.2,
        lowPrice: '1478.256369',
        lowValue: 'L:235698',
        highPrice: '1478.256369',
        highValue: 'H:25.3659',
        isLowPositive: true,
        isHighPositive: true,
    },
    {
        id: '7',
        time: '15:00:00',
        pair: 'EUR/GBP',
        flag1: "https://flagcdn.com/w40/eu.png",
        flag2: "https://flagcdn.com/w40/gb.png",
        alt: "flag-img",
        change: 30,
        changePercent: 23.2,
        lowPrice: '1478.256369',
        lowValue: 'L:235698',
        highPrice: '1478.256369',
        highValue: 'H:25.3659',
        isLowPositive: true,
        isHighPositive: false,
    },
    {
        id: '8',
        time: '15:00:00',
        pair: 'EUR/GBP',
        flag1: "https://flagcdn.com/w40/eu.png",
        flag2: "https://flagcdn.com/w40/gb.png",
        alt: "flag-img",
        change: 30,
        changePercent: 23.2,
        lowPrice: '1478.256369',
        lowValue: 'L:235698',
        highPrice: '1478.256369',
        highValue: 'H:25.3659',
        isLowPositive: false,
        isHighPositive: true,
    },
    {
        id: '9',
        time: '15:00:00',
        pair: 'EUR/GBP',
        flag1: "https://flagcdn.com/w40/eu.png",
        flag2: "https://flagcdn.com/w40/gb.png",
        alt: "flag-img",
        change: 30,
        changePercent: 23.2,
        lowPrice: '1478.256369',
        lowValue: 'L:235698',
        highPrice: '1478.256369',
        highValue: 'H:25.3659',
        isLowPositive: false,
        isHighPositive: true,
    },
    {
        id: '10',
        time: '15:00:00',
        pair: 'EUR/GBP',
        flag1: "https://flagcdn.com/w40/eu.png",
        flag2: "https://flagcdn.com/w40/gb.png",
        alt: "flag-img",
        change: 30,
        changePercent: 23.2,
        lowPrice: '1478.256369',
        lowValue: 'L:235698',
        highPrice: '1478.256369',
        highValue: 'H:25.3659',
        isLowPositive: false,
        isHighPositive: true,
    },
];

const tabs = ['Favourites', 'Forex', 'Crypto', 'Indices', 'Derivatives'];

const App = () => {
    const [activeTab, setActiveTab] = useState('Forex');
    const [menuOpen, setMenuOpen] = useState(false);

    const formatPrice = (price, isPositive, theme) => {
        const [intPart, decPart] = price.split(".");
        const intWithoutLast = intPart.slice(0, -1);
        const lastDigit = intPart.slice(-1);

        const color = isPositive ? theme.accent.green : theme.accent.red;

        return (
            <>
                {/* Integer except last digit (white) */}
                <span style={{color: theme.text.primary}}>
        {intWithoutLast}
      </span>

                {/* Last digit colored */}
                <span style={{color}}>
        {lastDigit}
      </span>

                {/* Decimal colored */}
                <span style={{color}}>
        .{decPart}
      </span>
            </>
        );
    };


    return (
        <div
            className="min-h-screen h-auto flex flex-col"
            style={{
                backgroundColor: theme.background,
                color: theme.text.primary,
                fontFamily: 'Inter, sans-serif',
            }}
        >
            {/* Header */}
            {/*fixed top-0 left-0 right-0 z-50*/}
            <header className=" flex grow justify-between  items-center px-6 py-4 border-b"
                    style={{borderColor: theme.border}}>
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="p-2  rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white/20"
                >
                    <TextAlignStart size={24}/>
                    {/*<Menu  />*/}
                </button>
                <button
                    className="p-2  rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white/20">
                    <Filter size={24}/>
                </button>
            </header>

            {/* Tabs */}
            <nav className="flex gap-6  px-6 py-4 overflow-x-auto">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className="whitespace-nowrap font-semibold text-base pb-1 transition-colors focus:outline-none rounded"
                        style={{
                            color: activeTab === tab ? theme.nav.active : theme.nav.inactive,

                        }}
                    >
                        {tab}
                    </button>
                ))}
            </nav>

            {/* List */}
            <main className="flex-1 w-full overflow-y-auto pb-20">
                {sampleData.map((item) =>
                    <div
                        key={item.id}
                        className="py-3 px-3 sm:py-4 sm:px-6 border-b border-gray-700 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2"
                    >
                        {/* Flags and pair info */}
                        <div className="flex items-center  min-w-[150px]">
                            {/* Flags */}
                            <div className="flex relative">
                                <img src={item.flag1} alt={item.alt}
                                     className="h-6 w-6 rounded-full border-2 border-gray-600"/>
                                <img src={item.flag2} alt={item.alt}
                                     className="h-6 w-6 rounded-full border-2 border-gray-600 -translate-x-4 translate-y-1"/>
                            </div>

                            {/* Pair info */}
                            <div className="flex flex-col justify-baseline min-w-0">
                                <p className="text-xs text-gray-400 truncate">{item.time}</p>
                                <p className="font-bold truncate">{item.pair}</p>
                                <p className="text-xs font-semibold truncate" style={{color: theme.accent.green}}>
                                    +{item.change} <span style={{color: theme.text.secondary}}>(+{item.changePercent}%)</span>
                                </p>
                            </div>
                        </div>

                        {/* Low Price */}
                        <div className="text-right min-w-[70px] flex-1 sm:flex-none">
                            <div className="text-lg font-semibold truncate">
                                {formatPrice(item.lowPrice, item.isLowPositive, theme)}
                            </div>
                            <div className="text-xs truncate" style={{color: theme.text.secondary}}>
                                {item.lowValue}
                            </div>
                        </div>

                        {/* High Price */}
                        <div className="text-right min-w-[70px] flex-1 sm:flex-none">
                            <div className="text-lg font-semibold truncate">
                                {formatPrice(item.highPrice, item.isHighPositive, theme)}
                            </div>
                            <div className="text-xs truncate" style={{color: theme.text.secondary}}>
                                {item.highValue}
                            </div>
                        </div>
                    </div>
                )}

            </main>

            {/* Bottom Navigation */}
            <nav
                className="fixed bottom-0 left-0 right-0 flex justify-around items-center py-3 border-t"
                style={{backgroundColor: theme.background, borderColor: theme.border}}
            >
                <button className="flex flex-col items-center gap-1 p-2">
                    <Home size={24} style={{color: theme.accent.positive}}/>
                    <span className="text-xs font-semibold" style={{color: theme.accent.positive}}>
            Home
          </span>
                </button>

                <button className="flex flex-col items-center gap-1 p-2">
                    <TrendingUp size={24} style={{color: theme.text.muted}}/>
                    <span className="text-xs" style={{color: theme.text.muted}}>
            Trade
          </span>
                </button>

                <button className="flex flex-col items-center gap-1 p-2">
                    <Clock size={24} style={{color: theme.text.muted}}/>
                    <span className="text-xs" style={{color: theme.text.muted}}>
            History
          </span>
                </button>

                <button className="flex flex-col items-center gap-1 p-2">
                    <User size={24} style={{color: theme.text.muted}}/>
                    <span className="text-xs" style={{color: theme.text.muted}}>
            Profile
          </span>
                </button>
            </nav>

            {/* Home Indicator */}
            {/* <div className="fixed bottom-1 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full"></div> */}
        </div>
    );
};

export default App;
