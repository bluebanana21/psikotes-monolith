import React from "react";
import QuizCardBase from "./QuizCardBase";
import { title } from "framer-motion/client";

export interface ChoiceType {
  id: number | string;
  answer_choice: string;
  image?: string;
}

export interface QuestionType {
  id: number | string;
  noSoal: number;
  question_text: string;
  question_type?: string;
  info: string;
  image?: string;
  choices: ChoiceType[];
}

export interface QuizCardBaseProps {
  title: string;
  description?: string;
  progressValue: number;
  progressLabel?: string;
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
  selectedAnswers: Record<string | number, (string | number)[]>;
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

