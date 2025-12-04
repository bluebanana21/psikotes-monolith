import { div } from "framer-motion/client";
import React from "react";
import ProgressBar from "../../hooks/progresbar";
import type { QuizIntructionBaseProps } from "./types";

export default function QuizInstructionCardBase ({
    title,
    description,
    Instructions,
    rightContent,
    leftContent,
    children,
    navigation
}: QuizIntructionBaseProps) {
    return (
        <div className="card flex flex-col bg-base-100 h-full shadow-sm ">
            
                <div className="p-6 space-y-1 shrink-0">
                    <h1 className="text-2xl font-bold">{title}</h1>
                    {description && (
                        <p className="text-xs text-base-content/60">{description}</p>
                    )}
                    <div className="space-y-4 text-sm leading-relaxed">
                        {Instructions}
                    </div>
                </div>

                <div className="flex-1 px-6 py-4 space-y-4 overflow-y-auto ">
                    {children}
                </div>

                <div className="p-4 shrink-0">
                    {navigation}
                </div>
        </div>
    )
}