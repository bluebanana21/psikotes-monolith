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
  console.log("quizinstructionmain bisa");
  return (
    <>
      <div className="px-2 text-sm leading-relaxed">
        {question.questionInstructions &&
        typeof question.questionInstructions === "string" ? (
          <div
            className="prose border-1 border-red-700 bg-red-200/50 opacity-90 rounded-2xl max-w-none mt-5 p-2"
            dangerouslySetInnerHTML={{ __html: question.questionInstructions }}
          ></div>
        ) : (
          question.questionInstructions
        )}
      </div>
      <div className=" flex items-start justify-start mb-2 gap-5 p-4">
        <h1 className="font-medium mb-2 text-xl">
          {question.noSoal || question.noSoal}.
        </h1>
        {/* {info && <h1 className="text-xs text-base-content/60 mb-4">{info}</h1>} */}

        {question.question_text && (
          <h1 className="text-xl">{question.question_text}</h1>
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
