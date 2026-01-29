export interface Choice {
  answer_choice: string;
  question_id: number;
  status: boolean;
  image?: string | null;
}

export interface Question {
  id: number;
  section_id: number;
  no_soal: number;
  question_text: string;
  question_type: "choice" | "multi-choice";
  choices?: Choice[];
  image?: string | null;
  questionInstructions?: string | null
}

export interface Section {
  questions: Question[];
  time: number;
  stage: string;
  surveyInstructions: string;
}

export interface Survey {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  sections: Section[];
}
