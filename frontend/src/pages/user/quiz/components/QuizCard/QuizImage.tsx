import React from "react";

export default function QuizImage({ src }: { src: string }) {
  return (
    <img 
        src={src} 
        className="h-40 object-contain mx-auto rounded-mb mb-4" 
    />
  );
}
