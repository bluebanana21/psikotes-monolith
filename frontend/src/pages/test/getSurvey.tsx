import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from 'react-router-dom';
import User from "./getUsers";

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
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [selectedCheckboxes, setSelectedCheckboxes] = useState<Record<number, number[]>>({});
  const [currentStep, setCurrentStep] = useState(0);
  const [time, setTime] = useState(100);
  const { surveyId } = useParams();
  const submitButton = useRef<HTMLButtonElement>(null)
  const hasSubmitted = useRef(false)
  const navigate = useNavigate()

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) {

      e.preventDefault();
    }

    if (hasSubmitted.current) {
      return;
    }
    hasSubmitted.current = true;

    console.log("Submitting form")

    const radioAnswers = Object.entries(selectedAnswers).map(([questionId, choiceId]) => ({
      questionChoiceId: choiceId
    }));

    const checkboxAnswers = Object.entries(selectedCheckboxes).flatMap(([questionId, choiceIds]) =>
      choiceIds.map(choiceId => ({
        questionChoiceId: choiceId
      }))
    );

    const combinedAnswers = [...radioAnswers, ...checkboxAnswers];

    try {
      const response = await fetch(`http://localhost:3005/api/send-test/${surveyId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,

        },
        body: JSON.stringify({
          answerData: {
            surveyId: surveyId,
            answers: combinedAnswers
          }
        })
      });

      if (response.ok) {
        const data = await response.json();
        console.log("survey successfully sent");
        console.log(data);
        localStorage.setItem(`modul${surveyId}Done`, "true");
        navigate("/user/modul")
      } else {
        console.log("You fucked up!!!");
      }
    } catch (error) {
      console.error("survey sending error: ", error);
    }
  };

  const handleChoiceChange = (questionId: number, choiceId: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: choiceId
    }));
  };

  const handleCheckboxChange = (questionId: number, choiceId: number, isChecked: boolean) => {
    setSelectedCheckboxes(prev => {
      const currentSelections = prev[questionId] || [];

      if (isChecked) {
        if (currentSelections.length >= 2) {
          return prev;
        }
        return {
          ...prev,
          [questionId]: [...currentSelections, choiceId]
        };
      } else {
        // Remove the unchecked choice
        return {
          ...prev,
          [questionId]: currentSelections.filter(id => id !== choiceId)
        };
      }
    });
  };

  const handleNext = () => {
    if (survey && currentStep < survey.sections.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const isCurrentSectionComplete = () => {
    if (!survey) return false;
    const currentSection = survey.sections[currentStep];

    // Check if section uses checkboxes (sections 3 and 4)
    const isCheckboxSection = currentSection.id === 3 || currentSection.id === 4;

    return currentSection.questions.every((question: any) => {
      if (isCheckboxSection) {
        // For checkbox sections, require exactly 2 selections
        return selectedCheckboxes[question.id]?.length === 2;
      } else {
        // For radio sections, require 1 selection
        return selectedAnswers[question.id] !== undefined;
      }
    });
  };

  let element: HTMLElement = document.getElementsByName('submit-btn')[0] as HTMLElement;

  useEffect(() => {

    fetch(`http://localhost:3005/api/get-survey/${surveyId}`)
      .then((res) => res.json())
      .then((data) => {
        setSurvey(data);
      })
      .catch(error => console.error(`Error fetching survey: ${error}`));

    {/* INI Kode buat Timer survey CIFT 50 menit, Kostick 30 menit, ngitngnya pake detij*/ }
    if (Number(surveyId) == 1) {
      setTime(3000)
    } else {
      setTime(1800)
    }

    let timer = setInterval(() => {
      setTime((time) => {
        if (time === 0) {
          clearInterval(timer);
          return 0;
        } else return time - 1
      })
    }, 1000)

    return () => clearInterval(timer)

  }, [surveyId]);

  useEffect(() => {
    if (time === 0 && !hasSubmitted.current) {
      console.log("Auto submit form");
      handleSubmit();
    }
  }, [time])


  if (!survey) return <div>survey not found</div>;

  const currentSection = survey.sections[currentStep];
  const isLastStep = currentStep === survey.sections.length - 1;

  return (
    <div className="items-center flex justify-center min-h-screen bg-primary-slate">
      <div>
        <h1>{survey.title}</h1>
        <p>{survey.description}</p>

        {/* INI TAMPILAN BUAT TIMER */}
        <h1>Time left: {`${Math.floor(time / 60)}`.padStart(2, '0')}:
          {`${time % 60}`.padStart(2, '0')}</h1>

        <div className="flex items-center justify-between mb-2">
          <span>
            Section {currentStep + 1} of {survey.sections.length}
          </span>
          <span>
            {Math.round(((currentStep) / survey.sections.length) * 100)}% complete
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep) / survey.sections.length) * 100}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-base-100 border border-base-200 p-6 rounded-lg">
        <div key={currentSection.id}>
          {currentSection.questions.map((question: any) => {
            const isCheckboxQuestion = currentSection.id === 3 || currentSection.id === 4;
            const selectedCount = selectedCheckboxes[question.id]?.length || 0;

            return (
              <div key={question.id} className="card-border bg-blue-100 rounded-md border-zinc-600 mb-4 p-4">
                <h3 className="font-medium mb-2">{question.noSoal}</h3>
                {isCheckboxQuestion && (
                  <p className="text-sm text-gray-600 mb-2">
                    Select exactly 2 options ({selectedCount}/2 selected)
                  </p>
                )}
                {question.image && (
                  <img
                    src={question.image}
                    className="h-8 md:h-24 lg:h-40 object-cover border-1 rounded-md border-zinc-600 mb-4"
                    alt="question"
                  />
                )}

                <div className="grid grid-flow-row grid-cols-6 gap-1">
                  {question.choices.map((choice: any) => {
                    if (isCheckboxQuestion) {
                      const isChecked = selectedCheckboxes[question.id]?.includes(choice.id) || false;
                      const isDisabled = !isChecked && selectedCount >= 2;

                      return (
                        <div key={choice.id}>
                          <input
                            type="checkbox"
                            id={`choice-${choice.id}`}
                            checked={isChecked}
                            disabled={isDisabled}
                            onChange={(e) => handleCheckboxChange(question.id, choice.id, e.target.checked)}
                          />
                          <label htmlFor={`choice-${choice.id}`} className={isDisabled ? 'opacity-50' : ''}>
                            <p>{choice.answer_choice}</p>
                            {choice.image && (
                              <img
                                src={choice.image}
                                className="w-8 md:w-24 lg:w-40 object-cover border-1 rounded-md border-zinc-600 aspect-square"
                                alt={`Choice ${choice.answer_choice}`}
                              />
                            )}
                          </label>
                        </div>
                      );
                    } else {
                      return (
                        <div key={choice.id}>
                          <input
                            type="radio"
                            id={`choice-${choice.id}`}
                            name={`question-${question.id}`}
                            checked={selectedAnswers[question.id] === choice.id}
                            onChange={() => handleChoiceChange(question.id, choice.id)}
                          />
                          <label htmlFor={`choice-${choice.id}`}>
                            <p>{choice.answer_choice}</p>
                            {choice.image && (
                              <img
                                src={choice.image}
                                className="w-8 md:w-24 lg:w-40 object-cover border-1 rounded-md border-zinc-600 aspect-square"
                                alt={`Choice ${choice.answer_choice}`}
                              />
                            )}
                          </label>
                        </div>
                      );
                    }
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-between">
          <button
            type="button"
            className="btn btn-primary disabled:opacity-45 disabled:cursor-not-allowed"
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            Previous
          </button>
          {!isLastStep ? (
            <button
              type="button"
              className="btn btn-primary disabled:opacity-45 disabled:cursor-not-allowed"
              onClick={handleNext}
              disabled={!isCurrentSectionComplete()}
            >
              Next
            </button>
          ) : (
            <button
              name="submit-btn"
              ref={submitButton}
              type="submit"
              className="btn btn-primary disabled:opacity-45 disabled:cursor-not-allowed"
              disabled={!isCurrentSectionComplete()}
            >
              Submit survey
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default Survey;
