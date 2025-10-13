import AdminLayout from "@/layout/AdminLayout";
import { motion } from "framer-motion";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect } from "react";
import { label, path } from "framer-motion/client";

const Survey = () => {
    const { setBreadcrumbs } = useBreadcrumb();

    useEffect(() => {
        setBreadcrumbs([
            { label: "Survey", path: "/super-admin/super-survey"}
        ]);
    }, [setBreadcrumbs]);

    return (
    <div></div>
)
} 

export default Survey;
