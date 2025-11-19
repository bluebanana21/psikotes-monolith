import React from "react";
import Timer from "@/pages/user/quiz/components/Timer";
import ProgressBar from "@/pages/user/quiz/hooks/progresbar";
import Pagination from "@/pages/user/quiz/hooks/pagination";
import { useQuiz } from "../context/QuizProvider";

type QuizLayoutProps = {
  title: string;
  description?: string;
  leftContent: React.ReactNode;
  rightContent?: React.ReactNode;
};

const QuizLayout: React.FC<QuizLayoutProps> = ({
  title,
  description,
  leftContent,
  rightContent,
}) => {
  const context = useQuiz();
  const {
    time,
    currentStep,
    currentQuestionIndex,
    handleQuestionChange,
    handleSectionChange,
    quiz,
    selectedAnswers,
    selectedCheckboxes,
  } = context;

  
  return (
    <div className="bg-primary-slate px-6 md:px-20 py-5">
      
      <div className="flex w-full gap-6">
        <div className="flex-1">{leftContent}</div>

        <div className="flex flex-col w-1/4 gap-4">{rightContent}</div>
      </div>
    </div>
  );
};

export default QuizLayout;
