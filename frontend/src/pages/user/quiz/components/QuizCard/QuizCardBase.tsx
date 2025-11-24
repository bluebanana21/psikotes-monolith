import { div } from "framer-motion/client";
import React from "react";
import ProgressBar from "../../hooks/progresbar";
import type { QuizCardBaseProps } from "./types";

export default function QuizCardBase ({
    title,
    description,
    progressValue,
    progressLabel,
    rightContent,
    leftContent,
    children,
    navigation
}: QuizCardBaseProps) {
    return (
        <div className="card bg-base-100 shadow-sm mb-5">
            <div className="card-body p-4 min-h-160">

                <div className="card rounded-xl p-6 space-y-4">
                    <h1 className="text-2xl font-bold">{title}</h1>

                    {description && (
                        <p className="text-xs text-base-content/60">{description}</p>
                    )}

                    <ProgressBar value={progressValue * 100} label={progressLabel} />

                    {rightContent}
                </div>

                {children}

                {navigation}
            </div>
        </div>
    )
}