import { h3 } from "framer-motion/client";
import React from "react";

type Item = {
    key: string;
    value: React.ReactNode;
};

type Props = {
    items:  Item[];
    title?: string;
    className?: string
    bordered?: boolean;
};

const DetailList: React.FC<Props> = ({ items, title, className = "", bordered = true }) => {
    return (
        <div className={`card flex-1 bg-base-100 shadow-sm rounded-xl border border-base-200 ${className}`}>
            <div className="card-body p-6">
                {title && 
                <h3 className="text-lg font-semibold mb-2 border-b border-base-300 pb-2 text-base-content/90">
                    {title}
                </h3>}

                <dl className="divide-y divide-base-200">
                    {items.map((it, idx) => (
                        <div
                           key={idx}
                           className="py-3 flex justify-between items-start hover:bg-base-200/50 rounded-lg transition-all"
                        >
                            <dt className="text-sm font-medium text-base-content flex items-center gap-2">
                                {/* ikon */}
                                <span className="w-2 h-2 rounded-sm bg-primary inline-block"/>
                                <span>{it.key}</span>
                            </dt>
                            <dd className="text-sm font-medium text-base-content text-right max-w-[60%] break-words">
                                {it.value}
                            </dd>
                           </div>
                    ))}
                </dl>
            </div>
        </div>
    )
}

export default DetailList;