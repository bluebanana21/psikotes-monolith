import React from "react";
import QuizImage from "./QuizImage";
import QuizString from "./QuizString";
import type { QuestionType } from "../types";

export default function Question({ question }: { question: QuestionType }) {
  const { question_type, image, question_text } = question;

  switch (question_type) {
    case "image":
      return (
        <div className="w-full flex flex-col items-center justify-center min-h-40 max-h-40">
          {image && <QuizImage src={image} />}
        </div>
      );

    case "string":
      return (
        <div className="w-full">
          <QuizString text={question_text} />
        </div>
      );

    default:
      return (
        <div>
          <QuizString text={question_text} />
        </div>
      );
  }
}
