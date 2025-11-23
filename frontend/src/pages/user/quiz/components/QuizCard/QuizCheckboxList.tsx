import { label } from "framer-motion/client";
import React from "react";
import type { QuizCheckboxListProps } from "./types";
import type { ChoiceType } from "./types";

export default function QuizCheckboxList ({
    question,
    selectedAnswers,
    onCheckboxChange,
    max = 2,
}: QuizCheckboxListProps) {
    const selectedCount = selectedAnswers[question.id]?.length || 0;

    return (
        <>
            <p className="text-sm mb-2">
                Pilih tepat {max} opsi ({selectedCount}/{max})
            </p>

            <div className="grid auto-cols-fr grid-flow-col w-full gap-3">
                {question.choices.map(choice => {
                    const isChecked = selectedAnswers[question.id]?.includes(choice.id);
                    const isDisabled = !isChecked && selectedCount >= max;

                    return (
                        <label 
                        key={choice.id}
                        className={`quiz-option flex flex-col items-center justify-center rounded-lg w-full cursor-pointer ${isChecked && "quiz-option-selected"} 
                        ${isChecked && "quiz-option-selected"}
                        ${isDisabled && "opacity-40 cursor-not-allowed"
                        }`}    
                        
                        >
                            <input 
                            type="checkbox"
                            checked={isChecked}
                            disabled={isDisabled}
                            onChange={e =>
                                onCheckboxChange(question.id, choice.id, e.target.checked)
                            }
                            max={2}
                        />
                        {choice.image && (
                            <img src={choice.image} className="h-16 object-contain mb-1"/>
                        )}
                        <span>{choice.answers_choice}</span>
                        </label>
                    )
                })}
            </div>
        </>
    )
}