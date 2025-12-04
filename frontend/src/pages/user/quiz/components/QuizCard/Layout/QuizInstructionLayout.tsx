import React from "react";
import Timer from "@/pages/user/quiz/components/Timer";
import ProgressBar from "@/pages/user/quiz/hooks/progresbar";
import Pagination from "../../Pagination";
import { useQuiz } from "../../../context/QuizProvider";
import type { QuizinstructionLayoutProps } from "../types";
import QuizInstructionCardBase from "../QuizInstructionCardBase";


export default function QuizInstructionLayout ({
  title,
  description,
  instructions,
  leftContent,
  rightContent,
  navigation
}: QuizinstructionLayoutProps ) {
 console.log("instructionlayout")
  return (
    <div className="bg-primary-slate min-h-screen px-4 md:px-12 py-6">

      <div 
        className="
        grid grid-cols-1
        lg:grid-cols-[1fr_230px]
        w-full 
        gap-20">

          <div className="w-full min-h-[75vh]">
            <QuizInstructionCardBase
              title={title}
              description={description}
              Instructions={instructions}
              navigation={navigation}
            >
              {leftContent} 
            </QuizInstructionCardBase>
          </div>

        {rightContent && (
          <aside 
            className="
              hidden lg:flex
              flex-col
              w-[230px]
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
