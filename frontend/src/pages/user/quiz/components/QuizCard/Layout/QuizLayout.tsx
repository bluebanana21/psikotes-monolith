import React from "react";
import Timer from "@/pages/user/quiz/components/Timer";
import ProgressBar from "@/pages/user/quiz/hooks/progresbar";
import Pagination from "../../Pagination";
import { useQuiz } from "../../../context/QuizProvider";
import type { QuizLayoutProps } from "../types";
import QuizCardBase from "../QuizCardBase";


export default function QuizLayout ({
  title,
  description,
  progressValue,
  progressLabel,
  leftContent,
  rightContent,
  navigation
}: QuizLayoutProps) {
      console.log("quizlayout")
  return (
    <div className="bg-primary-slate min-h-screen px-4 md:px-12 py-6">
      <div 
        className="
        grid grid-cols-1
        lg:grid-cols-[1fr_230px]
        w-full 
        gap-20">

          <div className="w-full min-h-[75vh]">
            <QuizCardBase
              title={title}
              description={description}
              progressValue={progressValue}
              progressLabel={progressLabel}
              navigation={navigation}
            >
              {leftContent}
            </QuizCardBase>
          </div>

        {rightContent && (
          <aside className="hidden lg:flex flex-col w-[230px] shrink-0 space-y-4">
            {rightContent}
          </aside>
        )}
      </div>
    </div>
  );
};
