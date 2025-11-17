import QuizCard from "../components/Quizcard";
import QuizLayout from "@/pages/user/quiz/components/QuizLayout";
import { useQuiz } from "../context/QuizProvider";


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

  if (!quiz) return <div>Loading...</div>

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
          {currentSection.questions.map((question: any) => {
            if (question.question_type == "choice") {
              return (
                <QuizCard
                  key={question.id}
                  question={question}
                  isCheckbox={false}
                  selectedAnswers={selectedAnswers}
                  selectedCheckboxes={selectedCheckboxes}
                  onRadioChange={handleChoiceChange}
                  onCheckboxChange={handleCheckboxChange}
                />
              )
            } else {
              return (
                <QuizCard
                  key={question.id}
                  question={question}
                  isCheckbox={true}
                  selectedAnswers={selectedAnswers}
                  selectedCheckboxes={selectedCheckboxes}
                  onRadioChange={handleChoiceChange}
                  onCheckboxChange={handleCheckboxChange}
                />
              )
            }
          })}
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


