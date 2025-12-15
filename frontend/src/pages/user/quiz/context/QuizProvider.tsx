import React, { useEffect, useState, createContext, useContext, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuizEngine, type MultiAnswers, type SingleAnswers } from "../types/QuizEngine";

type QuizView = "instruction" | "quiz";
type QuizContextType = {
  quiz: any | null;
  selectedAnswers: SingleAnswers;
  selectedCheckboxes: MultiAnswers;
  currentStep: number;
  currentQuestionIndex: number; time: number;
  progressValue: number;
  progressLabel: string;
  currentView: QuizView;
  isInstructionStep: boolean;

  handleChoiceChange: (q: number, choice: number) => void;
  handleCheckboxChange: (q: number, choice: number, checked: boolean) => void;
  handleNext: () => void;
  handlePrevious: () => void;
  handleSectionChange: (section: number) => void;
  handleQuestionChange: (questionIndex: number) => void;
  submitQuiz: () => Promise<void>;
};

export const QuizContext = createContext<QuizContextType | null>(null);

export function QuizProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const { quizId } = useParams<{ quizId?: string }>();

  const hasSubmitted = useRef(false);
  const timerRef = useRef<number | null>(null);
  const [quiz, setSurvey] = useState<any>(null);

  const engine = useQuizEngine(quizId! ?? "0", quiz);
  const [selectedAnswers, setSelectedAnswers] = useState<SingleAnswers>({});
  const [selectedCheckboxes, setSelectedCheckboxes] = useState<MultiAnswers>({});
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);

  const [time, setTime] = useState<any>(null);

  let timeToFinish = useRef(0);
  const instructionSections = [0, 2, 4, 6]; //section mulainya dari 0

  //progress bar value
  const completedSections = quiz ? quiz.sections.filter((section: any, index: number) => {
    if (instructionSections.includes(index)) {
      return index < currentStep;
    }

    return section.questions.every((question: any) => {
      return (
        selectedAnswers[question.id] !== undefined ||
        (selectedCheckboxes[question.id]?.length ?? 0) > 0
      )
    })
  }).length : 0;

  const totalSections = quiz ? quiz.sections.length : 0;

  const progressValue =
    totalSections > 0 ? (completedSections / totalSections) * 100 : 0;

  console.log(currentStep)

  useEffect(() => {

    if (!quizId) return;
    fetch(`http://localhost:3005/api/quiz/${quizId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setSurvey(data))
      .catch((err) => console.error("Fetch quiz error:", err));
  }, [quizId]);

  useEffect(() => {
    if (!quiz) {
      return;
    }
    setTime(engine.loadTime(currentStep))
  }, [currentStep, quiz])


  const startTimer = () => {
    if (timerRef.current != null) {
      return;
    }

    timerRef.current = window.setInterval(() => {
      timeToFinish.current = timeToFinish.current + 1;
      console.log(timeToFinish.current);
      setTime((prev: any) => {
        const newTime = prev - 1;
        engine.saveTime(currentStep, newTime);

        if (newTime <= 0) {

          const isLastSection = quiz && currentStep >= quiz.sections.length - 1;

          if (isLastSection) {
            if (timerRef.current != null) {
              clearInterval(timerRef.current);
              timerRef.current = null;
            }

            void submitQuiz()
          } else {
            setCurrentStep(prev => prev + 1);
            setCurrentQuestionIndex(0);
          }
          return 0;
        }
        return newTime;
      });
    }, 1000);
  };


  const pauseTimer = () => {
    if (timerRef.current != null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    if (instructionSections.includes(currentStep) && Number(quizId) == 1) {
      pauseTimer();
    } else if (currentStep == 0 && Number(quizId) == 2) {
      pauseTimer()
    } else {
      startTimer();
    }

    return pauseTimer;
  }, [currentStep]);

  const handleChoiceChange = (q: number, choice: number) => {
    setSelectedAnswers((prev) => engine.handleChoice(prev, q, choice));
  };

  const handleCheckboxChange = (q: number, choice: number, checked: boolean) => {
    setSelectedCheckboxes((prev) => engine.handleCheckbox(prev, q, choice));
  };

  // Handle next question or section
  const handleNext = () => {
    if (!quiz) return;

    const currentSection = quiz.sections[currentStep];
    const questionsInSection = currentSection.questions.length;

    if (currentQuestionIndex < questionsInSection - 1) {
      // Lanjut ke question berikut
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Lanjut ke section berikut & reset question index
      setCurrentStep(prev => engine.nextStep(prev));
      setCurrentQuestionIndex(0);
    }
  };

  const handlePrevious = () => {
    if (!quiz) return;

    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else if (currentStep > 0) {
      const prevStep = engine.prevStep(currentStep);
      setCurrentStep(prevStep);
      const prevSection = quiz.sections[prevStep];
      setCurrentQuestionIndex(prevSection.questions.length - 1);
    }
  };

  // ganti soal di section current
  const handleQuestionChange = (questionIndex: number) => {
    setCurrentQuestionIndex(questionIndex - 1);
  };

  const handleSectionChange = (section: number) => {
    setCurrentStep(engine.jumpToSection(section));

    // reset question index kolo ganti section
    setCurrentQuestionIndex(0);
  };

  const submitQuiz = async () => {
    if (hasSubmitted.current) return;
    hasSubmitted.current = true;

    const radioAnswers = Object.entries(selectedAnswers).map(
      ([_, choiceId]) => ({
        questionChoiceId: choiceId,
      }),
    );

    const checkboxAnswers = Object.entries(selectedCheckboxes).flatMap(
      ([_, choiceIds]) =>
        choiceIds.map((choiceId) => ({ questionChoiceId: choiceId })),
    );

    const combinedAnswers = [...radioAnswers, ...checkboxAnswers];

    for (const [key, value] of Object.entries(combinedAnswers)) {
      console.log(`${key}: ${value}`);
    }

    try {
      const response = await fetch(
        `http://localhost:3005/api/send-quiz/${quizId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            time: timeToFinish.current,
            answerData: {
              answers: combinedAnswers,
            },
          }),
        },
      );

      if (response.ok) {
        localStorage.setItem(`modul${quizId}Done`, "true");
        navigate("/user/modul");
      } else {
        console.log("Failed to send survey");
      }
    } catch (error) {
      console.error("Survey sending error:", error);
    }
  };

  const isInstructionStep = instructionSections.includes(currentStep);

  const currentView: QuizView = isInstructionStep
    ? "instruction"
    : "quiz"

  return (
    <QuizContext.Provider
      value={{
        quiz,
        selectedAnswers,
        selectedCheckboxes,
        currentStep,
        currentQuestionIndex,
        time,
        progressValue,
        progressLabel: `Section ${currentStep + 1} of ${totalSections}`,
        currentView,
        isInstructionStep,
        handleChoiceChange,
        handleCheckboxChange,
        handleNext,
        handlePrevious,
        handleSectionChange,
        handleQuestionChange,

        submitQuiz,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) throw new Error("useQuiz must be used inside Quizprovider");
  return context;
}
