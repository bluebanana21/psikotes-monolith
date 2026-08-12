import { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";

const question = {
  id: crypto.randomUUID(),
  text: "the question?",
  answers: ["A", "B", "C", "D"],
};

function QuestionCard({
  num,
  question,
  choices,
  onChange,
  handleDelete,
}: {
  num: number;
  question: string;
  choices: any[];
  onChange: (value: string) => void;
  handleDelete: () => void;
}) {
  function handleClick(value: string) {
    console.log("chose answer: " + value);
  }

  return (
    <div className="card-body">
      <div className="flex justify-between">
        <h1 className="card-title">
          no {num}. {question}
        </h1>
        <button type="button" onClick={handleDelete} className="btn">
          <IoMdClose size={24} />
        </button>
      </div>
      <input
        type="text"
        className="input"
        value={question}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="flex">
        {choices.map((choice) => (
          <button
            key={choice}
            type="button"
            className="btn btn-active"
            onClick={() => handleClick(choice)}
          >
            {choice}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function addQuiz() {
  const [questions, setQuestions] = useState([Object.create(question)]);

  function updateQuestion(id: string, text: string) {
    setQuestions((prev) =>
      prev.map((question) =>
        question.id === id ? { ...question, text } : question,
      ),
    );
  }

  function addQuestion() {
    const newQuestion = questions.slice();

    newQuestion.push({
      id: crypto.randomUUID(),
      answers: ["A", "B", "C", "D"],
      text: "are you feeling it now",
    });

    const nextQuestion = [...newQuestion];
    setQuestions(nextQuestion);
  }

  function removeQuestion(id: any) {
    console.log("question id: " + id);
    setQuestions((prev) => prev.filter((question) => question.id !== id));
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
    console.log("text: " + question.text);
    return (
      <div
        key={question.id}
        className="card w-96 bg-base-100 card-sm shadow-sm"
      >
        <QuestionCard
          num={i + 1}
          question={question.text}
          choices={question.answers}
          onChange={(text) => updateQuestion(question.id, text)}
          handleDelete={() => removeQuestion(question.id)}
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
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => console.log(questions)}
          >
            SHow questions json
          </button>
          <div className="">
            <ol>{entries}</ol>
          </div>
        </div>
      </form>
    </>
  );
}
