import { useState } from "react";
import {
  Home,
  Building2,
  FileText,
  Image,
  LogOut,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

export default function Sidebar({ activeTab, setActiveTab, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: Home },
    { name: "Properties", icon: Building2 },
    { name: "Blog", icon: FileText },
    { name: "Gallery", icon: Image },
  ];

  return (
    <aside
      className={`
        fixed top-0 left-0 h-full z-50
        bg-[var(--color-primary)] text-white
        transition-all duration-300

        w-16 lg:w-64
        ${mobileOpen ? "w-64" : "w-16"}
      `}
    >
      {/* HEADER */}
      <div
        className={`flex items-center p-4 border-b border-white/10
          ${mobileOpen ? "justify-between" : "justify-center"}
          lg:justify-between
        `}
      >
        {/* ✅ ALWAYS show title on desktop */}
        <h1 className={`font-bold text-lg ${mobileOpen ? "" : "hidden lg:block"}`}>
          Houlist
        </h1>

        {/* ✅ TOGGLE ONLY MOBILE */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-1 rounded-md hover:bg-white/10 transition lg:hidden"
        >
          {mobileOpen ? (
            <ChevronLeft size={18} />
          ) : (
            <ChevronRight size={18} />
          )}
        </button>
      </div>

      {/* MENU */}
      <div className="mt-6 space-y-3 px-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;

          return (
            <button
              key={item.name}
              onClick={() => {
                setActiveTab(item.name);
                setMobileOpen(false);
              }}
              className={`flex items-center
                ${mobileOpen ? "justify-start" : "justify-center"}
                lg:justify-start
                w-full p-3 rounded-lg transition
                ${
                  isActive
                    ? "bg-[var(--color-secondary)] text-white"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
            >
              <Icon size={20} />

              {/* ✅ ALWAYS show text on desktop */}
              <span
                className={`ml-3 text-sm ${
                  mobileOpen ? "" : "hidden lg:inline"
                }`}
              >
                {item.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* LOGOUT */}
      <div className="absolute bottom-4 w-full px-2">
        <button
          onClick={onLogout}
          className={`flex items-center
            ${mobileOpen ? "justify-start" : "justify-center"}
            lg:justify-start
            w-full p-3 bg-red-500 rounded-lg hover:bg-red-600 transition`}
        >
          <LogOut size={20} />
          <span className={`ml-3 ${mobileOpen ? "" : "hidden lg:inline"}`}>
            Logout
          </span>
        </button>
      </div>
    </aside>
  );
}