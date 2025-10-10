import React, { useLayoutEffect, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { IoAppsOutline, IoLogoBuffer, IoPeopleOutline } from "react-icons/io5";
import { LiaUserCogSolid } from "react-icons/lia";
import { TbReportSearch } from "react-icons/tb";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface SidebarProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar: React.FC<SidebarProps> = ({ open, setOpen }) => {
  const [activeItem, setActiveItem] = useState<string>("Home");
  const [navHeight, setNavHeight] = useState<number>(70);

  const ChevronLeftIcon = FiChevronLeft as React.FC<React.SVGProps<SVGSVGElement>>;
  const ChevronRightIcon = FiChevronRight as React.FC<React.SVGProps<SVGSVGElement>>;
  const IconApps = IoAppsOutline as React.FC<React.SVGProps<SVGSVGElement>>;
  const IconPeople = IoPeopleOutline as React.FC<React.SVGProps<SVGSVGElement>>;
  const IconUserCog = LiaUserCogSolid as React.FC<React.SVGProps<SVGSVGElement>>;
  const IconLogo = IoLogoBuffer as React.FC<React.SVGProps<SVGSVGElement>>;
  const IconReport = TbReportSearch as React.FC<React.SVGProps<SVGSVGElement>>;

  useLayoutEffect(() => {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    const updateHeight = () => {
      const measured = navbar.getBoundingClientRect().height;
      setNavHeight(Math.ceil(measured));
    };

    updateHeight();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateHeight);
      observer.observe(navbar);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  const storedRole = localStorage.getItem("role") || "admin";
  const role: "admin" | "super_admin" = storedRole as "admin" | "super_admin";

  const iconClass = "w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6";

  const sidebarItems = [
    { id: "Home", icons: <IconApps className={iconClass} />, title: "Home", path: "/super-admin/super-dashboard", roles: ["admin", "super_admin"] },
    { id: "User", icons: <IconPeople className={iconClass} />, title: "User", path: "/super-admin/super-user", roles: ["admin", "super_admin"] },
    { id: "User_controller", icons: <IconUserCog className={iconClass} />, title: "User Controller", path: "/super-admin/super-user", roles: ["super_admin"] },
    { id: "Modul", icons: <IconLogo className={iconClass} />, title: "Modul Soal", path: "/super-admin/modul", roles: ["", "super_admin"] },
    { id: "Reports", icons: <IconReport className={iconClass} />, title: "Survey", path: "", roles: ["admin", "super_admin"] },
  ];

  const sidebarWidth = useMemo(() => (open ? "16rem" : "5rem"), [open]);
  const sidebarHeight = useMemo(() => `calc(100vh - ${navHeight}px)`, [navHeight]);
  const topOffset = `${navHeight}px`;

  return (
    <div className="flex items-start z-40">
      {/* Sidebar */}
      <div
        className="sticky left-0 flex-shrink-0 overflow-visible transition-[width] duration-300 ease-in-out"
        style={{ width: sidebarWidth, height: sidebarHeight, top: topOffset }}
      >
        <div className="relative h-full">
          <button
            onClick={() => setOpen(!open)}
            className="absolute right-0 top-6 z-10 translate-x-1/2 rounded-full bg-primary p-1 text-primary-foreground shadow-sm"
          >
            {open ? (
              <ChevronLeftIcon className="w-4 h-4" />
            ) : (
              <ChevronRightIcon className="w-4 h-4" />
            )}
          </button>

          <div className="flex h-full flex-col rounded-xl bg-base-100 px-3 py-6 text-base-content shadow-md">
            <div className="space-y-2 pt-6">
              {sidebarItems
                .filter((item) => item.roles?.includes(role))
                .map((item) => {
                  const isActive = activeItem === item.id;
                  return (
                    <NavLink
                      key={item.id}
                      to={item.path}
                      className={({ isActive: navActive }) => {
                        const active = navActive || isActive;
                        return [
                          "group flex items-center gap-3 overflow-hidden rounded-lg px-3 py-2 transition-colors",
                          active ? "bg-primary text-primary-foreground" : "hover:bg-hover text-foreground",
                        ].join(" ");
                      }}
                      onClick={() => setActiveItem(item.id)}
                    >
                      {item.icons}
                      <span
                        className={`block whitespace-nowrap text-sm font-medium transition-all duration-200 ease-in-out ${
                          open ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                        } ${open ? "max-w-[200px]" : "max-w-0"}`}
                      >
                        {item.title}
                      </span>
                    </NavLink>
                  );
                })}
            </div>

            {open && (
              <div className="mt-auto rounded-xl border border-base-200 bg-base-100/90 p-4 text-center shadow-sm">
                <div className="mb-3 flex items-center justify-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral text-neutral-content">
                    <span className="text-xl font-bold">D</span>
                  </div>
                  <div className="text-left">
                    <p className="text-base-content font-semibold">Erin Lindford</p>
                    <p className="text-sm text-slate-500">Product Engineer</p>
                  </div>
                </div>
                <button className="btn btn-sm btn-outline btn-error w-full font-semibold">Logout</button>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="flex-1">
        {/* Konten utama */}
      </div>
          
    </div>
  );
};

export default Sidebar;
