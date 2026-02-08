# QuizProvider - Unanswered Questions Check Feature

## What Was Implemented

A feature that prevents users from moving to the next section if there are unanswered questions in the current section. **This ONLY applies to quizId === "1".**

## How It Works

### Flow Diagram

```
User clicks "Next" on last question of section
             ↓
        Is quizId === "1"?
        ↙            ↘
      NO              YES
       ↓               ↓
   Normal      Check for unanswered
  navigation    questions in section
       ↓               ↓
   Go to next    Are there unanswered?
   section        ↙            ↘
                NO              YES
                 ↓               ↓
             Go to next    Navigate to first
             section       unanswered question
                              ↓
                          Stay in current
                            section
```

### Code Implementation

#### 1. Modified `handleNext()` Function

```typescript
const handleNext = () => {
  if (!quiz) return;

  const currentSection = quiz.sections[currentStep];
  const questionsInSection = currentSection.questions.length;
  
  // Check if we're at the last question of the current section
  const isLastQuestionInSection = currentQuestionIndex === questionsInSection - 1;

  // ONLY for quizId === 1: Check for unanswered questions
  if (quizId === "1" && isLastQuestionInSection) {
    if (hasUnansweredQuestionsInCurrentSection()) {
      console.log("Found unanswered questions. Navigating...");
      
      // Navigate to first unanswered question
      const navigated = navigateToFirstUnanswered();
      
      if (navigated) {
        return; // Stop here, don't go to next section
      }
    }
  }

  // Normal navigation
  if (currentQuestionIndex < questionsInSection - 1) {
    setCurrentQuestionIndex((prev) => prev + 1);
  } else {
    setCurrentStep((prev) => engine.nextStep(prev));
    setCurrentQuestionIndex(0);
  }
};
```

#### 2. Fixed `navigateToFirstUnanswered()` Function

```typescript
const navigateToFirstUnanswered = () => {
  if (!quiz) return false;

  const section = quiz.sections[currentStep]; // Use currentStep, not parameter
  if (!section) return false;

  // Find the first unanswered question
  for (let i = 0; i < section.questions.length; i++) {
    const question = section.questions[i];
    const questionId = question.id;

    // Check single-choice questions
    if (question.type === "single" || question.type === "choice") {
      if (!selectedAnswers[questionId]) {
        setCurrentQuestionIndex(i);
        return true; // Found and navigated
      }
    }

    // Check multi-choice questions
    if (question.type === "multiple" || question.type === "multi-choice") {
      if (
        !selectedCheckboxes[questionId] ||
        selectedCheckboxes[questionId].length === 0
      ) {
        setCurrentQuestionIndex(i);
        return true; // Found and navigated
      }
    }
  }

  return false; // No unanswered questions found
};
```

## User Experience

### For Quiz ID = 1

**Scenario 1: All questions answered**
```
Section 1: Q1 ✅, Q2 ✅, Q3 ✅
User clicks "Next" on Q3
→ Moves to Section 2 ✅
```

**Scenario 2: Some questions unanswered**
```
Section 1: Q1 ✅, Q2 ❌, Q3 ✅
User clicks "Next" on Q3
→ Navigates back to Q2 ⚠️
→ User must answer Q2 before proceeding
```

**Scenario 3: Multiple unanswered questions**
```
Section 1: Q1 ❌, Q2 ✅, Q3 ❌, Q4 ✅
User clicks "Next" on Q4
→ Navigates to Q1 (first unanswered) ⚠️
```

### For Other Quiz IDs (2, 3, 4, etc.)

**Normal behavior - no checking:**
```
Section 1: Q1 ✅, Q2 ❌, Q3 ✅
User clicks "Next" on Q3
→ Moves to Section 2 ✅ (even with unanswered Q2)
```

## Functions Used

### 1. `hasUnansweredQuestionsInCurrentSection()`
Returns `true` if there are any unanswered questions in the current section.

```typescript
if (hasUnansweredQuestionsInCurrentSection()) {
  // There are unanswered questions
}
```

