import { useEffect, useState } from "react";
import { IoIosCheckmark, IoMdClose } from "react-icons/io";

const choice = {
  img: "",
  value: "",
};

const question = {
  id: crypto.randomUUID(),
  img: null,
  text: "the question?",
  answers: [
    { img: "", value: "A", isCorrect: true },
    { img: "", value: "B", isCorrect: false },
    { img: "", value: "C", isCorrect: false },
    { img: "", value: "D", isCorrect: false },
  ],
};

function QuestionCard({
  num,
  question,
  img,
  choices,
  onChange,
  onImgChange,
  onChangeAnswers,
  handleDelete,
  showData,
}: {
  num: number;
  question: string;
  img: any;
  choices: any[];
  onChange: (value: string) => void;
  onImgChange: (value: any) => void;
  onChangeAnswers: (value: any, value2: any) => void;
  handleDelete: () => void;
  showData: () => void;
}) {
  const [image, setImg] = useState<string>();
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
      <img src={image} alt={"img-name-" + img} />

      <input
        type="file"
        className="file-input"
        id=""
        onChange={(e) => {
          onImgChange(e.target.files![0]);
          setImg(
            e.target.files![0]
              ? URL.createObjectURL(e.target.files![0])
              : undefined,
          );
        }}
      />

      <button
        type="button"
        className="btn btn-active"
        onClick={() => showData()}
      >
        Show data
      </button>

      <input
        type="text"
        className="input"
        value={question}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="grid grid-cols-2">
        {choices.map((choice, i) => (
          <div>
            <button
              key={choice.value}
              type="button"
              className="btn btn-active"
              onClick={() => handleClick(choice.value)}
            >
              {choice.value}
            </button>
            <input
              type="text"
              className="input"
              value={choice.value}
              onChange={(e) => onChangeAnswers(i, e.target.value)}
            />
            <input
              type="file"
              className="file-input"
              // value={choice}
              onChange={(e) => onChangeAnswers(i, e.target.files![0])}
            />
            <img
              src={URL.createObjectURL(new Blob([choice.img]))}
              alt="Image-here"
            />
            <label className="toggle text-base-content">
              <input
                type="checkbox"
                // value={choice.isCorrect}
                checked={choice.isCorrect}
                onChange={(e) => onChangeAnswers(i, e.target.checked)}
              />
              <IoMdClose size={16} />
              <IoIosCheckmark size={16} />
            </label>
            <h1>hi {choice.isCorrect.toString()}</h1>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function addQuiz() {
  const [questions, setQuestions] = useState<(typeof question)[]>([question]);

  function updateQuestion(id: string, text: string) {
    setQuestions((prev) =>
      prev.map((question) =>
        question.id === id ? { ...question, text } : question,
      ),
    );
  }

  function updateImage(id: string, img: any) {
    console.log("imgggg lol: " + img.name);
    setQuestions((prev) =>
      prev.map((question) =>
        question.id === id ? { ...question, img } : question,
      ),
    );
  }

  function updateAnswersUniv(id: string, choiceIndex: number, data: any) {
    console.log("data type is: " + typeof data);
    const targetQuestion = questions.filter((question) => question.id === id);
    console.log("target question is " + JSON.stringify(targetQuestion[0]));

    if (!targetQuestion || !targetQuestion[0]) {
      return;
    }

    const choices = targetQuestion[0].answers;
    const newChoices = choices?.slice();

    switch (typeof data) {
      case "string":
        newChoices[choiceIndex]!.value = data;
        break;

      case "object":
        newChoices[choiceIndex]!.img = data;
        break;

      case "boolean":
        newChoices[choiceIndex]!.isCorrect = data;
        break;
      default:
        break;
    }

    console.log("test: ", newChoices);

    setQuestions((prev) =>
      prev.map((question) =>
        question.id === id ? { ...question, answers: newChoices } : question,
      ),
    );
  }

  function showQuestionData(id: string) {
    const targetQuestion = questions.filter((question) => question.id === id);
    console.log("target question is " + JSON.stringify(targetQuestion[0]));
  }

  function addQuestion() {
    const newQuestion = questions.slice();

    newQuestion.push({
      id: crypto.randomUUID(),
      img: null,
      answers: [
        { img: "", value: "A", isCorrect: true },
        { img: "", value: "B", isCorrect: false },
        { img: "", value: "C", isCorrect: false },
        { img: "", value: "D", isCorrect: false },
      ],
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
    console.log("img:" + question.img);
    return (
      <div
        key={question.id}
        className="card w-full bg-base-100 card-sm shadow-sm m-4 p-2"
      >
        <QuestionCard
          num={i + 1}
          question={question.text}
          img={null}
          choices={question.answers}
          onChange={(text) => updateQuestion(question.id, text)}
          onImgChange={(img) => updateImage(question.id, img)}
          onChangeAnswers={(choiceIndex: any, value: any) =>
            updateAnswersUniv(question.id, choiceIndex, value)
          }
          handleDelete={() => removeQuestion(question.id)}
          showData={() => showQuestionData(question.id)}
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
