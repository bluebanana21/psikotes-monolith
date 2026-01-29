import { div } from "framer-motion/client";
import React from "react";
import type { QuizChoiceListProps } from "./types";
export default function QuizChoiceList({
  question,
  selectedAnswers,
  onRadioChange,
}: QuizChoiceListProps) {
  return (
    //mt masih belom semua bisa sama
    <div className="grid auto-cols-fr grid-flow-col w-full gap-3 p-10">
      {question.choices.map((choice) => (
        <label
          key={choice.id}
          className={`quiz-option flex flex-col items-center justify-center text-center transition cursor-pointer rounded-md p-2 w-full ${
            selectedAnswers[question.id] === choice.id && "quiz-option-selected"
          }`}
        >
          <input
            type="radio"
            checked={selectedAnswers[question.id] === choice.id}
            onChange={() => onRadioChange(question.id, choice.id)}
            className="hidden"
          />
          {choice.answer_choice}
          {choice.image && (
            <img src={choice.image} className="h-16 object-contain mb-1" />
          )}
        </label>
      ))}
    </div>
  );
}
