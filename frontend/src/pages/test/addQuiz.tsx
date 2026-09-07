import { useEffect, useRef, useState } from "react";
import QuestionCard from "./add-quiz-comp/QuestionCard";
import { IoMdAdd } from "react-icons/io";
import { FaRegTrashAlt } from "react-icons/fa";
import type { Question, Section } from "../user/quiz/components/QuizCard/types";
import { useAlert } from "../../components/alert";
import { v4 as uuidv4 } from "uuid";

const question = {
  id: uuidv4(),
  question_text: "Ketik pertanyaan soal.",
  question_type: "choice",
  quizInstructions: "Instructions here",
  image: null,
  answers: [
    { id: uuidv4(), image: "", answer_choice: "A", status: true },
    { id: uuidv4(), image: "", answer_choice: "B", status: false },
    { id: uuidv4(), image: "", answer_choice: "C", status: false },
    { id: uuidv4(), image: "", answer_choice: "D", status: false },
  ],
};

export default function addQuiz() {
  const [title, setTitle] = useState();
  const [description, setDescription] = useState();
  // Need to learn what this is ⬇︎
  const sectionRefs = useRef<Array<HTMLDivElement | null>>([]!);
  // const [questions, setQuestions] = useState<Question[]>([question]);
  const [sections, setSections] = useState<Section[]>([
    {
      id: uuidv4(),
      time: 300,
      stage: "instruction",
      questions: [question],
    },
  ]);
  const { showAlert } = useAlert();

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

  function scrollToIndex(index: number) {
    console.log("navigate to " + index);

    if (sectionRefs == null) return;

    sectionRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      // inline: "center",
    });
  }

  function updateQuestionData(
    sectionId: string,
    questionId: string,
    data: string,
  ) {
    console.log("section id: " + sectionId);
    console.log("question id: " + questionId);
    console.log("text" + data);

    if (typeof data == "string") {
      setSections((prev) =>
        prev.map((section) =>
          section.id === sectionId
            ? {
                ...section,
                questions: section.questions.map((question) =>
                  question.id === questionId
                    ? { ...question, question_text: data }
                    : question,
                ),
              }
            : section,
        ),
      );
    } else if (typeof data == "object") {
      setSections((prev) =>
        prev.map((section) =>
          section.id === sectionId
            ? {
                ...section,
                questions: section.questions.map((question) =>
                  question.id === questionId
                    ? {
                        ...question,
                        image: data,
                      }
                    : question,
                ),
              }
            : section,
        ),
      );
    }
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
        newChoices[choiceIndex]!.answer_choice = data;
        break;

      case "object":
        newChoices[choiceIndex]!.image = data;
        break;

      case "boolean":
        newChoices[choiceIndex]!.status = data;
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

  // function showQuestionData(id: string) {
  //   const targetQuestion = questions.filter((question) => question.id === id);
  //   console.log("target question is " + JSON.stringify(targetQuestion[0]));
  // }

  function AddSection() {
    console.log("add new section");
    const newSection = sections.slice();

    newSection.push({
      id: uuidv4(),
      time: 300,
      stage: "quiz",
      questions: [
        {
          id: uuidv4(),
          image: null,
          question_text: "Ketik pertanyaan soal.",
          question_type: "choice",
          quizInstructions: "test",
          answers: [
            { id: uuidv4(), image: "", answer_choice: "A", status: true },
            { id: uuidv4(), image: "", answer_choice: "B", status: false },
            { id: uuidv4(), image: "", answer_choice: "C", status: false },
            { id: uuidv4(), image: "", answer_choice: "D", status: false },
          ],
        },
      ],
    });

    const nextSections = [...newSection];
    setSections(nextSections);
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
                  id: uuidv4(),
                  image: null,
                  question_text: "Ketik pertanyaan soal.",
                  question_type: "choice",
                  quizInstructions: "test",
                  answers: [
                    {
                      id: uuidv4(),
                      image: "",
                      answer_choice: "A",
                      status: true,
                    },
                    {
                      id: uuidv4(),
                      image: "",
                      answer_choice: "B",
                      status: false,
                    },
                    {
                      id: uuidv4(),
                      image: "",
                      answer_choice: "C",
                      status: false,
                    },
                    {
                      id: uuidv4(),
                      image: "",
                      answer_choice: "D",
                      status: false,
                    },
                  ],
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

  function updateSectionTimer(sectionId: string, time: any) {
    console.log("section id: " + sectionId);
    console.log("data: " + time);

    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId ? { ...section, time } : section,
      ),
    );
  }

  function updateSectionStage(sectionId: string, data: any) {
    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId ? { ...section, stage: data } : section,
      ),
    );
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
                      id: uuidv4(),
                      image: "",
                      answer_choice: "X",
                      status: false,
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

  function onAddInstructions(sectionId: any, questionId: any, data: any) {
    setSections((prev) =>
      prev.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              questions: section.questions.map((question) =>
                question.id === questionId
                  ? {
                      ...question,
                      quizInstructions: data,
                    }
                  : question,
              ),
            }
          : section,
      ),
    );
  }

  function makeid(length: number) {
    var result = "";
    var characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    var charactersLength = characters.length;
    for (var i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result as string;
  }

  async function handleSubmit(data: any) {
    // form.preventDefault();
    data.preventDefault();

    console.log("sections raw: ", sections);
    const formData = new FormData();

    const quiz = {
      surveyData: {
        title: title,
        description: description,
        startDate: "2024-01-01",
        endDate: "2024-12-31",
        sections: sections,
      },
    };

    console.log("quiz: ", quiz);

    formData.append("title", quiz.surveyData.title! as string);
    formData.append("description", quiz.surveyData.description! as string);
    formData.append("startDate", "2024-01-01");
    formData.append("endDate", "2024-12-31");
    sections.forEach((section) =>
      formData.append("sections", JSON.stringify(section)),
    );
    formData.append("sections", JSON.stringify(quiz.surveyData.sections));

    for (let dataKey in quiz.surveyData) {
      if (dataKey == "sections") {
        for (let sectionkey in quiz.surveyData["sections"]) {
          const sectionId = quiz.surveyData["sections"][sectionkey]?.id;
          // formData.append(`section-[${sectionId}]`, sectionId!);

          for (let questionKey in quiz.surveyData["sections"][sectionkey]
            ?.questions) {
            // formData.append(
            //   `section-${sectionkey}-question-${
            //     quiz.surveyData["sections"][sectionkey]?.questions[
            //       questionKey as any
            //     ]?.id
            //   }`,
            //   JSON.stringify(
            //     quiz.surveyData["sections"][sectionkey]?.questions[
            //       questionKey as any
            //     ],
            //   ),
            // );

            // This is for the image append thing
            formData.append(
              `section-${sectionId}-question-${
                quiz.surveyData["sections"][sectionkey]?.questions[
                  questionKey as any
                ]?.id
              }-img`,
              quiz.surveyData["sections"][sectionkey]?.questions[
                questionKey as any
              ]?.image,
            );

            for (let answerKey in quiz.surveyData["sections"][sectionkey]
              ?.questions[questionKey as any]?.answers) {
              formData.append(
                `q-${
                  quiz.surveyData["sections"][sectionkey]?.questions[
                    questionKey as any
                  ]?.id
                }-answer-${
                  quiz.surveyData["sections"][sectionkey]?.questions[
                    questionKey as any
                  ]?.answers[answerKey as any]?.id
                }-img`,

                quiz.surveyData["sections"][sectionkey]?.questions[
                  questionKey as any
                ]?.answers[answerKey as any]?.image,
              );
            }
          }
        }
      }
    }

    // for (var pair of formData.entries()) {
    //   console.log("arigato: ", pair[0] + ", " + pair[1]);
    // }

    try {
      const resp = await fetch("/api/create-quiz-alt", {
        method: "POST",
        body: formData,
      });

      if (resp.ok) {
        const data = await resp.json();
        showAlert("It worked", "success");
      } else {
        const msg = await resp.text();
        console.log(msg);
        showAlert("Error!", "error");
      }
    } catch (error) {
      console.log("error", error);
      showAlert(`Error: ${error}`, "error");
    }

    // console.log("form data is: " + JSON.stringify(quiz));
  }

  const sectionUI = (
    <div className="flex flex-col gap-3" id="section-list">
      {sections.map((section, i) => (
        <div
          ref={(e) => {
            sectionRefs.current[i] = e;
          }}
          key={section.id}
          id={`section-${i}`}
          className="bg-base-100 grid grid-cols-1 border shadow-xl rounded-xl p-4"
        >
          {" "}
          <div className="card flex flex-col" key={i}>
            {" "}
            <div className="w-full flex justify-between">
              <h1 className="font-bold text-lg">Section #{i + 1}</h1>{" "}
              <button
                type="button"
                className="btn btn-error tooltip"
                data-tip="Delete section"
                onClick={() => removeSection(section.id)}
              >
                {" "}
                <FaRegTrashAlt size={20} />{" "}
              </button>{" "}
            </div>{" "}
            <select
              defaultValue="Pick a color"
              className="select"
              value={section.stage}
              onChange={(e) => updateSectionStage(section.id, e.target.value)}
            >
              <option disabled={true}>Pilih jenis section</option>
              <option>instruction</option>
              <option>quiz</option>
              {/* <option>Velvet</option> */}
            </select>
            <input
              type="number"
              className="input"
              value={section.time}
              onChange={(e) => updateSectionTimer(section.id, e.target.value)}
            />
            {section.questions.map((question: Question, i: any) => (
              <div
                key={question.id}
                className="card w-full bg-base-100 card-sm shadow-sm m-4 p-2"
              >
                {" "}
                <QuestionCard
                  id={question.id}
                  num={i + 1}
                  question={question.question_text}
                  img={null}
                  questionInstructions={question.quizInstructions}
                  choices={question.answers}
                  onAddInstructions={(data) =>
                    onAddInstructions(section.id, question.id, data)
                  }
                  onChange={(data) =>
                    updateQuestionData(section.id, question.id, data)
                  }
                  onAddAnswer={() => addAnswerChoice(section.id, question.id)}
                  onRemoveAnswer={(choiceIndex: any) =>
                    removeAnswerChoice(section.id, question.id, choiceIndex)
                  }
                  onChangeAnswers={(choiceIndex: any, value: any) =>
                    updateAnswersUniv(
                      section.id,
                      question.id,
                      choiceIndex,
                      value,
                    )
                  }
                  sectionStage={section.stage}
                  handleDelete={() => removeQuestion(section.id, question.id)}
                  // showData={() => showQuestionData(question.id)}
                />{" "}
              </div>
            ))}{" "}
            <div>
              {" "}
              <button
                type="button"
                className="btn btn-primary tooltip"
                onClick={() => addQuestionToSection(section.id)}
                data-tip="Add question"
              >
                {" "}
                <IoMdAdd size={18} />{" "}
              </button>{" "}
            </div>{" "}
          </div>{" "}
        </div>
      ))}{" "}
    </div>
  );

  return (
    <div className="p-5 bg-primary-slate grid grid-cols-4 gap-4 w-full">
      <form
        action=""
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 bg-white rounded-lg col-span-3"
      >
        {/* FORM INFO */}
        <div className="flex flex-col shadow p-4 rounded-lg">
          <input
            type="text"
            placeholder="Untitled Quiz"
            className="input input-ghost input-lg w-full"
            defaultValue={"Untitled Quiz"}
            onChange={(e: any) => setTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="Form description"
            className="textarea textarea-ghost w-full"
            onChange={(e: any) => setDescription(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => console.log(JSON.stringify(sections))}
          >
            Show questions json
          </button>
        </div>

        {/* FORM UI */}
        <div className="h-full flex flex-col gap-3">
          {/* SECTION UI */}
          <>{sectionUI}</>
          <div
            className="bg-blue-200 border-3 border-blue-400 border-dashed rounded-xl h-96 flex justify-center items-center cursor-pointer text-blue-400 font-bold"
            onClick={handleAddSection}
          >
            <IoMdAdd size={36} />
            Add new Section
          </div>
        </div>
      </form>
      <div className="rounded-xl bg-white shadow h-96 w-full p-2 top-5 sticky">
        <div className="grid grid-cols-8 gap-2 p-4">
          {sections.map((section, i) => (
            <button
              key={`btn-${section.id}`}
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToIndex(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
