import React from "react";
import type { QuizControllerProps } from "../types";
import QuizInstructionLayout from "./QuizInstructionLayout";
import QuizLayout from "./QuizLayout";

export default function QuizLayoutController({
  stage,
  title,
  description,
  leftContent,
  rightContent,
  progressValue,
  navigation,
  instruction,
}: QuizControllerProps & { instruction?: React.ReactNode }) {
  console.log("quizcontroller");
  if (stage === "instruction") {
    console.log("this is an instruction thing");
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
  } else {
    console.log("this is NOT an instruction thing");
    return (
      <QuizLayout
        title={title}
        description={description}
        leftContent={leftContent}
        //progress bar lol
        progressValue={progressValue}
        rightContent={rightContent}
        navigation={navigation}
      />
    );
  }
}
