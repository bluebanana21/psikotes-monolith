// import React from "react";
// import { useState, useEffect } from "react";

// export default function useTimer(
//   surveyId: string | undefined,
//   onExpire: () => void,
// ) {
//   const [time, setTime] = useState(0);

//   useEffect(() => {
//     if (!surveyId) return;

//     setTime(Number(surveyId) === 1 ? 3000 : 1800);

//     const timer = setInterval(() => {
//       setTime((prev) => {
//         if (prev === 0) {
//           clearInterval(timer);
//           onExpire();
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [surveyId]);

//   return { time, setTime };
// }
