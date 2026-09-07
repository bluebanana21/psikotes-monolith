import { useEffect, useState } from "react";

function ViewAltQuiz() {
  const [quizData, setQuizData] = useState();

  useEffect(() => {
    console.log("Hello!");
    fetch("/api/quiz/1")
      .then((res) => res.json())
      .then((data) => setQuizData(data))
      .catch((error) => console.error(`error: ${error}`));
  }, []);

  return <h1>hello {quizData}</h1>;
}

export default ViewAltQuiz;
