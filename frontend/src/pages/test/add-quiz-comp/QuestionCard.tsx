import { useState } from "react";
import { IoIosCheckmark, IoMdAdd, IoMdClose } from "react-icons/io";

export default function QuestionCard({
  id,
  num,
  question,
  img,
  choices,
  onChange,
  onImgChange,
  onAddAnswer,
  onRemoveAnswer,
  onChangeAnswers,
  handleDelete,
  showData,
}: {
  id: string;
  num: number;
  question: string;
  img: any;
  choices: any[];
  onChange: (value: string) => void;
  onImgChange: (value: any) => void;
  onAddAnswer: (value: any) => void;
  onRemoveAnswer: (value: any) => void;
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
        <h1>{id}</h1>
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

      <input
        type="text"
        className="input"
        value={question}
        onChange={(e) => onChange(e.target.value)}
      />

      <div className="grid grid-cols-2 gap-2">
        {choices.map((choice, i) => (
          <div
            key={i}
            className={`rounded p-1 ${choice.isCorrect ? "bg-green-100" : "bg-red-100"}`}
          >
            <img
              src={URL.createObjectURL(new Blob([choice.img]))}
              alt="Image-here"
            />
            <button
              type="button"
              className="btn btn-error"
              onClick={() => onRemoveAnswer(i)}
            >
              <IoMdClose />
            </button>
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
              onChange={(e) => onChangeAnswers(i, e.target.files![0])}
            />

            <label className="toggle text-base-content">
              <input
                type="checkbox"
                checked={choice.isCorrect}
                onChange={(e) => onChangeAnswers(i, e.target.checked)}
              />
              <IoMdClose size={16} />
              <IoIosCheckmark size={16} />
            </label>
            <h1>hi {choice.isCorrect.toString()}</h1>
          </div>
        ))}
        <div className="">
          <button type="button" className="btn" onClick={onAddAnswer}>
            <IoMdAdd />
          </button>
        </div>
      </div>
    </div>
  );
}
