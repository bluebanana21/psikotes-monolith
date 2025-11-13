import React, { useEffect, useState, createContext, useContext, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuizEngine, type MultiAnswers, type SingleAnswers } from "../types/QuizEngine";


type QuizContextType = {
  quiz: any | null;
  selectedAnswers: SingleAnswers;
  selectedCheckboxes: MultiAnswers;
  currentStep: number;
  time: number;

  handleChoiceChange: (q: number, choice: number) => void;
  handleCheckboxChange: (q: number, choice: number, checked: boolean) => void;
  handleNext: () => void;
  handlePrevious: () => void;
  handleSectionChange: (section: number) => void;

  submitQuiz: () => Promise<void>;
};

export const QuizContext = createContext<QuizContextType | null>(null);

export function QuizProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const { quizId } = useParams<{ quizId?: string }>();

  const engine = useQuizEngine(quizId! ?? "0");

  const hasSubmitted = useRef(false);
  const timerRef = useRef<number | null>(null);

  const [quiz, setSurvey] = useState<any>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<
    SingleAnswers
  >({});
  const [selectedCheckboxes, setSelectedCheckboxes] = useState<
    MultiAnswers
  >({});
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [time, setTime] = useState<number>(() => engine.loadTime());

  const instructionSections = [1, 3, 5, 7];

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
    engine.saveTime(time);
  }, [time, quizId]);

  const startTimer = () => {
    if (timerRef.current != null) return;

    timerRef.current = window.setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          if (timerRef.current != null) {
            clearInterval(timerRef.current!);
            timerRef.current = null;
          }
          void submitQuiz();
          return 0;
        }
        return prev - 1;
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
    if (instructionSections.includes(currentStep)) {
      pauseTimer();
    } else {
      startTimer();
    }

    return pauseTimer;
  }, [currentStep]);

  const handleChoiceChange = (q: number, choice: number) => {
    setSelectedAnswers((prev) => engine.handleChoice(prev, q, choice));
  };

  const handleCheckboxChange = (
    q: number,
    choice: number,
    checked: boolean
  ) => {
    setSelectedCheckboxes(prev => engine.handleCheckbox(prev, q, choice,));
  };
  const handleNext = () => setCurrentStep((p) => engine.nextStep(p));
  const handlePrevious = () => setCurrentStep((p) => engine.prevStep(p));
  const handleSectionChange = (section: number) => setCurrentStep(engine.jumpToSection(section));



  const submitQuiz = async () => {
    if (hasSubmitted.current) return;
    hasSubmitted.current = true;

    const answers = engine.formatAnswers(selectedAnswers, selectedCheckboxes)
    console.log(answers)
    for (const [key, value] of Object.entries({ answers })) {
      console.log(`${key}: ${value}`)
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
            answerData: { answers },
          }),
        }
      );

      console.log(response.body)

      if (response.ok) {
        engine.clearTime()
        localStorage.setItem(`modul${quizId}Done`, "true");
        navigate("/user/modul");
      } else {
        console.warn("Failed to send quiz");
      }
    } catch (err) {
      console.error("Survey sending error:", err);
    }
  };

  return (
    <QuizContext.Provider
      value={{
        quiz,
        selectedAnswers,
        selectedCheckboxes,
        currentStep,
        time,

        handleChoiceChange,
        handleCheckboxChange,
        handleNext,
        handlePrevious,
        handleSectionChange,

        submitQuiz,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) throw new Error("useQuiz must be used inside Quizprovider")
  return context;
}
