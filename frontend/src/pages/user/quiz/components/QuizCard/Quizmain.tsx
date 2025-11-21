import React from "react"
import QuizCheckboxList from "./QuizCheckboxList"
import QuizChoiceList from "./QuizChoiceList"
import QuizCardBase from "./QuizCardBase"
import QuizImage from "./QuizImage"
import { defaultValueTypes } from "framer-motion"
import type { QuestionType } from "./types"

interface QuizCardProps {
  question: QuestionType;
  info?: string;
  isCheckbox: boolean;
  selectedAnswers?: Record<string | number, any>;
  selectedChange?: Record<string | number, any[]>;
  onRadioChange?: (questionId: any, choiceId: any) => void;
  onCheckboxChange?: (questionId: any, choiceId: any, checked: boolean) => void

  title: string;
  description?: string;
  progressValue: number;
  progressLabel?: string;
  rightContent?: React.ReactNode;
  leftContent?: React.ReactNode;
  navigation?: React.ReactNode;
}

export default function QuizCard ({
  question,
  info,
  isCheckbox,
  selectedAnswers,
  onRadioChange,
  onCheckboxChange,
  ...baseProps
}: QuizCardProps) {
  return(
    <QuizCardBase {...baseProps}>
      <h3 className="font-medium mb-2">{question.noSoal || question.noSoal}</h3>

      {info && (
        <p className="text-xs text-base-content/60 mb-2">{info}</p>
      )}

      {question.image && <QuizImage src={question.image}/>}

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
    </QuizCardBase>
  )
}