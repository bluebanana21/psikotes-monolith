import QuizCard from "../components/Quizcard";
import QuizLayout from "@/pages/user/quiz/components/QuizLayout";
import { useQuiz } from "../context/QuizProvider";
import Pagination from "../hooks/pagination";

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
  } = useQuiz();

  if (!quiz) return <div>Loading...</div>;

  const currentSection = quiz.sections[currentStep];
  const currentQuestions = currentSection.questions;
  const currentQuestion = currentQuestions[currentQuestionIndex];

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

  return (
    <QuizLayout
      title={quiz.title}
      description={quiz.description}
      leftContent={
        <>
          {currentQuestion.question_type === "choice" ? (
            <QuizCard
              key={currentQuestion.id}
              question={currentQuestion}
              isCheckbox={false}
              selectedAnswers={selectedAnswers}
              selectedCheckboxes={selectedCheckboxes}
              onRadioChange={handleChoiceChange}
              onCheckboxChange={handleCheckboxChange}
              title={quiz.title}
              description={quiz.description}
              progressValue={progressValue}
              progressLabel={progressLabel}
              navigation={
                <div className="flex justify-end gap-4 mt-10">
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 0 && currentQuestionIndex === 0}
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
          ) : (
            <QuizCard
              key={currentQuestion.id}
              question={currentQuestion}
              isCheckbox={true}
              selectedAnswers={selectedAnswers}
              selectedCheckboxes={selectedCheckboxes}
              onRadioChange={handleChoiceChange}
              onCheckboxChange={handleCheckboxChange}
              title={quiz.title}
              description={quiz.description}
              progressValue={progressValue}
              progressLabel={progressLabel}
              navigation={
                <div className="flex justify-end gap-4 mt-10">
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={handlePrevious}
                    disabled={currentStep === 0 && currentQuestionIndex === 0}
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
          )}
        </>
      }
      rightContent={
        <Pagination
          totalQuestions={questionsInCurrentSection}
          currentQuestion={currentQuestionIndex + 1}
          completedQuestions={completedQuestionsInSection}
          onQuestionChange={handleQuestionChange}
          onSectionChange={handleSectionChange}
        />
        //null 
        //  <Pagination
        //  current={current}
        //  totalQuestions={total}
        //  onQuestionChange={handlepage}}
        //  />
      }
    />
  );
}
