import { div, span } from "framer-motion/client";
import React from "react";

type PaginationProps = {
  totalSections: number;
  currentSection: number;
  completedSections: number[];
  onSectionChange: (section: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({
  totalSections,
  currentSection,
  completedSections = [],
  onSectionChange,
}) => {
  const getButtonClass = (section: number) => {
    if (section === currentSection)
      return "btn-primary text-base-content shadow-lg shadow-blue-200";
    if (completedSections.includes(section))
      return "btn-success text-base-content hover:bg-green-600";
    return "btn-outline text-base-content hover:bg-blue-200 shadow-blue-200";
  };


  return (
    <div className="flex justify-start mt-4">
      <div className="flex items-center gap-1 space-x-2">
        {Array.from({ length: totalSections }, (_, i) => i + 1). map((section) => (
            <button
              key={section}
              onClick={() => onSectionChange(section)}
              className={`btn btn-md btn-outline rounded-md transition-all duration-200 ${getButtonClass(section)}`}
            >
                {section}
            </button>
        ))}
      </div>
    </div>
  );
};

export default Pagination;
