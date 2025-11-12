import React from "react";
import { useState } from "react";

export default function useAnswers() {
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [selectedCheckboxes, setSelectedCheckboxes] = useState<
    Record<number, number[]>
  >({});

  const handleChoiceChange = (questionId: number, choiceId: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: choiceId }));
  };


const handleCheckboxChange = (
  questionId: number,
  choiceId: number,
  isChecked: boolean
) => {
  setSelectedCheckboxes((prev) => {
    const current = prev[questionId] || [];
    if (isChecked) {
      if (current.length >= 2) return prev;
      return { ...prev, [questionId]: [...current, choiceId] };
    } else {
      return {
        ...prev,
        [questionId]: current.filter((id) => id !== choiceId),
      };
    }
  });
};

    return { selectedAnswers, selectedCheckboxes, handleChoiceChange, handleCheckboxChange};
}