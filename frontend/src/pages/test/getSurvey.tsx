import React, { useEffect, useState } from "react";

interface SurveyType {
  id: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  sections: any[];
}

// FIX THIS BULLSHIT

function Survey() {
  const [survey, setSurvey] = useState<SurveyType | null>(null);
  const [fields, setFields] = useState([]);
  const [formData, setFormData] = useState([])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    for (let i = 0; i < questions.length; i++) {
      console.log(questions[i]);

    }

    try {
      const response = await fetch("http://localhost:3005/api/send-test/1", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          answerData: {
            takerId: 1,
            surveyId: 1,
            answers: 1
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
      console.error("survey sending error:", error);
    }
  }

  useEffect(() => {
    fetch('http://localhost:3005/api/get-survey/1')
      .then((res) => res.json())
      .then((data) => {
        setSurvey(data);

      })
  }, [])

  var questions: any = [];

  if (!survey) return <div>survey not found</div>

  return (
    <div>
      {survey.title}
      {survey.description}
      <form onSubmit={handleSubmit}>
        {survey.sections.map((data) => {
          return (
            <div key={data.id}>{data.questions.map((question: any) => {
              questions[question.id] = "among"
              return (
                <div key={question.id}>
                  <img src={question.image} alt="Question" />
                  {question.choices.map((choice: any) => {
                    return (
                      <div key={choice.id}>
                        <input type="radio" id={choice.image} value={choice.id} name={question.image} />
                        <img src={choice.image} alt={`Choice 1}`} />
                      </div>
                    )
                  })}
                </div>
              )

            })}</div>
          )
        })}
        <input type="submit" />
      </form>
    </div>
  )
}

export default Survey;
