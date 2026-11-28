import Row from "./Row";

function GameBoard({ guesses, currentGuess, solution }) {
  return (
    <section className="game-board" aria-label="Word guessing board">
      {Array.from({ length: 6 }, (_, index) => {
        const isSubmitted = index < guesses.length;
        const guess = isSubmitted
          ? guesses[index]
          : index === guesses.length
            ? currentGuess
            : "";

        return (
          <Row
            key={index}
            guess={guess}
            solution={solution}
            submitted={isSubmitted}
          />
        );
      })}
    </section>
  );
}

export default GameBoard;