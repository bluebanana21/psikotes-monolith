import QuizInstructionCard from "../components/QuizCard/QuizInstructionMain";
import QuizLayoutController from "../components/QuizCard/Layout/QuizLayoutController";
import { useQuiz } from "../context/QuizProvider";
import { useModal } from "../../../../components/modal/Modal_alert";
import Pagination from "../components/Pagination";
import { useEffect, useState } from "react";

export default function TakeQuizPage() {
  const {
    quiz,
    quizId,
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
    isInstructionStep,
  } = useQuiz();

  if (!quiz) return <div>Loading...</div>;
  if (!quizId) {
    return <div>Loading...</div>;
  }

  console.log(`===== LOATHE : ${quizId} =====`);

  const [instructionIndex, setInstructonIndex] = useState(0);
  const { confirm } = useModal();

  const currentSection = quiz.sections[currentStep];
  const currentQuestions = currentSection.questions;
  const currentInstructions = currentSection.surveyInstructions;
  const currentQuestion = currentQuestions[currentQuestionIndex];
  const instructionCount = currentInstructions?.length ?? 0;

  const handleNextWithConfirm = async () => {
    if (currentView === "instruction") {
      const ok = await confirm({
        title: "Mulai section",
        message:
          "Waktu akan langsung berjalan. Anda tidak bisa kembali ke instruksi",
        intent: "warning",
        confirmText: "Mulai mengerjakan",
        cancelText: "Lihat instruksi",
      });

      if (!ok) return;
    }

    handleNext();
  };

  const handleSubmitWithConfirm = async () => {
    const ok = await confirm({
      title: "Submit Quiz",
      message: "Jawaban quiz akan langsung tersimpan setelah disubmit",
      intent: "danger",
      confirmText: "Submit",
      cancelText: "Tinjau ulang",
    });

    if (!ok) return;

    await submitQuiz();
  };

  const handleNextInstruction = () => {
    if (!isLastInstruction) {
      setInstructonIndex((prev) => prev + 1);
    }
  };

  useEffect(() => {
    setInstructonIndex(0);
  }, [currentStep]);

  const handleStartQuiz = async () => {
    const ok = await confirm({
      title: "Mulai Quiz",
      message:
        "Jika anda menekan tombol mulai Timer akan berjalan dan instruksi tidak bisa diakses lagi.",
      intent: "warning",
      confirmText: "Mulai quiz",
      cancelText: "Lihat instruksi",
    });

    if (!ok) return;

    handleNext();
  };

  const handleNextSection = async () => {
    const ok = await confirm({
      title: "Lanjut ke Section Berikutnya",
      message:
        "Jika anda lanjut ke section berikutnya maka anda tidak bisa kembali ke section ini.",
      intent: "info",
      confirmText: "Lanjut Section",
      cancelText: "Tinjau ulang",
    });

    if (!ok) return;
    handleNext();
  };

  const handleUnansweredQuestion = async () => {
    const ok = await confirm({
      title: "Lanjut ke Section Berikutnya",
      message:
        "Ada beberapa soal yang belum diisi. Apakah anda yakin ingin melanjut",
      intent: "danger",
      confirmText: "Lanjut Section",
      cancelText: "Tinjau ulang",
    });

    if (!ok) return;
    handleNext();
  };

  const isLastInstruction = instructionIndex === instructionCount - 1;

  const isLastStep = currentStep === quiz.sections.length - 1;

  const isLastQuestion = currentQuestionIndex === currentQuestions.length - 1;

  const isCurrentQuestionAnswered =
    selectedAnswers[currentQuestion.id] !== undefined || // Kosong jawabannya
    (selectedCheckboxes[currentQuestion.id]?.length ?? 0) > 0; // Ada jawaban

  const bothOptionsSelected =
    (selectedCheckboxes[currentQuestion.id]?.length ?? 0) >= 2;

  const isSectionComplete: boolean = currentQuestions.every(
    (question: any) =>
      selectedAnswers[question.id] !== undefined ||
      (selectedCheckboxes[question.id]?.length ?? 0) > 0,
  );

  const questionsInCurrentSection = currentSection.questions.length;

  const isLastSection = currentStep === quiz.sections.length - 1;

  // ngitung soal selsai dalam current section
  const completedQuestionsInSection = currentSection.questions
    .map((question: any, index: number) => {
      const hasAnswer =
        selectedAnswers?.[question.id] !== undefined ||
        (selectedCheckboxes?.[question.id]?.length ?? 0) > 0;
      return hasAnswer ? index + 1 : null; // ngitung no soal - 1
    })
    .filter((v: number | null): v is number => v !== null);

  const instructionNode = currentInstructions ? currentInstructions : null;

  let isCheckbox =
    currentQuestion.question_type == "multi-choice" ? true : false;

  const questionNode = (
    <QuizInstructionCard
      key={currentQuestion.id}
      question={currentQuestion}
      isCheckbox={currentQuestion.question_type === "multi-choice"}
      selectedAnswers={selectedAnswers}
      selectedCheckboxes={selectedCheckboxes}
      onRadioChange={handleChoiceChange}
      onCheckboxChange={handleCheckboxChange}
    />
  );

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
        // Navigation Requirements for First Qiz
        <div className="flex justify-end gap-4">
          <button
            type="button"
            className="btn btn-outline"
            onClick={handlePrevious}
            disabled={
              (currentStep === 0 && currentQuestionIndex == 0) ||
              currentQuestionIndex === 0
            }
          >
            Previous
          </button>

          {currentView === "instruction" &&
            !isCheckbox &&
            isLastQuestion &&
            quizId == 1 && (
              <button className="btn btn-primary" onClick={handleStartQuiz}>
                Start Quiz
              </button>
            )}

          {currentView === "instruction" && !isCheckbox && !isLastQuestion && (
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleNext}
              disabled={!isCurrentQuestionAnswered}
            >
              Next
            </button>
          )}

          {currentView == "instruction" && isCheckbox && isLastQuestion && (
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleNext}
              disabled={!bothOptionsSelected}
            >
              Start Quiz
            </button>
          )}

          {currentView == "instruction" && isCheckbox && !isLastQuestion && (
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleNext}
              disabled={!bothOptionsSelected}
            >
              Next
            </button>
          )}

          {currentView == "quiz" && isCheckbox && isLastQuestion && (
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleNext}
              disabled={!bothOptionsSelected}
            >
              Next Section
            </button>
          )}

          {currentView == "quiz" && isCheckbox && !isLastQuestion && (
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleNext}
              disabled={!bothOptionsSelected}
            >
              Next
            </button>
          )}

          {currentView === "quiz" &&
            !isCheckbox &&
            !isLastQuestion &&
            quizId == 1 && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleNext}
                // disabled={!isCurrentQuestionAnswered}
              >
                Next
              </button>
            )}
          {/* 
          {currentView === "quiz" &&
            isLastQuestion &&
            !isCheckbox &&
            !isLastSection &&
            !isSectionComplete &&
            quizId == 1 && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleUnansweredQuestion}
                // disabled={!isSectionComplete}
              >
                Next Section
              </button>
            )} */}

          {currentView === "quiz" &&
            isLastQuestion &&
            !isCheckbox &&
            !isLastSection &&
            quizId == 1 && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleNextSection}
                disabled={!isSectionComplete}
              >
                Next Section
              </button>
            )}

          {currentView === "quiz" &&
            isLastQuestion &&
            !isCheckbox &&
            isLastSection &&
            quizId == 1 && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleSubmitWithConfirm}
                // disabled={!isSectionComplete}
              >
                Submit
              </button>
            )}

          {/* Navigation Requirements for Second Quiz */}

          {currentView === "instruction" &&
            !isCheckbox &&
            isLastQuestion &&
            quizId == 2 && (
              <button
                className="btn btn-primary"
                onClick={handleStartQuiz}
                disabled={!isCurrentQuestionAnswered}
              >
                Start Quiz
              </button>
            )}

          {currentView === "quiz" &&
            !isCheckbox &&
            !isLastQuestion &&
            quizId == 2 && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleNext}
                disabled={!isCurrentQuestionAnswered}
              >
                Next
              </button>
            )}

          {currentView === "quiz" &&
            isLastQuestion &&
            !isCheckbox &&
            !isLastSection &&
            // !isSectionComplete &&
            quizId == 2 && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleUnansweredQuestion}
                disabled={!isSectionComplete}
              >
                Next Section
              </button>
            )}

          {currentView === "quiz" &&
            isLastQuestion &&
            !isCheckbox &&
            isLastSection &&
            quizId == 2 && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleSubmitWithConfirm}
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
