import { Link } from "react-router-dom";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { div, span } from "framer-motion/client";
import { useEffect, useState } from "react";

const Breadcrums = () => {
    const { breadcrumbs } = useBreadcrumb();
    const [navHeight, setNavHeight] = useState(0);

    useEffect(() => {
        const nav = document.getElementById("app-navbar");
        if (!nav) return;

        const updateHeight = () => setNavHeight(nav.getBoundingClientRect().height);

        updateHeight();

        const observer = new ResizeObserver(updateHeight);
        observer.observe(nav);

        return () => observer.disconnect();
    }, []);

    if (!breadcrumbs.length) return null;

    return (
    <div className="sticky bg-primary-slate border-b border-base-200 z-1  px-6 py-2 breadcrumbs text-sm"
    style={{ top: navHeight }}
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
                )
            })}
        </ul>
    </div>
    )
}

export default Breadcrums;