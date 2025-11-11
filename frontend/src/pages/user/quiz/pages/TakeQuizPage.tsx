import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import QuizCard from "../components/Quizcard";
import QuizLayout from "@/pages/user/quiz/components/QuizLayout";
import Timer from "../components/Timer";
import { useQuiz } from "../context/QuizProvider";
import useTimer from "../hooks/useTimer";
import useAnswers from "../hooks/useAnswers";
import useSection from "../hooks/useSection";
import useQuizSubmit from "../hooks/useQuizSubmit";
import { section } from "framer-motion/client";


export default function TakeQuizPage() {
  const {
    quiz,
    currentStep,
    handleNext,
    handlePrevious,
    submitQuiz,
    selectedAnswers,
    selectedCheckboxes,
    handleChoiceChange,
    handleCheckboxChange,
  } = useQuiz();

  if(!quiz) return <div>Loading...</div>

  const currentSection = quiz.sections[currentStep];
  const isLastStep = currentStep === quiz.sections.length - 1;

  const isComplete = currentSection.questions.every((question: any) =>
    selectedAnswers[question.id] !== undefined 
  );
    

  return (
    <QuizLayout
      title={quiz.title}
      description={quiz.description}

      leftContent={
        <>
          {currentSection.questions.map((question: any) => (
            <QuizCard
              key={question.id}
              question={question}
              isCheckbox={false}
              selectedAnswers={selectedAnswers}
              selectedCheckboxes={selectedCheckboxes}
              onRadioChange={handleChoiceChange}
              onCheckboxChange={handleCheckboxChange}
            />
          ))}
          </>
      }

      rightContent={
        <div className="flex justify-between mt-6">
            <button
              type="button"
              className="btn btn-outline"
              onClick={handlePrevious}
              disabled={currentStep === 0}
            >
              Previous
            </button>

            {!isLastStep ? (
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleNext}
                disabled={!isComplete}
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => submitQuiz()}
                disabled={!isComplete}
              >
                Submit
              </button>
            )}
          </div>
      }
          
      
    />
  );
}


