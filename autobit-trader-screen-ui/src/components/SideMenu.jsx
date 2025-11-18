import React, { useRef, useEffect } from "react";
import { X } from "lucide-react";
import { theme } from "../constants/theme-data";
import { slideMenu } from "../utils/gsap-animations";
import { menuLinks } from "../constants/menu-links-data";

const SideMenu = ({ isOpen, onClose }) => {
  const menuRef = useRef(null);

  useEffect(() => {
    slideMenu(menuRef.current, isOpen);
  }, [isOpen]);

  return (
    <>
      <div
        ref={menuRef}
        className="fixed top-0 left-0 w-64 h-full z-50"
        style={{ transform: "translateX(-100%)", backgroundColor: theme.surface }}
      >
        <div className="flex justify-end p-4">
          <button onClick={onClose} className="p-2 rounded-lg focus:outline-none">
            <X size={24} />
          </button>
        </div>
      <nav className="flex flex-col gap-4 px-6 mt-4">
  {menuLinks.map((item) => (
    <a
      key={item.label}
      href={item.href}
      style={{
        color: "white",
        transition: "color 0.2s ease"
      }}
      onMouseEnter={(e) => (e.target.style.color = theme.accent.positive)}
      onMouseLeave={(e) => (e.target.style.color = "white")}
    >
      {item.label}
    </a>
  ))}
</nav>
      </div>

      {isOpen && <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose}></div>}
    </>
  );
};

export default SideMenu;
