export interface Answer {
  takerId: number;
  answerText: string;
  questionId: number;
}

export interface Answer_choice {
  takerId: number;
  questionChoiceId: number;
}

export interface AnswerRequest {
  answers: [];
}

export interface results {
  takerId: number;
  surveyId: number;
  answers: [];
}
