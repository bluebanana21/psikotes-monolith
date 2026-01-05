import { pre } from "framer-motion/client";
import { ScatterChart } from "recharts";

export type SingleAnswers = Record<number, number>;
export type MultiAnswers = Record<number, number[]>;

export function useQuizEngine(quizId: string, quiz: any | null) {
  const baseKey = `timer_modul_${quizId}_section_`;

  const getSectionTime = (sectionIndex: number): number => {
    if (!quiz) return 0;
    return quiz.sections[sectionIndex]?.time ?? 0;
  };

  return {
    initState() {
      const initialSection = 0;
      const initialTime = getSectionTime(initialSection);

      return {
        selectedAnswers: {},
        selectedCheckboxes: {},
        currentStep: 0,
        currentSection: initialSection,
        time: initialTime,
      };
    },

    loadTime(section: number): number {
      const key = baseKey + section;
      const saved = localStorage.getItem(key);
      return saved ? Number(saved) : getSectionTime(section);
    },

    saveTime(section: number, t: number) {
      localStorage.setItem(baseKey + section, String(t));
    },

    clearTime() {
      if (!quiz) return;
      quiz.sections.forEach((_: any, index: number) => {
        localStorage.removeItem(baseKey + index);
      });
    },

    handleChoice(
      prev: SingleAnswers,
      questionId: number,
      choice: number,
    ): SingleAnswers {
      return { ...prev, [questionId]: choice };
    },

    handleCheckbox(
      prev: MultiAnswers,
      questionId: number,
      questionChoiceId: number,
      max: number = 2,
    ): MultiAnswers {
      const current = prev[questionId] ?? [];
      const exists = current.includes(questionChoiceId);

      console.log("Before:", current);
      console.log("Exists:", exists);
      console.log("Current length:", current.length);
      console.log("Max:", max);

      const newState = {
        ...prev,
        [questionId]: exists
          ? current.filter((id) => id !== questionChoiceId)
          : current.length < max
            ? [...current, questionChoiceId]
            : current,
      };

      console.log("After:", newState[questionId]);
      console.log("---");

      return newState;
    },

    nextStep(currentStep: number): number {
      return currentStep + 1;
    },

    prevStep(currentStep: number): number {
      return Math.max(0, currentStep - 1);
    },

    jumpToSection(section: number): number {
      return Math.max(0, section - 1);
    },

    jumpToQuestion(question: number): number {
      return Math.max(0, question - 1);
    },

    changeSection(prevState: any, nextSection: number) {
      this.saveTime(prevState.currentSection, prevState.time);

      const Newtime = this.loadTime(nextSection);

      return {
        ...prevState,
        currentSection: nextSection,
        currentStep: 0,
        time: Newtime,
      };
    },

    tick(prevState: any, quiz: any) {
      if (!quiz) return prevState;

      const section = prevState.currentSection;
      const duration = getSectionTime(section);

      if (duration <= 0) {
        return prevState;
      }

      if (prevState.time <= 0) {
        return prevState;
      }

      const updateTime = prevState.time - 1;
      this.saveTime(section, updateTime);

      return {
        ...prevState,
        time: updateTime,
      };
    },

    autoAdvance(prevState: any, quiz: any) {
      if (!quiz) return prevState;

      const section = prevState.currentSection;
      const duration = getSectionTime(section);

      if (duration <= 0) return prevState;
      if (prevState.time > 0) return prevState;

      const next = section + 1;

      if (!quiz || next >= quiz.section.length) {
        return prevState;
      }

      return {
        ...prevState,
        currentSection: next,
        currentStep: 0,
        time: this.loadTime(next),
      };
    },

    formatAnswers(
      selectedAnswers: SingleAnswers,
      selectedCheckboxes: MultiAnswers,
    ) {
      const formatted: Array<{ questionChoiceId: number }> = [];

      Object.values(selectedAnswers).forEach((choiceId) =>
        formatted.push({ questionChoiceId: choiceId }),
      );

      Object.entries(selectedCheckboxes).forEach((q, a) => {
        formatted.push({ questionChoiceId: a });
      });

      return formatted;
    },
  };
}
