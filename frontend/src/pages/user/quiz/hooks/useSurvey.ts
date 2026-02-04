// import React from "react";
// import { useState,useEffect } from "react";

// export interface SurveyType {
//   id: number;
//   title: string;
//   description: string;
//   startDate: string;
//   endDate: string;
//   sections: any[];
// }

// export default function useSurvey(surveyId?: string) {
//     const [survey, setSurvey] = useState<SurveyType | null>(null);

//     useEffect(() => {
//         if (!surveyId) return;

//         fetch(`http://localhost:3005/api/get-survey/${surveyId}`)
//             .then((res) => res.json())
//             .then((data) => setSurvey(data))
//             .catch((err) => console.log("Error fetching survey", err))
//     }, [surveyId]);

//     return { survey, setSurvey };
// }