import React from "react";

type TimerProps = {
    time: number
}

const Timer: React.FC<TimerProps> = ({ time }) => {
    const minutes = Math.floor(time / 60)
    const seconds = time % 60

    return (
        <div className="flex item-center justify-center px-4 py-2 bg-base-100 rounded-lg shadow">
            <span className="font-semibold text-base-content">
                {`${minutes.toString().padStart(2, "0")} : ${seconds.toString().padStart(2, "0")}`}
            </span>
        </div>
    )
}

export default Timer;

