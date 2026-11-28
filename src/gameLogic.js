// Evaluates a guess while correctly handling repeated letters.
export function evaluateGuess(guess, solution) {
  const result = Array(5).fill("absent");
  const remaining = solution.split("");

  // First pass: identify letters in their exact positions.
  for (let i = 0; i < 5; i += 1) {
    if (guess[i] === solution[i]) {
      result[i] = "correct";
      remaining[i] = null;
    }
  }

  // Second pass: identify letters that exist in another position.
  for (let i = 0; i < 5; i += 1) {
    if (result[i] === "correct") continue;

    const matchingIndex = remaining.indexOf(guess[i]);
    if (matchingIndex !== -1) {
      result[i] = "present";
      remaining[matchingIndex] = null;
    }
  }

  return result;
}

// Keyboard colors retain the strongest result for each letter.
export function getKeyboardStatuses(guesses, solution) {
  const priority = { absent: 1, present: 2, correct: 3 };
  const statuses = {};

  guesses.forEach((guess) => {
    const results = evaluateGuess(guess, solution);

    guess.split("").forEach((letter, index) => {
      const nextStatus = results[index];
      const currentStatus = statuses[letter];

      if (!currentStatus || priority[nextStatus] > priority[currentStatus]) {
        statuses[letter] = nextStatus;
      }
    });
  });

  return statuses;
}