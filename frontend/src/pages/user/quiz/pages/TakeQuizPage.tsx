import QuizCard from "../components/QuizCard/Quizmain";
import QuizInstructionCard from "../components/QuizCard/QuizInstructionMain";
import QuizLayout from "@/pages/user/quiz/components/QuizCard/Layout/QuizLayout";
import QuizLayoutController from "../components/QuizCard/Layout/QuizLayoutController";
import QuizInstructionLayout from "../components/QuizCard/Layout/QuizInstructionLayout";
import { useQuiz } from "../context/QuizProvider";
import Pagination from "../components/Pagination";
import { useState } from "react";

export default function TakeQuizPage() {
  const {
    quiz,
    currentStep,
    currentQuestionIndex,
    handleNext,
    handlePrevious,
    submitQuiz,
    handleQuestionChange,
    handleSectionChange,
    selectedAnswers,
    selectedCheckboxes,
    handleChoiceChange,
    handleCheckboxChange,
    progressValue,
    progressLabel,
    currentView,
    isInstructionStep
  } = useQuiz();

  if (!quiz) return <div>Loading...</div>;

  const currentSection = quiz.sections[currentStep];
  const currentQuestions = currentSection.questions;
  const currentInstructions = currentSection.surveyInstructions;
  const currentQuestion = currentQuestions[currentQuestionIndex];
  const [stage, setstage] = useState<"instruction" | "quiz">("instruction")

  //ambigu disini
  const isLastStep = currentStep === quiz.sections.length - 1;

  const isLastQuestionInSection =
    currentQuestionIndex === currentQuestions.length - 1;

  const isCurrentQuestionAnswered =
    selectedAnswers[currentQuestion.id] !== undefined ||
    (selectedCheckboxes[currentQuestion.id]?.length ?? 0) > 0;

  const isSectionComplete = currentQuestions.every(
    (question: any) =>
      selectedAnswers[question.id] !== undefined ||
      (selectedCheckboxes[question.id]?.length ?? 0) > 0
  );

  const questionsInCurrentSection = currentSection.questions.length;

  // ngitung soal selsai dalam section current
  const completedQuestionsInSection = currentSection.questions
    .map((question: any, index: number) => {
      const hasAnswer =
        selectedAnswers?.[question.id] !== undefined ||
        (selectedCheckboxes?.[question.id]?.length ?? 0) > 0;
      return hasAnswer ? index + 1 : null; // ngitung no soal - 1
    })
    .filter((v: number | null): v is number => v !== null);

  const instructionNode = currentInstructions ? (
    currentInstructions
  ) : null;

  const questionNode = (
    <QuizInstructionCard
      key={currentQuestion.id}
      question={currentQuestion}
      isCheckbox={currentQuestion.question_type === "checkbox"}
      selectedAnswers={selectedAnswers}
      selectedCheckboxes={selectedCheckboxes}
      onRadioChange={handleChoiceChange}
      onCheckboxChange={handleCheckboxChange} />
  )

  return (
    <QuizLayoutController
      stage={isInstructionStep ? "instruction" : "quiz"}
      title={quiz.title}
      description={quiz.description}
      progressValue={progressValue}
      progressLabel={progressLabel}

      instruction={instructionNode}

      leftContent={questionNode}

      rightContent={
        <Pagination
          totalQuestions={questionsInCurrentSection}
          currentQuestion={currentQuestionIndex + 1}
          completedQuestions={completedQuestionsInSection as number[]}
          onQuestionChange={handleQuestionChange}
          onSectionChange={handleSectionChange}
        />
      }

      navigation={
        <div className="flex justify-end gap-4">
          <button
            type="button"
            className="btn btn-outline"
            onClick={handlePrevious}
            disabled={(currentStep === 0 && currentQuestionIndex == 0) || currentQuestionIndex === 0}
          >
            Previous
          </button>

          {!isLastStep || !isLastQuestionInSection ? (
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleNext}
              disabled={!isCurrentQuestionAnswered}
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => submitQuiz()}
              disabled={!isSectionComplete}
            >
              Submit
            </button>
          )}
        </div>
      }
    />
  );
}
