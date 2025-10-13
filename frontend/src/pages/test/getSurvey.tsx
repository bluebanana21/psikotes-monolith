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
  const [survey, setSurvey] = useState<SurveyType | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const s1q1 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s1q2 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s1q3 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/2-soal.png")[0] as HTMLInputElement).value);
    const s2q1 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/2/soal-1.png")[0] as HTMLInputElement).value);
    const s2q2 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/2/soal-2.png")[0] as HTMLInputElement).value);
    const s2q3 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/2/soal-3.png")[0] as HTMLInputElement).value);
    const s2q4 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/3-page/1-soal.png")[0] as HTMLInputElement).value);
    const s2q5 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/3-page/soal-2.png")[0] as HTMLInputElement).value);
    const s2q6 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s2q7 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s2q8 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s3q1 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s3q2 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s4q1 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s4q2 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s4q3 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s4q4 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s4q5 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s4q6 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s4q7 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s4q8 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s4q9 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s4q10 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s4q11 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s4q12 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s4q13 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s4q14 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s5q1 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s5q2 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s5q3 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s6q1 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s6q2 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s6q3 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s6q4 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s6q5 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s6q6 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s6q7 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s6q8 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s6q9 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s6q10 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s6q11 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s6q12 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s6q13 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s7q1 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s7q2 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s7q3 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s8q1 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s8q2 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s8q3 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s8q4 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s8q5 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s8q6 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s8q7 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s8q8 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s8q9 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);
    const s8q10 = parseInt((document.getElementsByName("http://localhost:3005/uploads/soal-CIFT/1-page/1-soal.png")[0] as HTMLInputElement).value);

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
            answers: [

              { takerId: 1, questionChoiceId: s1q1 },
              { takerId: 1, questionChoiceId: s1q2 },
              { takerId: 1, questionChoiceId: s1q3 },
              { takerId: 1, questionChoiceId: s2q1 },
              { takerId: 1, questionChoiceId: s2q2 },
              { takerId: 1, questionChoiceId: s2q3 },
              { takerId: 1, questionChoiceId: s2q4 },
              { takerId: 1, questionChoiceId: s2q5 },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/3-page/soal-3.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/3-page/soal-4.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/3-page/soal-5.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/3-page/soal-6.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/4-page/soal1.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/4-page/soal2.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/4-page/soal3.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/4-page/soal4.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/5-page/soal-1.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/5-page/soal-2.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/6-page/soal-1.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/6-page/soal-2.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/6-page/soal-3.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/6-page/soal-4.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/6-page/soal-5.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/6-page/soal-6.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/7-page/soal-1.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/7-page/soal-2.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/7-page/soal-3.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/7-page/soal-4.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/7-page/soal-5.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/7-page/soal-6.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/7-page/soal-7.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/7-page/soal-8.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/8-page/soal-1.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/8-page/soal-2.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/8-page/soal-3.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/9-page/soal-1.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/9-page/soal-2.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/9-page/soal-3.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/9-page/soal-4.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/9-page/soal-5.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/10-page/soal-1.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/10-page/soal-2.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/10-page/soal-3.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/10-page/soal-4.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/10-page/soal-5.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/10-page/soal-6.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/10-page/soal-7.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/10-page/soal-8.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/11-page/soal-1.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/11-page/soal-2.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/11-page/soal-3.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/12-page/soal-1.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/12-page/soal-2.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/12-page/soal-3.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/12-page/soal-4.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/12-page/soal-5.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/Last-page/soal-1.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/Last-page/soal-2.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/Last-page/soal-3.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/Last-page/soal-4.png" },
              { takerId: 1, questionChoiceId: "http://localhost:3005/uploads/soal-CIFT/Last-page/soal-5.png" },
            ]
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
        setSurvey(data)
      })
  }, [])

  if (!survey) return <div>survey not found</div>

  return (
    <div>
      {survey.title}
      {survey.description}
      <form onSubmit={handleSubmit}>
        {survey.sections.map((data) => {
          return (
            <div key={data.id}>{data.questions.map((question: any) => {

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
