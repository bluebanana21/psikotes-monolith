import React from "react";
import { useQuiz } from "../context/QuizProvider";


const Timer: React.FC = () => {
    const { time } = useQuiz();

    const minutes = Math.floor(time / 60)
    const seconds = time % 60

    return (
        <div className="flex item-center justify-center px-4 py-2 bg-transparent rounded-lg shadow inner-shadow-primary">
            <span className="font-sm text-base-content  ">
                {`Waktu tersisa = ${minutes.toString().padStart(2, "0")} : ${seconds.toString().padStart(2, "0")}`}
            </span>
        </div>
    )
}

export default Timer;

