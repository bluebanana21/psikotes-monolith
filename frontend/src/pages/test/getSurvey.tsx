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

// FIX THIS BULLSHIT
// BULLSHIT IS FIXED

// Ambil id user masih belom itu mah dari frontend aja pas 
// udah digabungin semuanya, kayanya gampang idk tho

function Survey() {
  const [survey, setSurvey] = useState<SurveyType | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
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

  const showTab = (n: any) => {
    var x = document.getElementsByClassName("tab");
    x[n].style.display = "block";
  }

  const handleChoiceChange = (questionId: number, choiceId: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: choiceId
    }))
  }

  useEffect(() => {

    fetch(`http://localhost:3005/api/get-survey/${surveyId}`)
      .then((res) => res.json())
      .then((data) => {
        setSurvey(data);

      }).catch(error => console.error(`Error fetching survey: ${error}`))
  }, [])

  if (!survey) return <div>survey not found</div>

  return (
    <div className="items-center flex justify-center min-h-screen bg-primary-slate">
      {survey.title}
      {survey.description}
      <form onSubmit={handleSubmit} className="bg-base-100 border border-base-200 p-4">
        {survey.sections.map((data) => {
          return (
            <div key={data.id} className="" >{data.questions.map((question: any) => {
              return (
                <div key={question.id} className="card-border bg-blue-100 rounded-md p-4 m-4">
                  <h1>{question.noSoal}</h1>
                  <img src={question.image} className="h-8 md:h-24 lg:h-40 object-cover border-1 rounded-md border-zinc-600" alt="Question" />
                  <div className="grid grid-flow-row grid-cols-6 gap-1">
                    {question.choices.map((choice: any) => {
                      return (
                        <div key={choice.id}>
                          <input type="radio" id={`choice-${choice.id}`} value={choice.id} name={`question-${question.id}`} checked={selectedAnswers[question.id] === choice.id} onChange={() => handleChoiceChange(question.id, choice.id)} />
                          <label htmlFor={`choice-${choice.id}`}>
                            <p>{choice.answer_choice}</p>
                            <img src={choice.image} className="w-8 md:w-24 lg:w-40 object-cover border-1 rounded-md border-zinc-600 aspect-square" alt={`Choice 1}`} />

                          </label>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })
            }</div>
          )
        })}
        <input type="submit" className="btn btn-primary w-full" />
      </form>
    </div>
  )
}

export default Survey;
