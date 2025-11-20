import { div, span } from "framer-motion/client";
import React from "react";

type PaginationProps = {
  totalQuestions: number;
  currentQuestion: number;
  completedQuestions: number[];
  onQuestionChange: (question: number) => void;
  onSectionChange: (section: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({
  totalQuestions,
  currentQuestion,
  completedQuestions = [],
  onQuestionChange,
  onSectionChange,
}) => {
  const getButtonClass = (section: number) => {
    if (section === currentQuestion)
      return "btn-primary text-base-content shadow-lg shadow-blue-200";
    if (completedQuestions.includes(section))
      return "btn-success text-base-content hover:bg-green-600";
    return "btn-outline text-base-content hover:bg-blue-200 shadow-blue-200";
  };


  return (
    <div className="flex flex-col justify-start">
      <div className="grid grid-cols-1 grid-flow-row items-center gap-1 space-x-2">
        {Array.from({ length: totalQuestions }, (_, i) => i + 1).map((question) => (
          <button
            key={question}
            onClick={() => onQuestionChange(question)}
            className={`btn btn-md btn-outline rounded-md w-full transition-all duration-200 ${getButtonClass(question)}`}
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Pagination;
