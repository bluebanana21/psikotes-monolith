import { li } from "framer-motion/client";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";

const question = {
  text: "the question?",
  answers: ["A", "B", "C", "D"],
};

function QuestionCard({
  num,
  question,
  choices,
  otherQuestions,
  handleDelete,
}: {
  num: number;
  question: string;
  choices: any;
  otherQuestions: any;
  handleDelete: any;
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
      <div className="flex justify-between">
        <h1 className="card-title">
          no {num}. {text}
        </h1>
        <button type="button" onClick={handleDelete} className="btn">
          <IoMdClose size={24} />
        </button>
      </div>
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

  function updateQuestions(questions: any) {
    setQuestions(questions);
  }

  function addQuestion() {
    const newQuestion = questions.slice();

    newQuestion.push({
      answers: ["A", "B", "C", "D"],
      text: "are you feeling it now",
    });

    const nextQuestion = [...newQuestion];
    updateQuestions(nextQuestion);
    // setCurrentQuestion(nextQuestion.length - 1);
  }

  function removeQuestion(i: any) {
    var newQuestions = questions.slice();

    const targetQuestion = {
      answers: newQuestions[i].answers,
      text: newQuestions[i].text,
    };

    // if (JSON.stringify(questions[i]) === JSON.stringify(targetQuestion)) {
    //   console.log("EXACTLY THE SAME");
    // }

    const iterator = newQuestions.values();

    for (const value of iterator) {
      if (JSON.stringify(value) == JSON.stringify(targetQuestion)) {
        const index = newQuestions.indexOf(value);
        console.log("Delete question index:" + index);

        const newOne = newQuestions.filter((_, i) => i !== index);
        updateQuestions(newOne);
      }
    }

    return console.log("questions is now: " + newQuestions);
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
      <div key={i} className="card w-96 bg-base-100 card-sm shadow-sm">
        <QuestionCard
          num={i + 1}
          question={question.text}
          choices={question.answers}
          otherQuestions={questions}
          handleDelete={() => removeQuestion(i)}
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
