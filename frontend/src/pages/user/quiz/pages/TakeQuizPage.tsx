import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import User from "../../../test/getUsers";
import QuizCard from "../components/Quizcard";
import { button } from "framer-motion/client";
import QuizLayout from "@/pages/user/quiz/components/QuizLayout";

interface SurveyType {
  id: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  sections: any[];
}

function Survey() {
  const [survey, setSurvey] = useState<SurveyType | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [selectedCheckboxes, setSelectedCheckboxes] = useState<
    Record<number, number[]>
  >({});
  const [currentStep, setCurrentStep] = useState(0);
  const [time, setTime] = useState(100);
  const { surveyId } = useParams();
  const submitButton = useRef<HTMLButtonElement>(null);
  const hasSubmitted = useRef(false);
  const navigate = useNavigate();

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (hasSubmitted.current) return;
    hasSubmitted.current = true;

    const radioAnswers = Object.entries(selectedAnswers).map(
      ([_, choiceId]) => ({
        questionChoiceId: choiceId,
      })
    );

    const checkboxAnswers = Object.entries(selectedCheckboxes).flatMap(
      ([_, choiceIds]) =>
        choiceIds.map((choiceId) => ({ questionChoiceId: choiceId }))
    );

    const combinedAnswers = [...radioAnswers, ...checkboxAnswers];

    try {
      const response = await fetch(
        `http://localhost:3005/api/send-test/${surveyId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            answerData: {
              surveyId: surveyId,
              answers: combinedAnswers,
            },
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem(`modul${surveyId}Done`, "true");
        navigate("/user/modul");
      } else {
        console.log("Failed to send survey");
      }
    } catch (error) {
      console.error("Survey sending error:", error);
    }
  };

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

  const handleNext = () => {
    if (survey && currentStep < survey.sections.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) setCurrentStep((prev) => prev - 1);
  };

  const handleSectionChange = (section: number) => {
    setCurrentStep(section - 1);
  }

  const isCurrentSectionComplete = () => {
    if (!survey) return false;
    const currentSection = survey.sections[currentStep];
    const isCheckbox = currentSection.id === 3 || currentSection.id === 4;
    return currentSection.questions.every((q: any) =>
      isCheckbox
        ? selectedCheckboxes[q.id]?.length === 2
        : selectedAnswers[q.id] !== undefined
    );
  };

  useEffect(() => {
    fetch(`http://localhost:3005/api/get-survey/${surveyId}`)
      .then((res) => res.json())
      .then((data) => setSurvey(data))
      .catch((err) => console.error("Error fetching survey:", err));

    if (Number(surveyId) === 1) setTime(3000);
    else setTime(1800);

    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev === 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [surveyId]);

  useEffect(() => {
    if (time === 0 && !hasSubmitted.current) handleSubmit();
  }, [time]);

  const completedSections = 
    survey?.sections.map((section,index) => {
      const isCheckbox = section.id === 3 || section.id === 4;
      const isComplete = section.questions.every((q: any) =>
        isCheckbox
          ? selectedCheckboxes[q.id]?.length === 2
          : selectedAnswers[q.id] !== undefined
        )
        return isComplete ? index + 1 : null
    })
    .filter((v) => v !== null) || [];

  if (!survey) return <div>survey not found</div>;

  const currentSection = survey.sections[currentStep];
  const isLastStep = currentStep === survey.sections.length - 1;

  return (
    <QuizLayout
      title={survey.title}
      description={survey.description}
      time={time}
      progress={Math.round((currentStep / survey.sections.length) * 100)}
      currentSection={currentStep + 1}
      totalSections={survey.sections.length}
      completedSections={completedSections}
      onSectionChange={handleSectionChange}

      leftContent={
        <>
          {currentSection.questions.map((question: any) => (
            <QuizCard
              key={question.id}
              question={question}
              isCheckbox={currentSection.id === 3 || currentSection.id === 4}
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
                disabled={!isCurrentSectionComplete}
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-outline"
                disabled={!isCurrentSectionComplete}
              >
                Submit
              </button>
            )}
          </div>
      }
          
      
    />
  );
}

export default Survey;
