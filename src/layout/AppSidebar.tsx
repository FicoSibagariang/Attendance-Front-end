import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";

// ICONS
import { GridIcon, ListIcon, TableIcon, UserCircleIcon } from "../icons";

import { useSidebar } from "../context/SidebarContext";
import { useAuth } from "../context/AuthContext";

type MenuItem = {
  name: string;
  icon: React.ReactNode;
  path: string;
};

const menuByRole: Record<string, MenuItem[]> = {
  admin: [
    { name: "Dashboard", icon: <GridIcon />, path: "/" },
    { name: "Employees", icon: <UserCircleIcon />, path: "/users" },
    { name: "Attendance", icon: <TableIcon />, path: "/attendance" },
  ],
  employee: [
    { name: "Dashboard", icon: <GridIcon />, path: "/" },
    { name: "Check In", icon: <ListIcon />, path: "/attendance/check-in" },
    { name: "Check Out", icon: <ListIcon />, path: "/attendance/check-out" },
    { name: "My Attendance", icon: <TableIcon />, path: "/attendance/my-attendance" },
  ],
};

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();

  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return null;
  }

  const menu = user?.role ? menuByRole[user.role] : [];

  const isActive = useCallback(
    (path: string) => location.pathname === path,
    [location.pathname],
  );

  const renderMenu = () => {

    return (
      <ul className="flex flex-col gap-4">
        {menu.map((item) => (
          <li key={item.name}>
            <Link
              to={item.path}
              className={`menu-item group ${
                isActive(item.path) ? "menu-item-active" : "menu-item-inactive"
              }`}
            >
              <span className="menu-item-icon-size">{item.icon}</span>

              {(isExpanded || isHovered || isMobileOpen) && (
                <span className="menu-item-text">{item.name}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 text-gray-900 h-screen transition-all duration-300 z-50 border-r border-gray-200
        ${
          isExpanded || isMobileOpen
            ? "w-[290px]"
            : isHovered
              ? "w-[290px]"
              : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* LOGO */}
      <div
        className={`py-8 flex ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link to="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <img src="/images/logo/logo.svg" alt="Logo" width={150} />
          ) : (
            <img src="/images/logo/logo-icon.svg" alt="Logo" width={32} />
          )}
        </Link>
      </div>

      {/* MENU */}
      <div className="flex flex-col overflow-y-auto no-scrollbar">
        <nav className="mb-6">
          <h2
            className={`mb-4 text-xs uppercase text-gray-400 ${
              !isExpanded && !isHovered ? "lg:text-center" : ""
            }`}
          >
            {isExpanded || isHovered || isMobileOpen ? "Menu" : "•••"}
          </h2>

          {renderMenu()}
        </nav>
      </div>
    </aside>
  );
};

export default AppSidebar;
