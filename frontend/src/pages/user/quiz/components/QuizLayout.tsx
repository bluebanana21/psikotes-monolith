import React, { useState } from "react";
import Timer from "@/components/quiz/timer";
import ProgressBar from "@/components/quiz/progresbar";
import Pagination from "@/components/quiz/pagination";

type QuizLayoutProps = {
  title: string;
  description?: string;
  time: number;
  progress: number;
  currentSection: number;
  totalSections: number;
  completedSections: number[];
  onSectionChange: (section: number) => void;
  leftContent: React.ReactNode;
  rightContent?: React.ReactNode;
};



const QuizLayout: React.FC<QuizLayoutProps> = ({
  title,
  description,
  time,
  progress,
  currentSection,
  totalSections,
  completedSections = [],
  onSectionChange,
  leftContent,
  
  rightContent,
}) => {

  const [current, setCurrent] = useState(currentSection);
  const done = [1,2,3]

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
                value={(completedSections.length / totalSections) * 100}
                label={`Section ${completedSections} of ${totalSections}`}
              />

              {rightContent && <div className="mt-2">{rightContent}</div>}
            </div>
          </div>

          <div>
            <Pagination
              totalSections={totalSections}
              currentSection={currentSection}
              completedSections={completedSections}
              onSectionChange={onSectionChange}/>
          </div>
          <div className="fixed bg-transparent bottom-5 right-5">
            <Timer time={time} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizLayout;
