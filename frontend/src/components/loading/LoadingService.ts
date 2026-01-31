import { tr } from "framer-motion/client";
import { subscribe } from "node:diagnostics_channel";
import { wrap } from "node:module";
import React from "react";

type Listener = (count:number) => void;
let count = 0;
const listeners = new Set<Listener>();

export const LoadingService = {
    show() { count ++; listeners.forEach(l => l(count)); },
    hide() { count = Math.max(0, count-1); listeners.forEach(l => l (count)); },
    subscribe(l: Listener) { listeners.add(l); return () => listeners.delete(l); },
    getCount() { return count; },
    async wrap<T>(fn: () => Promise<T>) {
        try { this.show(); return await fn(); }
        finally { this.hide(); }
    }
};