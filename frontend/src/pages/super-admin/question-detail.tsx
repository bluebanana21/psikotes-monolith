import type { responseType } from "../../interfaces/interfaces";
import React, { useEffect, useRef, useState } from "react";
import QuizImage from "../user/quiz/components/QuizCard/QuestionsType/QuizImage";
import QuizCardBase from "../user/quiz/components/QuizCard/QuizCardBase";
import { useModal } from "../../components/modal/Modal_alert";
import { useParams } from "react-router-dom";
import { useAlert } from "../../components/alert";
import { useBreadcrumb } from "../../context/breadcrumbContext";
import { BiSolidEditAlt } from "react-icons/bi";

const questionDetail = () => {
  const [questionResponse, setQuestionResponse] = useState<responseType>();
  const [instruction, setInstruction] = useState<string>();
  const updateInstructionRef = useRef<any>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const { confirm } = useModal();
  const { showAlert } = useAlert();
  const { setBreadcrumbs } = useBreadcrumb();
  const { questionId } = useParams();
  const { modulId, quizId } = useParams();
  const MAX_INSTRUCTION = 300;

  useEffect(() => {
    setBreadcrumbs([
      { label: "quiz", path: "/super-admin/super-quiz" },
      {
        label: `quiz-deskripsi/${quizId}`,
        path: `/super-admin/super-quiz/${quizId}`,
      },
      {
        label: `quiz-instruksi`,
        path: `/super-admin/super-quiz/${quizId}/quizInstructions/${quizId}`,
      },
      {
        label: `Instruksi ${quizId}`,
        path: `/super-admin/super-quiz/${quizId}/quizInstructions/${quizId}/question/${questionId}`,
      },
    ]);
  }, [setBreadcrumbs]);

  useEffect(() => {
    fetch(`http://localhost:3005/api/question-instructions/${questionId}`)
      .then((res) => res.json())
      .then((data) => {
        setQuestionResponse(data);
      })
      .catch((error) => console.error(`error fetching questions: ${error}`));

    const ws = new WebSocket("ws://localhost:3005");
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("websocket connected in modal");

      ws.send(JSON.stringify({ type: "GET_INITIAL_DATA" }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        switch (data.type) {
          case "QUESTION_UPDATED":
            console.log("clients updated", data.payload);
            setQuestionResponse(data.payload);
            break;

          default:
            break;
        }
      } catch (error) {}
    };
  });

  if (!questionResponse) {
    return <>No data found</>;
  }

  const question = questionResponse?.data;

  const editData = () => {};

  const openUpdateInstructionModal = () => {
    setInstruction(question.questionInstructions);
    updateInstructionRef.current?.showModal();
  };

  const handleUpdate = async () => {
    updateInstructionRef.current?.close();
    console.log("Updating instructions...");
    const ok = await confirm({
      intent: "info",
      title: "Update Instructions",
      message:
        "The instructions for this question will be updatetd. Are you sure?",
      confirmText: "Update Instruction",
      cancelText: "Cancel",
    });

    if (!ok) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:3005/api/question-instructions/${questionId}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            instructions: instruction,
          }),
        },
      );

      if (response.ok) {
        showAlert("Instructions succesfully updated", "success");
      } else {
        showAlert("Instructions failed to update", "error");
      }
    } catch (error) {
      showAlert("Instructions failed to update", "error");
      console.error("Error occured: ", error);
    }
  };

  // function handleInstructionChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
  //   const value = e.target.value;

  //   if (value.length <= MAX_INSTRUCTION) {
  //     setInstruction(value);
  //   } else {
  //     setInstruction(value.slice(0, MAX_INSTRUCTION));
  //   }
  // }

  function handleInstructionPaste(
    e: React.ClipboardEvent<HTMLTextAreaElement>,
  ) {
    const paste = e.clipboardData.getData("text");
    const allowed = MAX_INSTRUCTION - (instruction ? instruction.length : 0);
    if (paste.length > allowed) {
      e.preventDefault();
      const truncated = paste.slice(0, Math.max(0, allowed));
      const newVal = (instruction || "") + truncated;
      setInstruction(newVal.slice(0, MAX_INSTRUCTION));
    }
  }

  // console.log("Question ID is ", questionId);

  return (
    <>
      <dialog
        ref={updateInstructionRef}
        id="Edit_Instruction_Modal"
        className="modal modal-bottom sm:modal-middle"
      >
        <form
          method="dialog"
          className="modal-backdrop"
          onClick={() => updateInstructionRef.current?.close()}
        />

        <div className="modal-box relative">
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h3 className="font-bold text-lg">Update Instructions</h3>
            <button
              type="button"
              className="btn btn-sm btn-circle btn-ghost"
              onClick={() => updateInstructionRef.current?.close()}
            >
              ✕
            </button>
          </div>

          <form
            className="px-6 py-4 space-y-6 max-h-[70vh] overflow-y-auto"
            onSubmit={(e) => {
              e.preventDefault();
              handleUpdate();
            }}
          >
            <section>
              <h4 className="font-medium opacity-70">Instruction Text</h4>
              <textarea
                placeholder="Write instruction here (max 300 characters)"
                value={instruction}
                // onChange={handleInstructionChange}
                onChange={(e) => setInstruction(e.target.value)}
                onPaste={handleInstructionPaste}
                maxLength={300}
                rows={6}
                className="textarea textarea-bordered w-full min-h-30 resize-y"
              />

              <div className="flex items-center justify-between text-sm opacity-70">
                <span>{instruction?.length || 0}/300 characters</span>
                <span>{300 - (instruction?.length || 0)} left</span>
              </div>
            </section>

            <div className="pt-4">
              <button
                className="btn btn-custom w-full"
                type="submit"
                disabled={!instruction || instruction.trim().length === 0}
              >
                Update Instruction
              </button>
            </div>
          </form>
        </div>
      </dialog>

      <div className="bg-primary-slate min-h-screen px-4 md:px-12 py-6">
        <div
          className="
            grid grid-cols-1
            lg:grid-cols-[1fr_230px]
            w-full 
            gap-5"
        >
          <div className="w-full min-h-[70vh]">
            <QuizCardBase
              title={""}
              description={""}
              progressValue={0}
              progressLabel={""}
              // navigation={navigation?}
            >
              <div className="">
                <div className="px-2 text-sm leading-relaxed">
                  {question.questionInstructions &&
                  typeof question.questionInstructions === "string" ? (
                    <div
                      className="prose border-1 border-red-700 bg-red-200/50 opacity-90 rounded-2xl max-w-none mt-5 p-2"
                      dangerouslySetInnerHTML={{
                        __html: question.questionInstructions,
                      }}
                    ></div>
                  ) : (
                    question.questionInstructions
                  )}
                </div>
                <div className=" flex items-start justify-start mb-2 gap-5 p-4">
                  <h3 className="font-medium mb-2">
                    {question.noSoal || question.noSoal}.{" "}
                    {question.questionText}
                  </h3>

                  {question.question_text && <p>{question.question_text}</p>}
                </div>
                {question.imagePath && <QuizImage src={question.imagePath} />}

                {question.questionType == "choice" ? (
                  <div className="grid auto-cols-fr grid-flow-col w-full gap-3 p-10">
                    {question.choices.map((choice: any) => (
                      <label
                        key={choice.id}
                        className={`quiz-option flex flex-col items-center justify-center text-center transition cursor-pointer rounded-md p-2 w-full`}
                      >
                        <input type="radio" className="hidden" />
                        {choice.answer_choice}
                        {choice.imagePath && (
                          <img
                            src={choice.imagePath}
                            className="h-16 object-contain mb-1"
                          />
                        )}
                      </label>
                    ))}
                  </div>
                ) : (
                  <div className="grid auto-cols-fr grid-flow-col w-full gap-3">
                    {question.choices.map((choice: any) => {
                      return (
                        <label
                          key={choice.id}
                          className={`quiz-option flex flex-col items-center justify-center rounded-lg w-full p-2 transition "" `}
                        >
                          <input
                            type="checkbox"
                            disabled
                            // checked={isChecked}
                            // disabled={isDisabled}
                            // onChange={(e) =>
                            //   onCheckboxChange(question.id, choice.id, e.target.checked)
                            // }
                          />

                          {choice.imagePath && (
                            <img
                              src={choice.imagePath}
                              className="h-16 object-contain mb-1"
                              alt={choice.answer_choice}
                            />
                          )}
                          <span className="text-center">
                            {choice.answer_choice}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            </QuizCardBase>
          </div>

          <aside className="hidden lg:flex flex-col w-[230px] shrink-0 space-y-4">
            <button
              className="btn btn-custom w-full"
              onClick={() => {
                openUpdateInstructionModal();
              }}
            >
              Edit Instruction text <BiSolidEditAlt />
            </button>
          </aside>
        </div>
      </div>
    </>
  );
};

export default questionDetail;
