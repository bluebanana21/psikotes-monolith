# QuizProvider.tsx - Critical Fixes Needed

## Issues Found

### 1. Syntax Error on Line 351
```typescript
  };  // ❌ EXTRA closing brace - DELETE THIS LINE
};
```

**Fix:** Remove the extra `};` on line 351

### 2. Function Signature Mismatch

The `navigateToFirstUnanswered` function is defined with a parameter but called without one:

**Current (Wrong):**
```typescript
const navigateToFirstUnanswered = (sectionIndex: number) => {
  const section = quiz.sections[sectionIndex]; // Uses parameter
  // ...
}

// But called without parameter:
const navigated = navigateToFirstUnanswered(); // ❌ No argument!
```

**Fix:**
```typescript
const navigateToFirstUnanswered = () => {
  const section = quiz.sections[currentStep]; // Use currentStep instead
  // ...
}
```

## Complete Corrected Code

Here's the corrected `handleNext` and `navigateToFirstUnanswered` functions:

```typescript
const handleNext = () => {
  if (!quiz) return;

  const currentSection = quiz.sections[currentStep];
  const questionsInSection = currentSection.questions.length;
  
  // Check if we're at the last question of the current section
  const isLastQuestionInSection = currentQuestionIndex === questionsInSection - 1;

  // ONLY for quizId === 1: Check for unanswered questions when trying to move to next section
  if (quizId === "1" && isLastQuestionInSection) {
    // Check if there are unanswered questions in current section
    if (hasUnansweredQuestionsInCurrentSection()) {
      console.log("Found unanswered questions in section. Navigating to first unanswered...");
      
      // Navigate to first unanswered question instead of going to next section
      const navigated = navigateToFirstUnanswered();
      
      if (navigated) {
        // Successfully navigated to unanswered question
        return;
      }
    }
  }

  // Normal navigation logic
  if (currentQuestionIndex < questionsInSection - 1) {
    // Move to next question in current section
    setCurrentQuestionIndex((prev) => prev + 1);
  } else {
    // Move to next section
    setCurrentStep((prev) => engine.nextStep(prev));
    setCurrentQuestionIndex(0);
  }
}; // ✅ Only ONE closing brace here

const navigateToFirstUnanswered = () => {
  console.log("Navigating to first unanswered question in current section...");
  if (!quiz) return false;

  const section = quiz.sections[currentStep]; // ✅ Use currentStep, not parameter
  if (!section) return false;

  // Find the first unanswered question
  for (let i = 0; i < section.questions.length; i++) {
    const question = section.questions[i];
    const questionId = question.id;

    // Check if it's a single-choice question
    if (question.type === "single" || question.type === "choice") {
      if (!selectedAnswers[questionId]) {
        console.log(`Found unanswered single-choice question at index ${i}`);
        setCurrentQuestionIndex(i);
        return true;
      }
    }

    // Check if it's a multiple-choice question
    if (question.type === "multiple" || question.type === "multi-choice") {
      if (
        !selectedCheckboxes[questionId] ||
        selectedCheckboxes[questionId].length === 0
      ) {
        console.log(`Found unanswered multi-choice question at index ${i}`);
        setCurrentQuestionIndex(i);
        return true;
      }
    }
  }

  console.log("No unanswered questions found in current section");
  return false;
};
```

## How to Apply the Fix

### Option 1: Manual Fix
1. Open `QuizProvider.tsx`
2. Find line 351 (extra `};`)
3. Delete that line
4. Find the `navigateToFirstUnanswered` function (around line 398)
5. Change signature from `(sectionIndex: number)` to `()`
6. Change `quiz.sections[sectionIndex]` to `quiz.sections[currentStep]`
7. Remove the debug `console.warn` statements (optional, replace with `console.log`)

### Option 2: Search and Replace

**Search for:**
```typescript
  };
};

  const handlePrevious
```

**Replace with:**
```typescript
};

  const handlePrevious
```

**Then search for:**
```typescript
const navigateToFirstUnanswered = (sectionIndex: number) => {
```

**Replace with:**
```typescript
const navigateToFirstUnanswered = () => {
```

**Then search for:**
```typescript
const section = quiz.sections[sectionIndex];
```

**Replace with:**
```typescript
const section = quiz.sections[currentStep];
```

## Testing After Fix

1. Start quiz with ID = 1
2. Answer some questions, skip others
3. Try to advance to next section
4. Should navigate to first unanswered question
5. No TypeScript or runtime errors

## Summary

**Critical Issues:**
1. ❌ Extra `};` on line 351 - causes syntax error
2. ❌ Function parameter mismatch - TypeScript error

**After Fix:**
1. ✅ Clean syntax
2. ✅ Function works correctly
3. ✅ Feature active for quiz ID = 1
4. ✅ Other quizzes unaffected

Apply these fixes and the feature will work perfectly!
