import React from "react";
import { useState } from "react";
import type { QuizControllerProps } from "../types";
import QuizInstructionLayout from "./QuizInstructionLayout";
import QuizLayout from "./QuizLayout";

export default function QuizLayoutController({
  stage,
  title,
  description,
  leftContent,
  rightContent,
  navigation,
  instruction,
}: QuizControllerProps & { instruction?: React.ReactNode}) {
  console.log("quizcontroller")
  if (stage === "instruction") {
    return (
      <QuizInstructionLayout
        title={title}
        description={description}
        instructions={instruction}
        leftContent={leftContent}
        rightContent={rightContent}
        navigation={navigation}
      />
    );
  } 
    return (
      <QuizLayout
        title={title}
        description={description}
        leftContent={leftContent}
        rightContent={rightContent}
        navigation={navigation}
      />
    );
}
