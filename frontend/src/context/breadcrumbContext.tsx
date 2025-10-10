import React, { Children, createContext, useContext, useState, } from "react";


type BreadcrumbItem = {
    label: string;
    path?: string;
};

type BreadcrumbContextType = {
    breadcrumbs: BreadcrumbItem[];
    setBreadcrumbs: (items: BreadcrumbItem[]) => void;
};

const BreadcrumbContext = createContext<BreadcrumbContextType | undefined>(undefined);

export const BreadcrumbProvider = ({ children }: { children: React.ReactNode}) => {
    const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbItem[]>([]);
    return (
        <BreadcrumbContext.Provider value= {{ breadcrumbs, setBreadcrumbs }}>
            {children}
        </BreadcrumbContext.Provider>
    );
};

export const useBreadcrumb = (items?: BreadcrumbItem[]) => {
    const context = useContext(BreadcrumbContext);
    if (!context) {
        throw new Error("useBreadcrub must be used within a BreadcrumbProvider");
    }

    const { breadcrumbs, setBreadcrumbs } = context;
    if (items) setBreadcrumbs(items);
    return { breadcrumbs, setBreadcrumbs };
}