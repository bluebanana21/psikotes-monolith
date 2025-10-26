import { ul } from "framer-motion/client";
import React, { type ReactInstance } from "react";
import { LiaClipboardCheckSolid, LiaFlagCheckeredSolid, LiaUserPlusSolid } from "react-icons/lia";

type StepsProps = {
    currentStep: number;
};

const steps = [
    { label: "Register", icon: <LiaUserPlusSolid/>},
    { label: "Modul 1", icon: <LiaClipboardCheckSolid/>},
    { label: "Modul 2", icon: <LiaClipboardCheckSolid/>},
    { label: "Finish", icon: <LiaFlagCheckeredSolid/>},
];

const StepsProgress: React.FC<StepsProps> = ({ currentStep }) => {
    return (
        <ul className="steps steps-horizontal w-full justify-center mt-6 steps-thin">
            
            {steps.map((step, index) => (
                <li
                key={step.label}
                className={`step ${index < currentStep ? 'step-success' : ''}`}
                >
                <span className="step-icon text-lg">
                {step.icon}
                </span>
                
                <span className="text-xs block text-base-content">{step.label}</span>
                
                </li>
            ))}
        </ul>
    )
}

export default StepsProgress;