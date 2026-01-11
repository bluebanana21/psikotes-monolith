import React from "react";
import QuizCheckboxList from "./QuizCheckboxList";
import QuizChoiceList from "./QuizChoiceList";
import QuizCardBase from "./QuizCardBase";
import QuizImage from "./QuestionsType/QuizImage";
import { defaultValueTypes } from "framer-motion";
import type { QuestionType } from "./types";
import Question from "./QuestionsType/Questions";
import type { QuizInstructionMainProps } from "./types";
import { div } from "framer-motion/client";


export default function QuizInstructionCard({
  question,
  info,
  survey_instruction,
  isCheckbox,
  selectedAnswers,
  selectedCheckboxes,
  onRadioChange,
  onCheckboxChange,
  navigation,
  ...baseProps
}: QuizInstructionMainProps) {
  console.info("Current section is checkbox", isCheckbox);
  console.log("quizinstructionmain bisa")
  return (
    <>
      <div className=" flex items-start justify-start mb-2 gap-5 p-4">

        <h3 className="font-medium mb-2">
          {question.noSoal || question.noSoal}.
        </h3>
        {info && (
          <p className="text-xs text-base-content/60 mb-4">{info}</p>)}

        {question.question_text && (
          <p>
            {question.question_text}
          </p>
        )}
      </div>

      {question.image && <QuizImage src={question.image} />}


      <div className="space-y-2">
        {isCheckbox ? (
          <QuizCheckboxList
            question={question}
            selectedCheckboxes={selectedCheckboxes ?? {}}
            onCheckboxChange={onCheckboxChange!}
          />
        ) : (
          <QuizChoiceList
            question={question}
            selectedAnswers={selectedAnswers ?? {}}
            onRadioChange={onRadioChange!}
          />
        )}
      </div>
    </>
  );
}
