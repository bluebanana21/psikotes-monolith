import { div } from "framer-motion/client";
import React from "react";
import ProgressBar from "../progresbar";
import type { QuizIntructionBaseProps } from "./types";

export default function QuizInstructionCardBase({
  title,
  description,
  surveyInstructions,
  rightContent,
  leftContent,
  children,
  navigation,
}: QuizIntructionBaseProps) {
  console.log("quizinstructionbasebisa");
  return (
    <div className="card flex flex-col bg-base-100 h-full shadow-sm ">
      <div className="px-8 mt-4 space-y-1 shrink-0">
        <h1 className="text-2xl font-bold">
          {title} {description ? `${description}` : ""}
        </h1>
      </div>

      <div className="flex-1 px-6 space-y-2 overflow-y-auto ">{children}</div>

      <div className="p-4 shrink-0">{navigation}</div>
    </div>
  );
}
