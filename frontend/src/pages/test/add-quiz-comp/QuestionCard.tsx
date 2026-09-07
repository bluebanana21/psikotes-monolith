import { useState } from "react";
import { FaFileImage, FaRegImage } from "react-icons/fa6";
import { IoIosCheckmark, IoMdAdd, IoMdClose } from "react-icons/io";
import { FaRegTrashAlt } from "react-icons/fa";

export default function QuestionCard({
  id,
  num,
  question,
  img,
  choices,
  onAddInstructions,
  onChange,
  onAddAnswer,
  onRemoveAnswer,
  onChangeAnswers,
  handleDelete,
  sectionStage,
  questionInstructions,
  // showData,
}: {
  id: string;
  num: number;
  question: string;
  img: any;
  choices: any[];
  onAddInstructions: (value: any) => void;
  onChange: (value: any) => void;
  onAddAnswer: (value: any) => void;
  onRemoveAnswer: (value: any) => void;
  onChangeAnswers: (value: any, value2: any) => void;
  handleDelete: () => void;
  sectionStage: string;
  questionInstructions: string | undefined;
  // showData: () => void;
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

        <div className="tooltip" data-tip="Delete question">
          <button type="button" onClick={handleDelete} className="btn">
            <IoMdClose size={24} />
          </button>
        </div>
      </div>
      <img src={image} alt={"img-name-" + img} />

      <div className="">
        <input
          type="text"
          className="input"
          value={question}
          onChange={(e) => onChange(e.target.value)}
        />

        <div className="tooltip" data-tip="Add Image">
          <label className="btn btn-primary">
            <FaRegImage />
            <input
              type="file"
              className="hidden"
              id=""
              onChange={(e) => {
                onChange(e.target.files![0]);
                setImg(
                  e.target.files![0]
                    ? URL.createObjectURL(e.target.files![0])
                    : undefined,
                );
              }}
            />
          </label>
        </div>
      </div>
      {sectionStage === "instruction" ? (
        <>
          <textarea
            className="textarea"
            value={questionInstructions}
            onChange={(e) => onAddInstructions(e.target.value)}
          />
        </>
      ) : null}

      <div className="grid grid-cols-2 gap-2">
        {choices.map((choice, i) => (
          <div
            key={i}
            className={`rounded p-1 ${choice.status ? "bg-green-100" : "bg-red-100"} flex flex-col justify-center items-center`}
          >
            <img
              src={URL.createObjectURL(new Blob([choice.image]))}
              alt="Image-here"
            />
            <div className="flex justify-center items-center">
              <input
                type="text"
                className="input"
                value={choice.value}
                onChange={(e) => onChangeAnswers(i, e.target.value)}
              />

              <div className="tooltip" data-tip="Add image">
                <label className="btn btn-ghost btn-sm">
                  <FaRegImage />
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => onChangeAnswers(i, e.target.files![0])}
                  />
                </label>
              </div>

              <div className="tooltip" data-tip="Remove answer">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => onRemoveAnswer(i)}
                >
                  <FaRegTrashAlt />
                </button>
              </div>
            </div>

            <div className="">
              <label className="toggle text-base-content">
                <input
                  type="checkbox"
                  checked={choice.status}
                  onChange={(e) => onChangeAnswers(i, e.target.checked)}
                />
                <IoMdClose size={16} />
                <IoIosCheckmark size={16} />
              </label>
            </div>
          </div>
        ))}
        <button
          type="button"
          className="btn tooltip"
          onClick={onAddAnswer}
          data-tip="Add answer choice"
        >
          <IoMdAdd />
        </button>
      </div>
    </div>
  );
}
