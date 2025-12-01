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

  return (
    <div className="bg-primary-slate min-h-screen px-4 md:px-12 py-6">
      
      <div 
        className="
        grid grid-cols-1
        lg:grid-cols-[1fr_280px]
        w-full 
        gap-8">

          <div className="w-full min-h-[75vh]">
            {leftContent}
          </div>

        {rightContent && (
          <aside 
            className="
              hidden lg:flex
              flex-col
              w-[280px]
              shrink-0
              space-y-4
              ">
                {rightContent}
              </aside>
        )}
      </div>
    </div>
  );
};

export default QuizLayout;
