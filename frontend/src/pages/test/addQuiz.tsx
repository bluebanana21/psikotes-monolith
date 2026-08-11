import { li } from "framer-motion/client";
import { useState } from "react";

const question = {
  text: "the question?",
  answers: ["A", "B", "C", "D"],
};

function QuestionCard({
  num,
  question,
  choices,
  otherQuestions,
}: {
  num: number;
  question: string;
  choices: any;
  otherQuestions: any;
}) {
  const [text, setText] = useState(question);

  function handleClick(value: string) {
    console.log("chose answer: " + value);
  }

  function handleChange(e: any) {
    otherQuestions[num - 1].text = e.target.value;
    setText(e.target.value);
  }

  return (
    <div className="card-body">
      <h1 className="card-title">
        no {num}. {text}
      </h1>
      <input
        type="text"
        className="input"
        value={text}
        onChange={(e) => handleChange(e)}
      />
      <div className="flex">
        <button
          type="button"
          className="btn btn-active"
          onClick={() => handleClick(choices[0])}
        >
          {choices[0]}
        </button>
        <button
          type="button"
          className="btn btn-active"
          onClick={() => handleClick(choices[1])}
        >
          {choices[1]}
        </button>
        <button
          type="button"
          className="btn btn-active"
          onClick={() => handleClick(choices[2])}
        >
          {choices[2]}
        </button>
        <button
          type="button"
          className="btn btn-active"
          onClick={() => handleClick(choices[3])}
        >
          {choices[3]}
        </button>
      </div>
    </div>
  );
}

export default function addQuiz() {
  const [questions, setQuestions] = useState([Object.create(question)]);
  // const [currentQuestion, setCurrentQuestion] = useState(0);

  function addQuestion() {
    const newQuestion = questions.slice();

    newQuestion.push({
      text: "are you feeling it now",
      answers: ["A", "B", "C", "D"],
    });

    const nextQuestion = [...newQuestion];
    setQuestions(nextQuestion);
    setCurrentQuestion(nextQuestion.length - 1);
  }

  function handleAddQuestion() {
    console.log("add new question");
    addQuestion();
  }

  function handleSubmit(form: any) {
    form.preventDefault();
    console.log("form data is: " + JSON.stringify(questions));
  }

  const entries = questions.map((question, i) => {
    return (
      <div key={i} className="card w-96 bg-base-100 card-sm shadow-sm">
        <QuestionCard
          num={i + 1}
          question={question.text}
          choices={question.answers}
          otherQuestions={questions}
        />
      </div>
    );
  });

  return (
    <>
      <form action="" onSubmit={handleSubmit}>
        <h1>Hello!</h1>
        <div className="bg-base-200 h-full w-full">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleAddQuestion}
          >
            New Question
          </button>
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
          <div className="">
            <ol>{entries}</ol>
          </div>
        </div>
      </form>
    </>
  );
}
