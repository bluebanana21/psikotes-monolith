import React, { useEffect, useState, createContext, useContext, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuizEngine, type MultiAnswers, type SingleAnswers } from "../types/QuizEngine";

type QuizContextType = {
  quiz: any | null;
  selectedAnswers: SingleAnswers;
  selectedCheckboxes: MultiAnswers;
  currentStep: number;
  currentQuestionIndex: number; time: number;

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

  const engine = useQuizEngine(quizId! ?? "0");

  const hasSubmitted = useRef(false);
  const timerRef = useRef<number | null>(null);

  const [quiz, setSurvey] = useState<any>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<SingleAnswers>({});
  const [selectedCheckboxes, setSelectedCheckboxes] = useState<MultiAnswers>({});
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0); // NEW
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

    const answers = engine.formatAnswers(selectedAnswers, selectedCheckboxes);
    console.log(answers);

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

      console.log(response.body);

      if (response.ok) {
        engine.clearTime();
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
        currentQuestionIndex,
        time,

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
