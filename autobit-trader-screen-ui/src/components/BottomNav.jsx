import React, { useEffect, useRef } from "react";
import { Home, TrendingUp, Clock, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { theme } from "../constants/theme-data";
import { animateNavItems } from "../utils/gsap-animations";

const BottomNav = () => {
  const location = useLocation();
  const navItemsRef = useRef([]);

  useEffect(() => {
    if (!window.__navAnimated) {
      animateNavItems(navItemsRef.current);
      window.__navAnimated = true;
    }
  }, []); // only mount time

  const navLinks = [
    { to: "/", icon: <Home size={24} />, label: "Home" },
    { to: "/trade", icon: <TrendingUp size={24} />, label: "Trade" },
    { to: "/history", icon: <Clock size={24} />, label: "History" },
    { to: "/profile", icon: <User size={24} />, label: "Profile" },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 flex justify-around items-center py-3 border-t"
      style={{ backgroundColor: theme.background, borderColor: theme.border }}
    >
      {navLinks.map((link, index) => {
        const isActive = location.pathname === link.to;
        const color = isActive ? theme.accent.positive : theme.text.muted;

        return (
          <Link
            to={link.to}
            key={link.to}
            className="flex flex-col items-center gap-1 p-2 transition-all duration-200"
            style={{
              transform: isActive ? "translateY(-6px)" : "translateY(0px)",
            }}
          >
            <div
              ref={(el) => (navItemsRef.current[index] = el)}
              className="flex flex-col items-center"
            >
              {React.cloneElement(link.icon, { style: { color } })}
              <span className="text-xs font-semibold" style={{ color }}>
                {link.label}
              </span>
            </div>
          </Link>
        );
      })}
    </nav>
  );
};

export default BottomNav;
