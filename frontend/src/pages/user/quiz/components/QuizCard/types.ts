import React from "react";
import QuizCardBase from "./QuizCardBase";
import { title } from "framer-motion/client";
import type { UUID } from "crypto";

export interface ChoiceType {
  id: number | string;
  answer_choice: string;
  image?: string;
}

export interface QuizLayoutProps {
  title: string;
  description?: string;
  progressValue: number;
  progressLabel?: string;
  leftContent?: React.ReactNode;
  rightContent?: React.ReactNode;
  navigation?: React.ReactNode;
}
export interface QuizinstructionLayoutProps {
  title: string;
  description?: string;
  instructions?: React.ReactNode;
  leftContent: React.ReactNode;
  rightContent?: React.ReactNode;
  navigation?: React.ReactNode;
}
export interface QuizControllerProps {
  stage: "instruction" | "quiz";
  title: string;
  description?: string;
  leftContent: React.ReactNode;
  rightContent?: React.ReactNode;
  progressValue: any;
  navigation: any;
}
export interface QuestionType {
  id: number | string;
  noSoal: number;
  noSoalOverAll: number;
  question_text: string;
  question_type?: string;
  info: string;
  image?: string;
  choices: ChoiceType[];
  questionInstructions?: string;
}

export interface QuizMainProps {
  question: QuestionType;
  info?: string;
  isCheckbox: boolean;
  selectedAnswers?: Record<string | number, any>;
  selectedChange?: Record<string | number, any[]>;
  onRadioChange?: (questionId: any, choiceId: any) => void;
  onCheckboxChange?: (questionId: any, choiceId: any, checked: boolean) => void;

  title: string;
  description?: string;
  progressValue: number;
  progressLabel?: string;
  rightContent?: React.ReactNode;
  leftContent?: React.ReactNode;
  navigation?: React.ReactNode;
}

export interface QuizInstructionMainProps {
  question: QuestionType;
  info?: string;
  survey_instruction?: string;
  isCheckbox: boolean;
  selectedAnswers?: Record<string | number, any>;
  selectedCheckboxes?: any;
  selectedChange?: Record<string | number, any[]>;
  onRadioChange?: (questionId: any, choiceId: any) => void;
  onCheckboxChange?: (questionId: any, choiceId: any, checked: boolean) => void;

  title: string;
  description?: string;
  progressValue: number;
  progressLabel?: string;
  rightContent?: React.ReactNode;
  leftContent?: React.ReactNode;
  navigation?: React.ReactNode;
}
export interface QuizCardBaseProps {
  title: string;
  description?: string;
  progressValue: number;
  progressLabel?: string;
  Instructions?: React.ReactNode;
  rightContent?: React.ReactNode;
  leftContent?: React.ReactNode;
  children: React.ReactNode;
  navigation?: React.ReactNode;
}

export interface QuizIntructionBaseProps {
  title: string;
  description?: string;
  surveyInstructions?: React.ReactNode;
  rightContent?: React.ReactNode;
  leftContent?: React.ReactNode;
  children: React.ReactNode;
  navigation?: React.ReactNode;
}

export interface QuizChoiceListProps {
  question: QuestionType;
  selectedAnswers: Record<string | number, string | number>;
  onRadioChange: (questionId: any, choiceId: any) => void;
}

export interface QuizCheckboxListProps {
  question: QuestionType;
  selectedCheckboxes: Record<string | number, (string | number)[]>;
  onCheckboxChange: (questionId: any, choiceId: any, checked: boolean) => void;
  max?: number;
}

export interface QuizCardProps {
  question: QuestionType;
  info?: string;
  isCheckbox: boolean;
  selectedAnswers?: Record<string | number, any>;
  selectedChange?: Record<string | number, any[]>;
  onRadioChange?: (questionId: any, choiceId: any, checked: boolean) => void;

  title: string;
  description?: number;
  progressValue: number;
  progressLabel?: string;
  rightContent?: React.ReactNode;
  leftContent?: React.ReactNode;
  navigation?: React.ReactNode;
}

export type Question = {
  id: string;
  question_text: string;
  question_type: string;
  quizInstructions: string | undefined;
  image: any | null;
  answers: {
    id: any;
    image: any | null;
    answer_choice: string;
    status: boolean;
  }[];
};

export type Section = {
  id: string;
  time: number;
  stage: "instruction" | "quiz";
  questions: Question[];
};
