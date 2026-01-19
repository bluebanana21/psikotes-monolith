import React, { useState, useLayoutEffect, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { IoAppsOutline, IoLogoBuffer, IoPeopleOutline } from "react-icons/io5";

import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useAlert } from "@/components/alert";
import { HiOutlineUserGroup } from "react-icons/hi2";
import { TbFileSettings, TbForms } from "react-icons/tb";
import {
  PiFolderUserDuotone,
  PiFolderUserLight,
  PiUserListDuotone,
} from "react-icons/pi";

import type { responseType } from "@/interfaces/interfaces";
import { div } from "framer-motion/client";

interface SidebarProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar: React.FC<SidebarProps> = ({ open, setOpen }) => {
  const [navHeight, setNavHeight] = useState(0);

  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "business",
  );

  useLayoutEffect(() => {
    const navbar = document.querySelector("nav");
    if (navbar) {
      const updateHeight = () => setNavHeight(navbar.offsetHeight);
      updateHeight();

      const observer = new ResizeObserver(updateHeight);
      observer.observe(navbar);
      return () => observer.disconnect();
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      dark ? "business" : "corporate",
    );
    localStorage.setItem("theme", dark ? "business" : "corporate");
  }, [dark]);

  useEffect(() => {
    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    if (!localStorage.getItem("theme")) {
      setDark(systemDark);
    }
  }, []);

  const storedRole = localStorage.getItem("role") || "admin";
  const role: "admin" | "super_admin" = storedRole as "admin" | "super_admin";

  const sidebarItems = [
    {
      id: "Home",
      icons: <IoAppsOutline className="w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6" />,
      title: "Home",
      path: "/super-admin/super-dashboard",
      roles: ["admin", "super_admin"],
    },
    {
      id: "User",
      icons: (
        <IoPeopleOutline className="w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6" />
      ),
      title: "User",
      path: "/super-admin/super-user",
      roles: ["admin", "super_admin"],
    },
    {
      id: "Clients",
      icons: (
        <HiOutlineUserGroup className="w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6" />
      ),
      title: "Clients",
      path: "/super-admin/super-client",
      roles: ["admin", "super_admin"],
    },
    {
      id: "Positions",
      icons: (
        <PiUserListDuotone className="w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6" />
      ),
      title: "Positions",
      path: "/super-admin/super-position",
      roles: ["admin", "super_admin"],
    },
    {
      id: "Reports",
      icons: (
        <PiFolderUserDuotone className="w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6" />
      ),
      title: "Report",
      path: "/super-admin/survey",
      roles: ["admin", "super_admin"],
    },
    {
      id: "Modul Settings",
      icons: <TbFileSettings className="w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6" />,
      title: "Modul settings",
      path: "/super-admin/super-modul/",
      roles: ["admin", "super_admin"],
    },
    {
      id: "Questions",
      icons: <TbFileSettings className="w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6" />,
      title: "Instruction Questions",
      path: "/super-admin/super-question",
      roles: ["admin", "super_admin"],
    },
  ];

  return (
    <div className="flex z-40">
      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{ width: open ? "16rem" : "4rem" }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="sticky left-0 flex flex-col justify-between p-2 overflow-visible bg-base-100 text-base-content shadow-md"
        style={{
          height: `calc(100vh - ${navHeight}px)`,
          top: `${navHeight}px`,
        }}
      >
        {/* Toggle Button */}
        <button
          onClick={() => setOpen(!open)}
          className="absolute -right-3 top-6 bg-primary/70 rounded-full p-1 text-primary-foreground shadow-sm"
        >
          {open ? (
            <FiChevronLeft className="w-4 h-4" />
          ) : (
            <FiChevronRight className="w-4 h-4" />
          )}
        </button>

        {/* Menu Items */}
        <div className="relative space-y-3 mt-10">
          {sidebarItems
            .filter((item) => item.roles?.includes(role))
            .map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) => "block w-full"}
              >
                {({ isActive }) => (
                  <div className="relative">
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-active-indicator"
                        className="absolute inset-0 rounded-4xl bg-primary/50"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 25,
                        }}
                      />
                    )}
                    <motion.button
                      key={item.id}
                      className={`relative z-10 w-full flex items-center gap-3 p-3 rounded-2xl transition-colors 
                    ${
                      isActive
                        ? "text-primary-foreground"
                        : "hover:bg-hover rounded-4xl text-foreground"
                    }`}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {item.icons}
                      <AnimatePresence>
                        {open && (
                          <motion.span
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -8 }}
                            transition={{ duration: 0.1 }}
                            className="text-sm font-medium whitespace-nowrap"
                          >
                            {item.title}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>
                )}
              </NavLink>
            ))}
        </div>
      </motion.div>
      {/* Main Content */}
      <motion.div
        animate={{ marginLeft: open ? 0 : 0 }}
        transition={{ duration: 0.4 }}
        className="flex-1"
      >
        {/* Konten utama */}
      </motion.div>
    </div>
  );
};

export default Sidebar;