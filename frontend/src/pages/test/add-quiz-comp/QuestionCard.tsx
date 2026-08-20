import { useState } from "react";
import { IoIosCheckmark, IoMdClose } from "react-icons/io";

export default function QuestionCard({
  id,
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
  id: string;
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
          <div key={i}>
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
