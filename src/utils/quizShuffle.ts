import { QuizQuestion } from '../types/dsa';

function getRandomInt(maxExclusive: number): number {
  if (maxExclusive <= 1) return 0;
  if (
    typeof globalThis !== 'undefined' &&
    globalThis.crypto &&
    typeof globalThis.crypto.getRandomValues === 'function'
  ) {
    const array = new Uint32Array(1);
    const limit = Math.floor(0xffffffff / maxExclusive) * maxExclusive;
    let value = 0;
    do {
      globalThis.crypto.getRandomValues(array);
      value = array[0];
    } while (value >= limit);
    return value % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

function fisherYates<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = getRandomInt(i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function isCyclicPattern(indices: number[]): boolean {
  if (indices.length < 4) return false;
  const forwardDiffs = indices.every(
    (val, idx) => idx === 0 || (indices[idx - 1] + 1) % 4 === val,
  );
  const backwardDiffs = indices.every(
    (val, idx) => idx === 0 || (indices[idx - 1] + 3) % 4 === val,
  );
  return forwardDiffs || backwardDiffs;
}

/**
 * Independently shuffles the 4 answer options of every question for a quiz attempt,
 * updating `correctOptionIndex` so answer validation and review stay exact.
 * Prevents consecutive identical correct positions and avoids fixed/cyclic patterns.
 */
export function shuffleQuizQuestions(questions: QuizQuestion[]): QuizQuestion[] {
  if (questions.length === 0) return [];

  for (let attempt = 0; attempt < 25; attempt++) {
    let prevCorrectIdx: number | null = null;
    const chosenCorrectIndices: number[] = [];

    const shuffled = questions.map((question) => {
      if (!Array.isArray(question.options) || question.options.length < 2) {
        chosenCorrectIndices.push(question.correctOptionIndex);
        prevCorrectIdx = question.correctOptionIndex;
        return question;
      }

      const tagged = question.options.map((option, idx) => ({
        option: { ...option },
        isCorrect: idx === question.correctOptionIndex,
      }));

      let permuted = fisherYates(tagged);
      let newCorrectIdx = permuted.findIndex((item) => item.isCorrect);

      // Avoid repeating the same correct letter consecutively
      if (prevCorrectIdx !== null && question.options.length > 1) {
        let guard = 0;
        while (newCorrectIdx === prevCorrectIdx && guard < 12) {
          permuted = fisherYates(tagged);
          newCorrectIdx = permuted.findIndex((item) => item.isCorrect);
          guard++;
        }
      }

      prevCorrectIdx = newCorrectIdx;
      chosenCorrectIndices.push(newCorrectIdx);

      return {
        ...question,
        options: permuted.map((item) => item.option),
        correctOptionIndex: newCorrectIdx,
      };
    });

    const distinctCount = new Set(chosenCorrectIndices).size;
    const targetDistinct = questions.length >= 6 ? 4 : Math.min(questions.length, 4);

    if (
      distinctCount >= targetDistinct &&
      !isCyclicPattern(chosenCorrectIndices)
    ) {
      return shuffled;
    }
  }

  // Fallback guaranteed safe return if random draws didn't hit all constraints
  let prevIdx: number | null = null;
  return questions.map((question) => {
    if (!Array.isArray(question.options) || question.options.length < 2) {
      return question;
    }
    const tagged = question.options.map((option, idx) => ({
      option: { ...option },
      isCorrect: idx === question.correctOptionIndex,
    }));
    let permuted = fisherYates(tagged);
    let newCorrectIdx = permuted.findIndex((item) => item.isCorrect);
    let guard = 0;
    while (prevIdx !== null && newCorrectIdx === prevIdx && guard < 12) {
      permuted = fisherYates(tagged);
      newCorrectIdx = permuted.findIndex((item) => item.isCorrect);
      guard++;
    }
    prevIdx = newCorrectIdx;
    return {
      ...question,
      options: permuted.map((item) => item.option),
      correctOptionIndex: newCorrectIdx,
    };
  });
}
