// import React from "react";
// import { useState } from "react";

// export default function useSection() {
//   const [currentStep, setCurrentStep] = useState(0);

//   const handleNext = (totalSections: number) => {
//     setCurrentStep((prev) => (prev < totalSections - 1 ? prev + 1 : prev));
//   };

//   const handlePrevious = () => {
//     setCurrentStep((prev) => (prev > 0 ? prev - 1 : prev));
//   };

//   const handleSectionChange = (section: number) => {
//     setCurrentStep(section - 0);
//   };

//   return {
//     currentStep,
//     setCurrentStep,
//     handleNext,
//     handlePrevious,
//     handleSectionChange,
//   };
// }
