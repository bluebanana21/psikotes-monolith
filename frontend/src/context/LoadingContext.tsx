import React, { createContext, useContext, useEffect, useState } from "react";
import { LoadingService } from "@/components/loading/LoadingService";


const LoadingContext = createContext({
    isLoading: false,
    show: () => {},
    hide: () => {},
    wrap: async <T,>(f: () => Promise<T>) => Promise.resolve<T>(null as any),
});

export const LoadingProvider: React.FC<{children:any}> = ({ children }) => {
    const [count, setCount] = useState(LoadingService.getCount());
    useEffect (() => {
        const unsub = LoadingService.subscribe((c) => setCount(c));
        return unsub;
    }, []);
    const ctx = {
        isLoading: count > 0,
        show: () => LoadingService.show(),
        hide: () => LoadingService.hide(),
        wrap: async <T,>(f : () => Promise<T>) => LoadingService.wrap(f),
    };
    return <LoadingContext.Provider value={ctx}>{children}</LoadingContext.Provider>
    
};

export const useLoading = () => useContext(LoadingContext);