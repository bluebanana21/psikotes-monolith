import React, { useState, useLayoutEffect, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { IoAppsOutline, IoLogoBuffer, IoPeopleOutline } from "react-icons/io5";

import { LiaUserCogSolid } from "react-icons/lia";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useAlert } from "@/components/alert";
import { HiOutlineUserGroup } from "react-icons/hi2";

import { PiFolderUserDuotone, PiFolderUserLight, PiUserListDuotone } from "react-icons/pi";
import type { responseType } from "@/interfaces/interfaces";

interface SidebarProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar: React.FC<SidebarProps> = ({ open, setOpen }) => {
  const { showAlert } = useAlert();
  const navigate = useNavigate();
  const [userResponse, setUserResponse] = useState<responseType>();
  const [navHeight, setNavHeight] = useState(0);

  useEffect(() => {
    fetch(
      `http://localhost:3005/api/get-users/${localStorage.getItem("userId")}`
    )
      .then((res) => res.json())
      .then((data) => {
        setUserResponse(data);
      })
      .catch((error) => console.error(`error fetching data: `, error));
  }, []);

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

  const handleLogout = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3005/api/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (response.ok) {
        await response.json();
        localStorage.clear();
        showAlert("successfully logged out", "success");
        setTimeout(() => navigate("/"), 2000);
      } else {
        showAlert(`unable to logout ${response}`, "error");
      }
    } catch (error) {
      console.error(`logout error: ${error}`);
      showAlert(`error ${error}`, "error");
    }
  };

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
      id: "Reports",
      icons: <PiFolderUserDuotone className="w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6" />,
      title: "Report",
      path: "/super-admin/survey",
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
                        className="absolute inset-0 rounded-lg bg-primary/50"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 25,
                        }}
                      />
                    )}
                    <motion.button
                      key={item.id}
                      className={`relative z-10 w-full flex items-center gap-3 p-3 rounded-md transition-colors 
                    ${
                      isActive
                        ? "text-primary-foreground"
                        : "hover:bg-hover rounded-lg text-foreground"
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

        {/* User Info */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, x: -182 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -182 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="py-3 px-4 max-w-sm mx-auto bg-base-100 text-base-content rounded-xl border border-base-200 shadow-lg flex flex-col items-center gap-4"
            >
              <div className="flex gap-6">
                <div className="bg-neutral text-neutral-content sm:w-12 sm:h-12 w-10 h-10 rounded-full flex flex-col items-center justify-center">
                  <span className="text-xl font-bold">D</span>
                </div>
                <div>
                  <p className="text-base-content font-semibold text-nowrap">
                    {userResponse?.data.name}
                  </p>
                  <p className="text-slate-500 text-sm text-nowrap">
                    {localStorage.getItem("role")?.split("_").join(" ")}
                  </p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="btn btn-sm btn-wide btn-outline btn-error font-semibold"
              >
                Logout
              </button>
            </motion.div>
          )}
        </AnimatePresence>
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
