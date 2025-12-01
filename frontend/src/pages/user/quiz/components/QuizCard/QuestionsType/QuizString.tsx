import React from "react";

export default function QuizString({ text }: { text:string}) {
    return (
        <div className="flex max-h-40 min-h-40 overflow-auto p-3 mx-auto rounded-mb mb-4 text-start items-start justify-center">
            <p className="text-base-content leading-relaxed">
                {text}
            </p>
        </div>
    );
}