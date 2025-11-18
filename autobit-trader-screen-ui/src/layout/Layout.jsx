import React, { useState } from "react";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import SideMenu from "../components/SideMenu";
import { theme } from "../constants/theme-data";

const Layout = ({ children }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = () => setMenuOpen(prev => !prev);
  const handleMenuClose = () => setMenuOpen(false);

  return (
    <div
      className="min-h-screen flex flex-col relative"
      style={{
        backgroundColor: theme.background,
        color: theme.text.primary,
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Side Menu */}
      <SideMenu isOpen={menuOpen} onClose={handleMenuClose} />

      {/* Top Header */}
      <Header onMenuToggle={handleMenuToggle} />

      {/* Page Content */}
      <main className="flex-1 flex flex-col">
        {children}
      </main>

      {/* Bottom Navbar */}
      <BottomNav />
    </div>
  );
};

export default Layout;
