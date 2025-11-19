import React from "react";
import { Navigate } from "react-router-dom";
import ProgressBar from "../hooks/progresbar";

type Choice = {
  id: number;
  answer_choice: string;
  image?: string;
};

type Question = {
  id: number;
  noSoal: string;
  image?: string;
  choices: Choice[];
};

type QuizCardProps = {
  question: Question;
  isCheckbox: boolean;
  selectedAnswers: Record<number, number>;
  selectedCheckboxes: Record<number, number[]>;
  onRadioChange: (questionId: number, choiceId: number) => void;
  onCheckboxChange: (
    questionId: number,
    choiceId: number,
    isChecked: boolean
  ) => void;

  navigation?: React.ReactNode;
  title: string;
  description?: string;
  progressValue: Number;
  progressLabel: string;
  rightContent?: React.ReactNode;
};

const QuizCard: React.FC<QuizCardProps> = ({
  question,
  isCheckbox,
  selectedAnswers,
  selectedCheckboxes,
  onRadioChange,
  onCheckboxChange,
  navigation,
  title,
  description,
  progressLabel,
  progressValue,
  rightContent,

}) => {
  const selectedCount = selectedCheckboxes[question.id]?.length || 0;

  return (
    <div className="card bg-base-100 shadow-sm mb-5">
      <div className="card-body p-4">
        <h3 className="font-medium mb-2">{question.noSoal}</h3>
        <div className="card rounded-xl p-6 space-y-4">
            <h1 className="text-2xl font-bold text-base-content">{title}</h1>
            {description && (
              <p className="text-xs text-base-content/60">{description}</p>
            )}
            <div className="flex flex-col text-sm text-base-content space-y-2">
              <ProgressBar
                value={(completedSections.length / totalSections) * 100}
                label={`Section ${currentStep + 1} of ${totalSections}`}
              />
              {rightContent && <div className="mt-2">{rightContent}</div>}
            </div>
          </div>
        {isCheckbox && (
          <p className="text-sm text-base-content mb-2">
            Pilih tepat 2 opsi ({selectedCount}/2)
          </p>
        )}
        {question.image && (
          <img
            src={question.image}
            alt="question"
            className="h-42 w-auto object-contain mx-auto mb-4 rounded-md"
          />
        )}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 mt-5 gap-3">
          {question.choices.map((choice) => {
            if (isCheckbox) {
              const isChecked =
                selectedCheckboxes[question.id]?.includes(choice.id) || false;
              const isDisabled = !isChecked && selectedCount >= 2;
              return (
                <label
                  key={choice.id}
                  htmlFor={`choice-${choice.id}`}
                  className={`flex flex-col cursor-pointer items-center justify-center text-center transition border rounded-md p-2 
                                    ${
                                      isChecked
                                        ? "quiz-option-selected text-primary-content"
                                        : "bg-base-200 hover:bg-base-300"
                                    }
                                    ${
                                      isDisabled
                                        ? "opacity-40 cursor-not-allowed"
                                        : "quiz-option hover:"
                                    }`}
                >
                  <input
                    id={`choice-${choice.id}`}
                    type="checkbox"
                    checked={isChecked}
                    disabled={isDisabled}
                    onChange={(e) =>
                      onCheckboxChange(question.id, choice.id, e.target.checked)
                    }
                    className="hidden"
                  />
                  {choice.image && (
                    <img
                      src={choice.image}
                      alt="choice"
                      className="h-16 object-contain mb-1"
                    />
                  )}
                  <span className="text-sm">{choice.answer_choice}</span>
                </label>
              );
            } else {
              return (
                <label
                  key={choice.id}
                  htmlFor={`choice-${choice.id}`}
                  className={`flex flex-col items-center justify-center text-center transition cursor-pointer rounded-md p-2
                                        ${
                                          selectedAnswers[question.id] ===
                                          choice.id
                                            ? "quiz-option-selected text-primary-content"
                                            : "quiz-option hover:"
                                        }`}
                >
                  <input
                    id={`choice-${choice.id}`}
                    type="radio"
                    name={`question-${question.id}`}
                    checked={selectedAnswers[question.id] === choice.id}
                    onChange={() => onRadioChange(question.id, choice.id)}
                    className="hidden"
                  />
                  {choice.image && (
                    <img
                      src={choice.image}
                      alt="choice"
                      className="h-16 object-contain mb-1"
                    />
                  )}
                  <span className="text-sm">{choice.answer_choice}</span>
                </label>
              );
            }
          })}
        </div>
        {navigation && <div className="">{navigation}</div>}
      </div>
    </div>
  );
};

export default QuizCard;
