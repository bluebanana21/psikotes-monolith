export type SingleAnswers = Record<number, number>;
export type MultiAnswers = Record<number, number[]>;

export function useQuizEngine(quizId: string) {
  const storageKey = `timer_modul_${quizId}`;

  return {
    initState(): {
      selectedAnswers: SingleAnswers;
      selectedCheckboxes: MultiAnswers;
      currentStep: number;
      time: number;
    } {
      return {
        selectedAnswers: {},
        selectedCheckboxes: {},
        currentStep: 0,
        time: Number(quizId) === 1 ? 12 * 60 : 30 * 60,
      };
    },

    initTime(): number {
      return Number(quizId) === 1 ? 12 * 60 : 30 * 60;
    },

    loadTime() {
      const t = localStorage.getItem(storageKey);
      return t ? Number(t) : this.initTime();
    },

    saveTime(t: number) {
      localStorage.setItem(storageKey, String(t));
    },

    clearTime() {
      localStorage.removeItem(storageKey);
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
      answerId: number,
    ): MultiAnswers {
      const current = prev[questionId] ?? [];
      const exists = current.includes(answerId);

      return {
        ...prev,
        [questionId]: exists
          ? current.filter((id) => id !== answerId)
          : [...current, answerId],
      };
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

    formatAnswers(
      selectedAnswers: SingleAnswers,
      selectedCheckboxes: MultiAnswers,
    ) {
      const formatted: Array<{ questionId: number; answerId: number }> = [];

      Object.entries(selectedAnswers).forEach(([q, a]) =>
        formatted.push({ questionId: Number(q), answerId: a }),
      );

      Object.entries(selectedAnswers).forEach((q, a) => {
        formatted.push({ questionId: Number(q), answerId: a });
      });

      return formatted;
    },
  };
}
