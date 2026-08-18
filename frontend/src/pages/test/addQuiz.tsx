import { h1, tr } from "framer-motion/client";
import React, { useEffect, useState } from "react";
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
  const [title, setTitle] = useState();
  const [description, setDescription] = useState();
  const [questions, setQuestions] = useState<(typeof question)[]>([question]);
  const section = {
    id: crypto.randomUUID(),
    questions: [...questions],
  };

  const [sections, setSections] = useState<(typeof section)[]>([section]);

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
    const lastSection = sections.length - 1;
    const newSections = sections.splice(0);
    const newQuestion = newSections[lastSection]!.questions.slice();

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

    newSections[lastSection]!.questions = nextQuestion;
    setSections(newSections);
  }

  function removeQuestion(id: any) {
    console.log("question id: " + id);
    setQuestions((prev) => prev.filter((question) => question.id !== id));
  }

  function handleAddSection() {
    console.log("add new section");
    const newSection = sections.slice();

    newSection.push({ id: crypto.randomUUID(), questions: [{ ...question }] });

    const nextSections = [...newSection];
    setSections(nextSections);
  }

  function handleAddQuestion() {
    console.log("add new question");
    addQuestion();
  }

  function handleSubmit(form: any) {
    form.preventDefault();
    const quiz = {
      title: title,
      description: description,
      sections: sections,
    };

    console.log("form data is: " + JSON.stringify(quiz));
  }

  const testData = {
    sections: [
      {
        id: "d3cb1c9f-6608-4858-b5f2-453af1bc6058",
        questions: [
          {
            id: "ddef05fd-a2fb-4cd7-9c25-44352a2d660e",
            img: null,
            text: "the question?",
            answers: [
              {
                img: "",
                value: "A",
                isCorrect: true,
              },
              {
                img: "",
                value: "B",
                isCorrect: false,
              },
              {
                img: "",
                value: "C",
                isCorrect: false,
              },
              {
                img: "",
                value: "D",
                isCorrect: false,
              },
            ],
          },
          {
            id: "ddef05fd-a2fb-4cd7-9c25-44352a2d660e",
            img: null,
            text: "the question?",
            answers: [
              {
                img: "",
                value: "A",
                isCorrect: true,
              },
              {
                img: "",
                value: "B",
                isCorrect: false,
              },
              {
                img: "",
                value: "C",
                isCorrect: false,
              },
              {
                img: "",
                value: "D",
                isCorrect: false,
              },
            ],
          },
        ],
      },
      {
        id: "d603f266-21e2-4704-9012-25e5221c4828",
        questions: [
          {
            id: "ddef05fd-a2fb-4cd7-9c25-44352a2d660e",
            img: null,
            text: "the question?",
            answers: [
              {
                img: "",
                value: "A",
                isCorrect: true,
              },
              {
                img: "",
                value: "B",
                isCorrect: false,
              },
              {
                img: "",
                value: "C",
                isCorrect: false,
              },
              {
                img: "",
                value: "D",
                isCorrect: false,
              },
            ],
          },
        ],
      },
    ],
  };

  sections.forEach((section, i) => {
    console.log("section index: " + i);
    section.questions.forEach((q, i) => {
      console.log("index: " + i);
      console.log("question: " + q);
    });
  });

  const sectionUI = (
    <div className="flex gap-4">
      {sections.map((section) => (
        <div className="card bg-amber-300 flex flex-col gap-2">
          {section.questions.map((question: any, i: any) => (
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
            // <div className="bg-blue-200">
            //   <h1>{question.text}</h1>
            // </div>
          ))}
        </div>
      ))}
    </div>
  );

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
        <h1 className="font-bold text-lg">{title}</h1>
        <p className="text-lg">{description}</p>
        <input
          type="text"
          placeholder="title"
          className="input"
          onChange={(e: any) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="desc"
          className="input"
          onChange={(e: any) => setDescription(e.target.value)}
        />
        <div className="bg-base-200 h-full w-full">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleAddSection}
          >
            New Section
          </button>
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
            Show questions json
          </button>
          <div className="">
            <ol>{sectionUI}</ol>
            {/* <ol>{entries}</ol> */}
          </div>
        </div>
      </form>
    </>
  );
}
