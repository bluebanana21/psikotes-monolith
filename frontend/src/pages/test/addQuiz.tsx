import { li } from "framer-motion/client";
import { useState } from "react";

const question = {
  text: "the question?",
  answers: [1, 2, 3, 4],
};

export default function addQuiz() {
  const [questions, setQuestions] = useState([Object.create(question)]);

  function addQuestion() {
    const nextQuestion = questions.slice();

    nextQuestion.push({
      text: "are you feeling it now",
      answers: [5, 6, 7, 8],
    });

    setQuestions([...nextQuestion]);
  }

  function handleAddQuestion() {
    console.log("add new question");
    addQuestion();
  }

  const entries = questions.map((question, i) => {
    return (
      <div key={i} className="card w-96 bg-base-100 card-sm shadow-sm">
        <div className="card-body">
          <h1 className="card-title">
            no {i + 1}. {question.text}
          </h1>
          <div className="flex">
            <button className="btn btn-active">{question.answers[0]}</button>
            <button className="btn btn-active">{question.answers[1]}</button>
            <button className="btn btn-active">{question.answers[2]}</button>
            <button className="btn btn-active">{question.answers[3]}</button>
          </div>
        </div>
      </div>
    );
  });

  return (
    <>
      <h1>Hello!</h1>
      <div className="bg-base-200 h-full w-full">
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleAddQuestion}
        >
          New Question
        </button>
        <div className="">
          <ol>{entries}</ol>
        </div>
      </div>
    </>
  );
}
