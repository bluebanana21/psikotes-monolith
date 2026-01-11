export interface Answer {
  takerId: number;
  answerText?: string | null;
  questionId?: number | null;
  questionChoiceId?: number | null;
}

export interface Answer_choice {
  takerId: number;
  questionChoiceId: number;
}

export interface AnswerRequest {
  answers: [];
}

//results yang ini hasil jawaban langsung dari request POST user
export interface results {
  takerId: number;
  surveyId: number;
  answers: [];
}

// results yang ini columnnya sama kaya yang di db
export interface resultsFromDb {
  id: number;
  takerId: number;
  surveyId: number;
  results: [];
}

//results ini nanti buat nilai survey kosticknya
export interface kostickResults {
  userId: number;
  G: number;
  L: number;
  I: number;
  T: number;
  V: number;
  S: number;
  R: number;
  D: number;
  C: number;
  E: number;
  N: number;
  A: number;
  P: number;
  X: number;
  B: number;
  O: number;
  Z: number;
  K: number;
  F: number;
  W: number;
}

export interface CIFTResults {
  id: number;
  resultId: number;
  jumlahBenar: number;
  description: string;
  IQ: number;
  scale: number;
}

export interface KostickScores {
  G: number;
  L: number;
  I: number;
  T: number;
  V: number;
  S: number;
  R: number;
  D: number;
  C: number;
  E: number;
  N: number;
  A: number;
  P: number;
  X: number;
  B: number;
  O: number;
  Z: number;
  K: number;
  F: number;
  W: number;
}
