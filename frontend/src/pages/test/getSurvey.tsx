import React, { useEffect, useState } from "react";

interface SurveyType {
  id: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  sections: any[];
}

function Survey() {
  const [survey, setSurvey] = useState<SurveyType | null>(null)

  useEffect(() => {
    fetch('http://localhost:3005/api/get-survey/1')
      .then((res) => res.json())
      .then((data) => {
        setSurvey(data)
      })
  }, [])

  if (!survey) return <div>survey not found</div>

  return (
    <div>
      {survey.title}
      {survey.description}
      {survey.sections.map((data) => {
        return (
          <div key={data.id}>{data.questions.map((question: any) => {
            return (
              <div>
                <img src={`url('${question.image}')`} alt="Image" />

                <h1>{question.question_type}</h1>

              </div>
            )
          })}</div>
        )
      })}
    </div>
  )
}

export default Survey;
