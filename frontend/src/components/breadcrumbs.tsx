import { Link } from "react-router-dom";
import { useBreadcrumb } from "../context/breadcrumbContext";
import { div, span } from "framer-motion/client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Breadcrums = () => {
  const { breadcrumbs } = useBreadcrumb();
  const [visible, setVisible] = useState(true);
  const [navHeight, setNavHeight] = useState(0);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const nav = document.getElementById("app-navbar");
    if (!nav) return;

    const updateHeight = () => setNavHeight(nav.getBoundingClientRect().height);

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(nav);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > navHeight) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, navHeight]);

  if (!breadcrumbs.length) return null;

  return (
    <motion.div
      className="sticky bg-liquidglass z-35 px-6 breadcrumbs text-sm"
      style={{ top: navHeight }}
      initial={{ y: 0, opacity: 1}}
      animate={{
        y: visible ? 0 : -20,
        opacity: visible ? 1 : 0,
      }}
    >
      <ul>
        {breadcrumbs.map((item, index) => {
          const isLast = index === breadcrumbs.length - 1;
          return (
            <li key={index}>
              {isLast ? (
                <span className="font-medium">{item.label}</span>
              ) : (
                <Link to={item.path || "#"}>{item.label}</Link>
              )}
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
};

export default Breadcrums;
