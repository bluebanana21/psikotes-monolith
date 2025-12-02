import React from "react";
import QuizCheckboxList from "./QuizCheckboxList";
import QuizChoiceList from "./QuizChoiceList";
import QuizCardBase from "./QuizCardBase";
import QuizImage from "./QuestionsType/QuizImage";
import { defaultValueTypes } from "framer-motion";
import type { QuestionType } from "./types";
import Question from "./QuestionsType/Questions";

interface QuizCardProps {
  question: QuestionType;
  info?: string;
  isCheckbox: boolean;
  selectedAnswers?: Record<string | number, any>;
  selectedChange?: Record<string | number, any[]>;
  onRadioChange?: (questionId: any, choiceId: any) => void;
  onCheckboxChange?: (questionId: any, choiceId: any, checked: boolean) => void;

  title: string;
  description?: string;
  progressValue: number;
  progressLabel?: string;
  rightContent?: React.ReactNode;
  leftContent?: React.ReactNode;
  navigation?: React.ReactNode;
}

export default function QuizCard({
  question,
  info,
  isCheckbox,
  selectedAnswers,
  onRadioChange,
  onCheckboxChange,
  navigation,
  ...baseProps
}: QuizCardProps) {
  return (
    <QuizCardBase navigation={navigation} {...baseProps}>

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
        
      

      <div className="space-y-2 pt-4">
        {isCheckbox ? (
          <QuizCheckboxList
            question={question}
            selectedAnswers={selectedAnswers ?? {}}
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

    </QuizCardBase>
  );
}
