import { useEffect, useState } from "react";
import QuestionCard from "./add-quiz-comp/QuestionCard";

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

type Question = {
  id: string;
  img: string | null;
  text: string;
  answers: {
    img: string;
    value: string;
    isCorrect: boolean;
  }[];
};

type Section = {
  id: string;
  questions: Question[];
};

export default function addQuiz() {
  const [title, setTitle] = useState();
  const [description, setDescription] = useState();
  const [questions, setQuestions] = useState<Question[]>([question]);
  const [sections, setSections] = useState<Section[]>([
    {
      id: crypto.randomUUID(),
      questions: [question],
    },
  ]);

  useEffect(() => {
    console.log("section data: ");
    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];
      if (!section?.questions.length) {
        console.log(`section ${section?.id} has no questions found lol`);
        removeSection(section?.id);
      }
    }
  }, [sections]);

  function updateQuestion(sectionId: string, questionId: string, text: string) {
    console.log("section id: " + sectionId);
    console.log("question id: " + questionId);
    console.log("text" + text);

    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.map((question) =>
                question.id === questionId ? { ...question, text } : question,
              ),
            }
          : section,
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

  function updateAnswersUniv(
    sectionId: string,
    questionId: string,
    choiceIndex: number,
    data: any,
  ) {
    const targetSection = sections.filter(
      (section) => section.id === sectionId,
    );

    const targetQuestion = targetSection[0]?.questions.filter(
      (question) => question.id === questionId,
    );

    if (!targetQuestion || !targetQuestion[0]) {
      return;
    }

    const choices = targetQuestion[0].answers;
    const newChoices = choices?.slice();

    console.log("data type is: " + typeof data);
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

    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.map((question) =>
                question.id === questionId
                  ? { ...question, answers: newChoices }
                  : question,
              ),
            }
          : section,
      ),
    );
  }

  function showQuestionData(id: string) {
    const targetQuestion = questions.filter((question) => question.id === id);
    console.log("target question is " + JSON.stringify(targetQuestion[0]));
  }

  function AddSection() {
    console.log("add new section");
    const newSection = sections.slice();

    newSection.push({
      id: crypto.randomUUID(),
      questions: [
        {
          id: crypto.randomUUID(),
          img: null,
          text: "the question?",
          answers: [
            { img: "", value: "A", isCorrect: true },
            { img: "", value: "B", isCorrect: false },
            { img: "", value: "C", isCorrect: false },
            { img: "", value: "D", isCorrect: false },
          ],
        },
      ],
    });

    const nextSections = [...newSection];
    setSections(nextSections);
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

    const nextQuestion = newQuestion;
    setQuestions(nextQuestion);

    newSections[lastSection]!.questions = nextQuestion;
    setSections(newSections);
  }

  function addQuestionToSection(sectionId: string) {
    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: [
                ...section.questions,
                {
                  id: crypto.randomUUID(),
                  img: null,
                  answers: [
                    { img: "", value: "A", isCorrect: true },
                    { img: "", value: "B", isCorrect: false },
                    { img: "", value: "C", isCorrect: false },
                    { img: "", value: "D", isCorrect: false },
                  ],
                  text: "are you feeling it now",
                },
              ],
            }
          : section,
      ),
    );
  }

  function removeQuestion(sectionId: any, questionId: any) {
    console.log("section id: " + sectionId);
    console.log("question id: " + questionId);

    // const targetSection = sections.find((section) => section.id === sectionId);
    // console.log("target section: " + JSON.stringify(targetSection));

    // const targetQuestion = targetSection?.questions.find(
    //   (question) => question.id === questionId,
    // );
    // console.log("Target question: ", targetQuestion);

    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.filter(
                (question) => question.id !== questionId,
              ),
            }
          : section,
      ),
    );
  }

  function removeSection(sectionId: any) {
    setSections((prev) => prev.filter((section) => section.id !== sectionId));
  }

  function handleAddSection() {
    AddSection();
  }

  function handleAddQuestion() {
    console.log("add new question");
    addQuestion();
  }

  function addAnswerChoice(sectionId: string, questionId: string) {
    console.log("add answer choice");

    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.filter((question) =>
                question.id === questionId
                  ? question.answers.push({
                      img: "",
                      value: "X",
                      isCorrect: false,
                    })
                  : question,
              ),
            }
          : section,
      ),
    );
  }

  function removeAnswerChoice(
    sectionId: string,
    questionId: string,
    choiceIndex: any,
  ) {
    console.log("remove answer choice");
    const targetSection = sections.filter(
      (section) => section.id === sectionId,
    );
    const targetQuestion = targetSection[0]?.questions.filter(
      (q) => q.id === questionId,
    );

    if (!targetQuestion || !targetQuestion[0]) {
      return;
    }

    const choices = targetQuestion[0]?.answers;
    console.log("choice index: " + choiceIndex);
    console.log("choices: " + JSON.stringify(choices));

    choices?.splice(choiceIndex, 1);

    console.log("New choices: " + JSON.stringify(choices));

    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.map((question) =>
                question.id === questionId
                  ? { ...question, answers: choices }
                  : question,
              ),
            }
          : section,
      ),
    );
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

  const sectionUI = (
    <div className="bg-base-100 grid grid-cols-1 border shadow-xl rounded-xl p-4">
      {sections.map((section, i) => (
        <div className="card flex flex-col" key={i}>
          <button
            type="button"
            className="btn btn-error"
            onClick={() => removeSection(section.id)}
          >
            delete section
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => addQuestionToSection(section.id)}
          >
            Add question
          </button>
          <h1 className="text-blue-500">{section.id}</h1>
          {section.questions.map((question: any, i: any) => (
            <div
              key={question.id}
              className="card w-full bg-base-100 card-sm shadow-sm m-4 p-2"
            >
              <QuestionCard
                id={question.id}
                num={i + 1}
                question={question.text}
                img={null}
                choices={question.answers}
                onChange={(text) =>
                  updateQuestion(section.id, question.id, text)
                }
                onImgChange={(img) => updateImage(question.id, img)}
                onAddAnswer={() => addAnswerChoice(section.id, question.id)}
                onRemoveAnswer={(choiceIndex: any) =>
                  removeAnswerChoice(section.id, question.id, choiceIndex)
                }
                onChangeAnswers={(choiceIndex: any, value: any) =>
                  updateAnswersUniv(section.id, question.id, choiceIndex, value)
                }
                handleDelete={() => removeQuestion(section.id, question.id)}
                showData={() => showQuestionData(question.id)}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <div className="p-5">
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

        {/* FORM UI */}
        <div className="h-full bg-amber-100 border shadow-xl rounded-xl justify-center text-center p-4 flex flex-col gap-4">
          <div className="">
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
          </div>

          {/* SECTION UI */}
          <>{sectionUI}</>
        </div>
      </form>
    </div>
  );
}
