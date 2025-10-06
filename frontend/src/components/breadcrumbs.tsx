import { Link } from "react-router-dom";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { div, span } from "framer-motion/client";

const Breadcrums = () => {
    const { breadcrumbs } = useBreadcrumb();

    if (!breadcrumbs.length) return null;

    return (
    <div className="breadcrumbs text-sm mb-4">
        <ul>
            {breadcrumbs.map((item, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                    <li key={index}>
                        {isLast ? (
                            <span className="font-medium">{item.label}</span>
                        ) : (
                            <Link to={item.path || "#"}>{}item.label</Link>
                        )}
                    </li>
                )
            })}
        </ul>
    </div>
    )
}

export default Breadcrums;