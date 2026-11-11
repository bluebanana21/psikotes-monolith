import React, {
  useEffect,
  useState,
  createContext,
  useContext,
  useRef,
} from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  useQuizEngine,
  type MultiAnswers,
  type SingleAnswers,
} from "../types/QuizEngine";
import { useModal } from "../../../../components/modal/Modal_alert";
import { useLoading } from "../../../../context/LoadingContext";
import Webcam from "react-webcam";
import type { responseType } from "../../../../interfaces/interfaces";
import { useQuery } from "@tanstack/react-query";

const getQuizR = (quizId: any) => {
  return useQuery({
    queryKey: ["quiz", quizId],
    queryFn: async () => {
      const res = await fetch(`/api/quiz/${quizId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (!res.ok) throw new Error("Failed to fetch quiz");

      return await res.json();
    },
    enabled: !!quizId,
  });
};

type QuizView = "instruction" | "quiz";
type QuizContextType = {
  quiz: any | null;
  quizId: any;
  selectedAnswers: SingleAnswers;
  selectedCheckboxes: MultiAnswers;
  currentStep: number;
  currentQuestionIndex: number;
  time: number;
  progressValue: any;
  progressLabel: string;
  currentView: QuizView;
  // isInstructionStep: boolean;

  handleChoiceChange: (q: number, choice: number, status: number) => void;
  handleCheckboxChange: (q: number, choice: number, checked: boolean) => void;
  handleNext: () => void;
  handlePrevious: () => void;
  handleSectionChange: (section: number) => void;
  handleQuestionChange: (questionIndex: number) => void;
  submitQuiz: () => Promise<void>;
  clearSavedProgress: () => void; // clear saved data
  hasUnansweredQuestionsInCurrentSection: () => void;
  getUnansweredQuestionsInSection: (section: number) => void;
  getUnansweredCount: (section: number) => void;
  navigateToFirstUnanswered: () => void;
};
export const QuizContext = createContext<QuizContextType | null>(null);

export function QuizProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const { quizId } = useParams<{ quizId?: string }>();
  const { data: quiz, isLoading: quizLoading } = getQuizR(quizId);
  const { wrap } = useLoading();
  const { confirm } = useModal();

  const webcamRef = useRef<Webcam>(null);
  const hasSubmitted = useRef(false);
  const timerRef = useRef<number | null>(null);

  const [userResponse, setUserResponse] = useState<responseType | null>(null);
  // const [quiz, setSurvey] = useState<any>(null);
  const [time, setTime] = useState<any>(null);
  const userId = localStorage.getItem("userId");

  const getStorageKey = (key: string) => `quiz_${quizId}_${key}`;

  const loadFromStorage = <T,>(key: string, defaultValue: T): T => {
    try {
      const stored = localStorage.getItem(getStorageKey(key));
      return stored ? JSON.parse(stored) : defaultValue;
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
      return defaultValue;
    }
  };

  const [selectedAnswers, setSelectedAnswers] = useState<SingleAnswers>(() =>
    loadFromStorage("selectedAnswers", {}),
  );

  const [selectedCheckboxes, setSelectedCheckboxes] = useState<MultiAnswers>(
    () => loadFromStorage("selectedCheckboxes", {}),
  );

  const [currentStep, setCurrentStep] = useState<number>(() =>
    loadFromStorage("currentStep", 0),
  );

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(() =>
    loadFromStorage("currentQuestionIndex", 0),
  );

  // Prevent back button
  useEffect(() => {
    window.history.pushState(null, "", window.location.href);
    const handlePopState = () => {
      window.history.pushState(null, "", window.location.href);
    };
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    if (!userId) {
      return;
    }

    fetch(`/api/get-users/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setUserResponse(data);
      })
      .catch((error) => console.error(`Error fetching users: ${error}`));
  }, [userId]);

  const timeToFinish = useRef(loadFromStorage("timeToFinish", 0));

  // Load time when quiz or step changes
  useEffect(() => {
    if (!quiz) {
      return;
    }
    setTime(engine.loadTime(currentStep));
  }, [currentStep]);

  const engine = useQuizEngine(quizId! ?? "0", quiz);

  // Save selectedAnswers to localStorage
  useEffect(() => {
    if (quizId) {
      localStorage.setItem(
        getStorageKey("selectedAnswers"),
        JSON.stringify(selectedAnswers),
      );
    }
  }, [selectedAnswers, quizId]);

  // Save selectedCheckboxes to localStorage
  useEffect(() => {
    if (quizId) {
      localStorage.setItem(
        getStorageKey("selectedCheckboxes"),
        JSON.stringify(selectedCheckboxes),
      );
    }
  }, [selectedCheckboxes, quizId]);

  // Save currentStep to localStorage
  useEffect(() => {
    if (quizId) {
      localStorage.setItem(
        getStorageKey("currentStep"),
        JSON.stringify(currentStep),
      );
    }
  }, [currentStep, quizId]);

  // Save currentQuestionIndex to localStorage
  useEffect(() => {
    if (quizId) {
      localStorage.setItem(
        getStorageKey("currentQuestionIndex"),
        JSON.stringify(currentQuestionIndex),
      );
    }
  }, [currentQuestionIndex, quizId]);

  // Save timeToFinish to localStorage
  useEffect(() => {
    if (quizId) {
      localStorage.setItem(
        getStorageKey("timeToFinish"),
        JSON.stringify(timeToFinish.current),
      );
    }
  }, [timeToFinish.current, quizId]);

  const totalSections = quiz ? quiz.sections.length : 0;
  const progressValue =
    totalSections > 0 ? (currentStep / totalSections) * 100 : 0;

  const currentSection = quiz?.sections[currentStep];

  const questionsInSection = currentSection?.questions.length ?? 0;

  const isInstructionStep = currentSection?.stage == "instruction";

  const currentView: QuizView = isInstructionStep ? "instruction" : "quiz";

  // PRETTY SURE THIS USEEFFECT IS WHY TIMER STILL RUNS AFTER SUBMITTING THE QUIZ
  useEffect(() => {
    if (currentView === "instruction") {
      pauseTimer();
    } else {
      startTimer();
    }

    return pauseTimer;
  }, [currentStep, currentView]);

  const handleTimeWarning = async () => {
    const ok = await confirm({
      title: "Waktu segera berakhir",
      message: "Waktu anda tersisa 100 detik",
      intent: "danger",
      confirmText: "Ok",
      cancelText: null,
    });

    if (ok) {
      startTimer();
      return;
    }
  };

  const timeWarning = (time: any) => {
    if (time === 100) {
      // console.log("--------------------------");
      // console.log("Time has reached 100 seconds");
      // console.log("--------------------------");
      pauseTimer();
      handleTimeWarning();
    }
  };

  const startTimer = () => {
    if (timerRef.current != null) {
      return;
    }

    timerRef.current = window.setInterval(() => {
      timeToFinish.current = timeToFinish.current + 1;

      // Save timeToFinish every second
      if (quizId) {
        localStorage.setItem(
          getStorageKey("timeToFinish"),
          JSON.stringify(timeToFinish.current),
        );
      }

      // console.log("time to finish ", timeToFinish.current);
      setTime((prev: any) => {
        // console.log("prev time thing: ", prev);
        const newTime = prev - 1;
        engine.saveTime(currentStep, newTime);

        timeWarning(newTime);

        if (newTime <= 0) {
          const isLastSection = quiz && currentStep >= quiz.sections.length - 1;

          if (isLastSection) {
            if (timerRef.current != null) {
              clearInterval(timerRef.current);
              timerRef.current = null;
            }

            void submitQuiz();
          } else {
            setCurrentStep((prev) => prev + 1);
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

  const handleChoiceChange = (q: number, choice: number, status: number) => {
    setSelectedAnswers((prev) => engine.handleChoice(prev, q, choice, status));
  };

  const handleCheckboxChange = (
    q: number,
    choice: number,
    checked: boolean,
  ) => {
    setSelectedCheckboxes((prev) => engine.handleCheckbox(prev, q, choice, 2));
  };

  const handleNext = () => {
    if (!quiz) return;

    // Check if we're at the last question of the current section
    // const isLastQuestionInSection =
    //   currentQuestionIndex === questionsInSection - 1;

    // ONLY for quizId === 1: Check for unanswered questions when trying to move to next section
    // if (isLastQuestionInSection) {
    //   // Check if there are unanswered questions in current section
    //   if (hasUnansweredQuestionsInCurrentSection()) {
    //     // console.log(
    //     //   "Found unanswered questions in section. Navigating to first unanswered...",
    //     // );

    //     // Navigate to first unanswered question instead of going to next section
    //     const navigated = navigateToFirstUnanswered();

    //     if (navigated) {
    //       // Successfully navigated to unanswered question
    //       return;
    //     }
    //   }
    // }

    if (currentQuestionIndex < questionsInSection - 1) {
      // Move to next question in current section
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Move to next section
      setCurrentStep((prev) => engine.nextStep(prev));
      setCurrentQuestionIndex(0);
    }
  };

  const handlePrevious = () => {
    if (!quiz) return;

    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    } else if (currentStep > 0) {
      const prevStep = engine.prevStep(currentStep);
      setCurrentStep(prevStep);
      const prevSection = quiz.sections[prevStep];
      setCurrentQuestionIndex(prevSection.questions.length - 1);
    }
  };

  const handleQuestionChange = (questionIndex: number) => {
    setCurrentQuestionIndex(questionIndex - 1);
  };

  const handleSectionChange = (section: number) => {
    setCurrentStep(engine.jumpToSection(section));
    // console.log("section timer mmmmm: ");
    setCurrentQuestionIndex(0);
  };

  const getUnansweredQuestionsInSection = (sectionIndex: number): number[] => {
    console.warn("Getting unanswered questions");
    if (!quiz) return [];

    const section = quiz.sections[sectionIndex];
    if (!section) return [];

    const unansweredQuestions: number[] = [];

    section.questions.forEach((question: any, index: number) => {
      const questionId = question.id;

      if (question.type === "single" || question.type === "choice") {
        if (!selectedAnswers[questionId]) {
          unansweredQuestions.push(index);
        }
      }

      if (question.type === "multiple" || question.type === "multi-choice") {
        if (
          !selectedCheckboxes[questionId] ||
          selectedCheckboxes[questionId].length === 0
        ) {
          unansweredQuestions.push(index);
        }
      }
    });

    return unansweredQuestions;
  };

  const hasUnansweredQuestionsInCurrentSection = (): boolean => {
    return getUnansweredQuestionsInSection(currentStep).length > 0;
  };

  const getUnansweredCount = (sectionIndex: number): number => {
    return getUnansweredQuestionsInSection(sectionIndex).length;
  };

  const navigateToFirstUnanswered = () => {
    // console.log(
    //   "Navigating to first unanswered question in current section...",
    // );
    if (!quiz) return false;

    const section = quiz.sections[currentStep];
    if (!section) return false;

    // Find first unanswered question
    for (let i = 0; i < section.questions.length; i++) {
      const question = section.questions[i];
      const questionId = question.id;

      // Periksa kalo pilihan ganda biasa
      if (question.type === "single" || question.type === "choice") {
        if (!selectedAnswers[questionId]) {
          // console.log(`Found unanswered single-choice question at index ${i}`);
          setCurrentQuestionIndex(i);
          return true;
        }
      }

      // Periksa kalo pilihan ganda kompleks
      if (question.type === "multiple" || question.type === "multi-choice") {
        if (
          !selectedCheckboxes[questionId] ||
          selectedCheckboxes[questionId].length === 0
        ) {
          // console.log(`Found unanswered multi-choice question at index ${i}`);
          setCurrentQuestionIndex(i);
          return true;
        }
      }
    }

    // console.log("No unanswered questions found in current section");
    return false;
  };

  const clearSavedProgress = () => {
    if (!quizId) return;

    const keys = [
      "selectedAnswers",
      "selectedCheckboxes",
      "currentStep",
      "currentQuestionIndex",
      "timeToFinish",
    ];

    keys.forEach((key) => {
      localStorage.removeItem(getStorageKey(key));
    });

    // console.log(`Cleared saved progress for quiz ${quizId}`);
  };

  const submitQuiz = async () => {
    console.log("SUBMITTING QUIZZZZZ");

    pauseTimer();
    // console.log("BEAS - TIEE - BOYS");
    const token = localStorage.getItem("token");
    const moduleId: any = localStorage.getItem("moduleId");

    await wrap(async () => {
      if (hasSubmitted.current) return;
      hasSubmitted.current = true;

      console.log("selected answers thing omg: ", selectedAnswers);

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

      try {
        // console.log("Submitting quiz data:", {
        //   quizId,
        //   time: timeToFinish.current,
        //   answerData: { answers: combinedAnswers },
        //   token: localStorage.getItem("token"),
        // });

        const data = JSON.stringify({
          time: timeToFinish.current,
          token: token,
          moduleId: moduleId,
          answerData: {
            answers: combinedAnswers,
          },
        });

        let url: string;
        if (quizId == "1" || quizId == "2") {
          url = `/api/send-quiz/${quizId}`;
        } else {
          url = `/api/alt-send-quiz/${quizId}`;
        }

        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: data,
        });

        console.log("responseeee thing: ", response);
        console.log("pokémon: ", data);

        if (response.ok) {
          const data = await response.json();

          if (data.token) {
            // console.log("Setting new token");
            localStorage.setItem("token", data.token);
            localStorage.setItem("moduleId", data.moduleId);
          }

          clearSavedProgress();
          localStorage.setItem(`modul${quizId}Done`, "true");

          await new Promise((resolve) => setTimeout(resolve, 100));

          navigate("/user/modul");
        } else {
          // console.log("Failed to send survey");

          Object.keys(localStorage)
            .filter((x) => x.includes(`quiz_${quizId}`))
            .forEach((x) => localStorage.removeItem(x));

          Object.keys(localStorage)
            .filter((x) => x.includes(`timer_modul_${quizId}`))
            .forEach((x) => localStorage.removeItem(x));

          navigate("/user/modul");
        }
      } catch (error) {
        console.error("Survey sending error:", error);
      }
    });
  };

  // const referenceImage = userResponse?.data?.verificationImage;

  // useIdentityVerification(
  //   webcamRef,
  //   referenceImage,
  //   currentView == "quiz",
  //   // userId,
  // );

  if (!userResponse) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    );
  }

  if (!userId) {
    return <div className="">User Id not available</div>;
  }

  if (quizLoading) return <h1>Loading...</h1>;

  // console.log("quizId", quizId);
  // console.log("quizData: ", quiz);

  // const currentSection = quiz.sections[currentStep];

  // const questionsInSection = currentSection.questions.length;

  // console.log("current section data", currentSection);

  // const isInstructionStep = currentSection.stage == "instruction";

  // const currentView: QuizView = isInstructionStep ? "instruction" : "quiz";

  // const pauseOnInstruction = (currentView: any) => {
  //   if (currentView === "instruction") {
  // console.log("timer is paused rigt now");
  //     return pauseTimer();
  //   } else {
  // console.log("timer is runnig lol");
  //     return startTimer();
  //   }
  // };

  // pauseOnInstruction(currentView);

  // pauseTimer();

  return (
    <>
      <div className="hidden">
        <Webcam
          ref={webcamRef}
          audio={false}
          screenshotFormat="image/jpeg"
          videoConstraints={{
            width: 1280,
            height: 720,
            facingMode: "user",
          }}
        />
      </div>

      <QuizContext.Provider
        value={{
          quiz,
          quizId: quizId,
          selectedAnswers,
          selectedCheckboxes,
          currentStep,
          currentQuestionIndex,
          time,
          progressValue: progressValue,
          progressLabel: `Section ${currentStep + 1} of ${totalSections}`,
          currentView,
          // isInstructionStep,
          handleChoiceChange,
          handleCheckboxChange,
          handleNext,
          handlePrevious,
          handleSectionChange,
          handleQuestionChange,
          submitQuiz,
          clearSavedProgress,
          hasUnansweredQuestionsInCurrentSection,
          getUnansweredQuestionsInSection,
          getUnansweredCount,
          navigateToFirstUnanswered,
        }}
      >
        {children}
      </QuizContext.Provider>
    </>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) throw new Error("useQuiz must be used inside QuizProvider");
  return context;
}
