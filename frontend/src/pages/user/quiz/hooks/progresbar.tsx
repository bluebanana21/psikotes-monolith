import { p } from "framer-motion/client";
import React from "react";

type ProgressBarProps = {
    value: number
    label?: string 
}

const ProgressBar: React.FC<ProgressBarProps> = ({ value, label}) => {
    const progress = Math.min(Math.max(value, 0), 100)

    return (
        <div className="w-full max-w-xl mx-auto text-center space-y-2">
            <div className="flex gap-3 items-center">
            <progress 
                className=" progress progress-primary w-full h-3 rounded-xl"
                value={progress}
                max={100}
            >

                </progress>

            <span className="text-xs font-semibold text-base-content">
                {progress}%
            </span>
            </div>

            {label && <p className="text-sm font-medium text-base-content">{label}</p>}
        </div>
    );
};

export default ProgressBar;