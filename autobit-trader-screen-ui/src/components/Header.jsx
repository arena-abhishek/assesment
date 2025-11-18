import { Filter, TextAlignStart } from 'lucide-react'
import React from 'react'
import { theme } from '../constants/theme-data'

const Header = ({ onMenuToggle }) => {
    return (
        <header className=" flex justify-between  items-center px-6 py-4 border-b"
            style={{ borderColor: theme.border }}>
            <button
                onClick={onMenuToggle}
                className="p-2  rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white/20"
            >
                <TextAlignStart size={24} />
                {/*<Menu  />*/}
            </button>
            <button
                className="p-2  rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white/20">
                <Filter size={24} />
            </button>
        </header>
    )
}

export default Header