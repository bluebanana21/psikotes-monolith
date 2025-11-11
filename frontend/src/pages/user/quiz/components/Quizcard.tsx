import { number } from "framer-motion";
import { div } from "framer-motion/client";
import React from "react";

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
};

const QuizCard: React.FC<QuizCardProps> = ({
  question,
  isCheckbox,
  selectedAnswers,
  selectedCheckboxes,
  onRadioChange,
  onCheckboxChange,
}) => {
  const selectedCount = selectedCheckboxes[question.id]?.length || 0;

  //disini ada yang bug ";"
  return (
    <div className="card bg-base-100 shadow-sm mb-5">
      <div className="card-body p-4">
        <h3 className="font-medium mb-2">{question.noSoal}</h3>
        {isCheckbox && (
          <p className="text-sm text-base-content mb-2">
            Pilih tepat 2 opsi ({selectedCount}/2)
          </p>
        )}
        ;
        {question.image && (
          <img
            src={question.image}
            alt="question"
            className="h-32 w-auto object-contain mx-auto mb-4 rounded-md"
          />
        )}
        ;
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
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
                      className="h-16 obhect-contain mb-1"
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
                      className="h-16 obhect-contain mb-1"
                    />
                  )}
                  <span className="text-sm">{choice.answer_choice}</span>
                </label>
              );
            }
          })}
        </div>
      </div>
    </div>
  );
};

export default QuizCard;
