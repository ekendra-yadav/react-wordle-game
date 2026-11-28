import Tile from "./Tile";
import { evaluateGuess } from "../gameLogic";

function Row({ guess = "", solution, submitted = false }) {
  const letters = Array.from({ length: 5 }, (_, index) => guess[index] || "");
  const statuses = submitted ? evaluateGuess(guess, solution) : [];

  return (
    <div className="row">
      {letters.map((letter, index) => (
        <Tile
          key={index}
          letter={letter}
          status={submitted ? statuses[index] : ""}
        />
      ))}
    </div>
  );
}

export default Row;
