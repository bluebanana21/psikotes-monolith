import React, { useState } from "react";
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
  const {
    time,
    currentStep,
    handleSectionChange,
    quiz,
    selectedAnswers,
    selectedCheckboxes
  } = useQuiz();

  if (!quiz) return null;

  const totalSections = quiz.sections.length;
  const completedSections = quiz.sections.filter((section: any) => 
    section.question.every((question: any) =>
      selectedAnswers[question.id] !== undefined || 
      selectedCheckboxes[question.id]?.length > 0
    )
).length;

  return (
    <div className="bg-primary-slate px-6 md:px-20 py-10">
      <div id="header" className="text-center mb-4">
        <h1 className="text-3xl font-bold text-base-content">{title}</h1>
        {description && (
          <p className="text-sm text-base-content/70">{description}</p>
        )}
      </div>

      <div className="flex flex-col w-full md:flex-row gap-6 mt-6">
        <div className="flex-1 flex flex-col gap-6">{leftContent}</div>

        <div className="flex flex-col gap-6 w-full md:w-1/3">
          <div className="card bg-base-100 rounded-xl shadow-sm p-6 space-y-4">
            <h2 className="card-title text-lg font-semibold">{title}</h2>
            <div className="flex flex-col text-sm text-base-content space-y-2">
              <ProgressBar
                value={(completedSections / totalSections) * 100}
                label={`Section ${completedSections} of ${totalSections}`}
              />

              {rightContent && <div className="mt-2">{rightContent}</div>}
            </div>
          </div>

          <div>
            <Pagination
              totalSections={totalSections}
              currentSection={currentStep}
              completedSections={completedSections}
              onSectionChange={handleSectionChange}
            />
          </div>
          <div className="fixed bg-transparent bottom-5 right-5">
            <Timer/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizLayout;
