import React, { useEffect, useState } from "react";
import { useParams } from 'react-router-dom';
interface SurveyType {
  id: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  sections: any[];
}

// Ambil id user masih belom itu mah dari frontend aja pas 
// udah digabungin semuanya, kayanya gampang idk tho

function Survey() {
  const [survey, setSurvey] = useState<SurveyType | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [currentStep, setCurrentStep] = useState(0);
  const { surveyId: surveyId } = useParams();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const answers = Object.entries(selectedAnswers).map(([questionId, choiceId]) => ({
      takerId: 1,
      questionChoiceId: choiceId
    }))


    console.log("sending answers: ", answers);

    try {
      const response = await fetch(`http://localhost:3005/api/send-test/${surveyId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },


        body: JSON.stringify({
          answerData: {
            takerId: 1,
            surveyId: surveyId,
            answers: answers
          }
        })

      });

      if (response.ok) {
        const data = await response.json();
        console.log("survey successfully sent");
        console.log(data)
      } else {
        console.log("You fucked up!!!")
      }
    } catch (error) {
      console.error("survey sending error: ", error);
    }
  }

  const handleChoiceChange = (questionId: number, choiceId: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: choiceId
    }))
  }

  const handleNext = () => {
    if (survey && currentStep < survey.sections.length - 1) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  }

  const isCurrentSectionComplete = () => {
    if (!survey) return false;
    const currentSection = survey.sections[currentStep];
    return currentSection.questions.every((question: any) => selectedAnswers[question.id] !== undefined)
  }

  useEffect(() => {

    fetch(`http://localhost:3005/api/get-survey/${surveyId}`)
      .then((res) => res.json())
      .then((data) => {
        setSurvey(data);

      }).catch(error => console.error(`Error fetching survey: ${error}`))
  }, [surveyId])

  if (!survey) return <div>survey not found</div>

  const currentSection = survey.sections[currentStep];
  const isLastStep = currentStep === survey.sections.length - 1;

  return (
    <div className="items-center flex justify-center min-h-screen bg-primary-slate">
      <div>
        <h1>{survey.title}</h1>
        <p>{survey.description}</p>

        <div className="flex items-center justify-between mb-2">
          <span>
            Section {currentStep + 1} of {survey.sections.length} test
          </span>
          <span>
            {Math.round(((currentStep) / survey.sections.length) * 100)}% complete
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: `${((currentStep) / survey.sections.length) * 100}%` }}>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-base-100 border border-base-200 p-6 rounded-lg">
        <div key={currentSection.id}>
          {currentSection.questions.map((question: any) => (
            <div key={question.id} className="card-border bg-blue-100 rounded-md border-zinc-600 mb-4">
              <h3 className="font-medium mb-2">{question.noSoal}</h3>
              {question.image && (
                <img src={question.image} className="h-8 md:h-24 lg:h-40 object-cover border-1 rounded-md border-zinc-600 mb-4" alt="question" />
              )}

              <div className="grid grid-flow-row grid-cols-6 gap-1">
                {question.choices.map((choice: any) => (
                  <div key={choice.id}>
                    <input type="radio" id={`choice-${choice.id}`} checked={selectedAnswers[question.id] === choice.id} onChange={() => handleChoiceChange(question.id, choice.id)} />
                    <label htmlFor={`choice-${choice.id}`}>
                      <p>{choice.answer_choice}</p>
                      {choice.image && (<img src={choice.image} className="w-8 md:w-24 lg:w-40 object-cover border-1 rounded-md border-zinc-600 aspect-square" alt={`Choice ${choice.answe_choice}`} />)}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between">
          <button type="button" className="btn btn-primary disabled:opacity-45 disabled:cursor-not-allowed" onClick={handlePrevious} disabled={currentStep === 0}>
            Previous
          </button>
          {!isLastStep ? (
            <button type="button" className="btn btn-primary disabled:opacity-45 disabled:cursor-not-allowed" onClick={handleNext} disabled={!isCurrentSectionComplete()}>
              Next
            </button>
          ) : (
            <button type="submit" className="btn btn-primary disabled:opacity-45 disabled:cursor-not-allowed" disabled={!isCurrentSectionComplete()}>
              Submit survey
            </button>
          )}
        </div>
      </form>
    </div >
  )
}

export default Survey;
