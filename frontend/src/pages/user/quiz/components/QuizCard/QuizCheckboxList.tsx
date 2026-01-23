import type { QuizCheckboxListProps } from "./types";

export default function QuizCheckboxList({
  question,
  selectedCheckboxes,
  onCheckboxChange,
  max = 2,
}: QuizCheckboxListProps) {
  console.log("Sekected ", selectedCheckboxes);
  const selectedCount = selectedCheckboxes[question.id]?.length || 0;

  console.log(
    `Question ${question.id}: selectedCount = ${selectedCount}, isDisabled calculation for choices`,
  );

  return (
    <>
      <p className="text-sm mb-2">
        Pilih tepat {max} opsi ({selectedCount}/{max})
      </p>
      <div className="grid auto-cols-fr grid-flow-col w-full gap-3">
        {question.choices.map((choice) => {
          const isChecked = selectedCheckboxes[question.id]?.includes(
            choice.id,
          );
          const isDisabled = !isChecked && selectedCount >= max;

          return (
            <label
              key={choice.id}
              className={`quiz-option flex flex-col items-center justify-center rounded-lg w-full p-2 transition ${
                isChecked ? "quiz-option-selected" : ""
              } ${
                isDisabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              <input
                type="checkbox"
                checked={isChecked}
                disabled={isDisabled}
                onChange={(e) =>
                  onCheckboxChange(question.id, choice.id, e.target.checked)
                }
              />

              {choice.image && (
                <img
                  src={choice.image}
                  className="h-16 object-contain mb-1"
                  alt={choice.answer_choice}
                />
              )}
              <span className="text-center">{choice.answer_choice}</span>
            </label>
          );
        })}
      </div>
    </>
  );
}