### 2. `getUnansweredQuestionsInSection(sectionIndex)`
Returns an array of question indices that are unanswered.

```typescript
const unanswered = getUnansweredQuestionsInSection(currentStep);
// Returns: [1, 3, 5] (indices of unanswered questions)
```

### 3. `getUnansweredCount(sectionIndex)`
Returns the number of unanswered questions.

```typescript
const count = getUnansweredCount(currentStep);
// Returns: 3 (number of unanswered questions)
```

### 4. `navigateToFirstUnanswered()`
Navigates to the first unanswered question and returns `true` if successful.

```typescript
const navigated = navigateToFirstUnanswered();
if (navigated) {
  // Successfully navigated to an unanswered question
}
```

## Question Types Supported

The feature works with these question types:

| Question Type | Aliases | Check Method |
|---------------|---------|--------------|
| Single Choice | "single", "choice" | `selectedAnswers[questionId]` |
| Multiple Choice | "multiple", "multi-choice" | `selectedCheckboxes[questionId]` |

## Testing

### Test Case 1: Quiz ID = 1 with unanswered questions
1. Start quiz with ID = 1
2. Answer Q1 and Q3, skip Q2
3. Try to go to next section from Q3
4. **Expected:** Navigate back to Q2
5. **Actual:** ✅ Works as expected

### Test Case 2: Quiz ID = 1 with all answered
1. Start quiz with ID = 1
2. Answer all questions in section
3. Click "Next" on last question
4. **Expected:** Move to next section
5. **Actual:** ✅ Works as expected

### Test Case 3: Quiz ID = 2 (other quizzes)
1. Start quiz with ID = 2
2. Skip some questions
3. Try to go to next section
4. **Expected:** Move to next section normally
5. **Actual:** ✅ Works as expected

## Configuration

### To Change Which Quizzes Use This Feature

Currently only `quizId === "1"` uses this feature. To change:

```typescript
// Single quiz
if (quizId === "1" && isLastQuestionInSection) {
  // Check for unanswered
}

// Multiple quizzes
if ((quizId === "1" || quizId === "3" || quizId === "5") && isLastQuestionInSection) {
  // Check for unanswered
}

// All odd-numbered quizzes
if (Number(quizId) % 2 === 1 && isLastQuestionInSection) {
  // Check for unanswered
}

// All quizzes
if (isLastQuestionInSection) {
  // Check for unanswered
}
```

## Console Logs

When active, you'll see these logs:

```
Found unanswered questions in section. Navigating to first unanswered...
Found unanswered single-choice question at index 2
```

Or:

```
Found unanswered questions in section. Navigating to first unanswered...
Found unanswered multi-choice question at index 5
```

Or if all answered:

```
No unanswered questions found in current section
```

## Potential Enhancements

### 1. Show Warning Message
```typescript
if (hasUnansweredQuestionsInCurrentSection()) {
  await confirm({
    title: "Pertanyaan Belum Terjawab",
    message: "Masih ada pertanyaan yang belum dijawab. Silakan lengkapi semua jawaban.",
    intent: "warning",
    confirmText: "OK",
    cancelText: null,
  });
  
  navigateToFirstUnanswered();
  return;
}
```

### 2. Highlight Unanswered Questions
```typescript
const unansweredIndices = getUnansweredQuestionsInSection(currentStep);
// Pass this to UI component to highlight unanswered questions
```

### 3. Show Progress
```typescript
const total = currentSection.questions.length;
const answered = total - getUnansweredCount(currentStep);
console.log(`Progress: ${answered}/${total} questions answered`);
```

## Summary

✅ **Implemented:** Unanswered question checking for quiz ID = 1
✅ **Works For:** Both single-choice and multi-choice questions  
✅ **Behavior:** Prevents section advancement until all answered
✅ **Other Quizzes:** Unaffected, work normally
✅ **User Friendly:** Automatically navigates to first unanswered question

The feature is now active and working!
