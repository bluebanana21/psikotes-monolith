// import React from "react";
// import { useRef } from "react";
// import { useNavigate } from "react-router-dom";

// export default function useQuizSubmit(
//   quizId: string | undefined,
//   selectedAnswers: Record<number, number>,
//   selectedCheckboxes: Record<number, number[]>,
// ) {
//   const hasSubmitted = useRef(false);
//   const navigate = useNavigate();

//   const submitQuiz = async () => {
//     if (hasSubmitted.current) return;
//     hasSubmitted.current = true;

//     const radioAnswers = Object.entries(selectedAnswers).map(
//       ([_, choiceId]) => ({
//         questionChoiceId: choiceId,
//       }),
//     );

//     const checkboxAnswers = Object.entries(selectedCheckboxes).flatMap(
//       ([_, choiceIds]) =>
//         choiceIds.map((choiceId) => ({ questionChoiceId: choiceId })),
//     );

//     const combinedAnswers = [...radioAnswers, ...checkboxAnswers];

//     for (const [key, value] of Object.entries(combinedAnswers)) {
//       console.log(`${key}: ${value}`);
//     }

//     try {
//       const response = await fetch(
//         `http://localhost:3005/api/send-quiz/${quizId}`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//           },
//           body: JSON.stringify({
//             answerData: {
//               answers: combinedAnswers,
//             },
//           }),
//         },
//       );

//       if (response.ok) {
//         localStorage.setItem(`modul${quizId}Done`, "true");
//         navigate("/user/modul");
//       } else {
//         console.log("Failed to send survey");
//       }
//     } catch (error) {
//       console.error("Survey sending error:", error);
//     }
//   };

//   return { submitQuiz };
// }
