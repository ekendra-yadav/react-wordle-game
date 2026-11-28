import { useCallback, useEffect, useState } from "react";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import words from "./words";
import { getKeyboardStatuses } from "./gameLogic";

function chooseWord() {
  return words[Math.floor(Math.random() * words.length)];
}

function App() {
  const [solutionWord, setSolutionWord] = useState(chooseWord);
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [message, setMessage] = useState("");

  const keyStatuses = getKeyboardStatuses(pastGuesses, solutionWord);

  const handleKeyPress = useCallback((key) => {
    if (gameStatus !== "IN_PROGRESS") return;

    if (key === "ENTER") {
      if (currentGuess.length !== 5) {
        setMessage("Please enter a five-letter word.");
        return;
      }

      const updatedGuesses = [...pastGuesses, currentGuess];
      setPastGuesses(updatedGuesses);
      setCurrentGuess("");
      setMessage("");

      if (currentGuess === solutionWord) {
        setGameStatus("WON");
      } else if (updatedGuesses.length === 6) {
        setGameStatus("LOST");
      }
      return;
    }

    if (key === "BACKSPACE") {
      setCurrentGuess((previous) => previous.slice(0, -1));
      setMessage("");
      return;
    }

    if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((previous) => previous + key);
      setMessage("");
    }
  }, [currentGuess, gameStatus, pastGuesses, solutionWord]);

  useEffect(() => {
    function handleKeyDown(event) {
      const key = event.key.toUpperCase();

      if (key === "ENTER" || key === "BACKSPACE" || /^[A-Z]$/.test(key)) {
        event.preventDefault();
        handleKeyPress(key);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyPress]);

  function restartGame() {
    setSolutionWord(chooseWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
    setMessage("");
  }

  return (
    <main className="app">
      <header className="header">
        <div className="header-spacer" />
        <h1>WORDLE CLONE</h1>
        <button className="restart-button" onClick={restartGame}>
          New Game
        </button>
      </header>

      <div className="instructions">
        Guess the hidden five-letter word in six attempts.
      </div>

      <GameBoard
        guesses={pastGuesses}
        currentGuess={currentGuess}
        solution={solutionWord}
      />

      <div className="message" role="status">{message}</div>

      <Keyboard onKeyPress={handleKeyPress} keyStatuses={keyStatuses} />

      {gameStatus !== "IN_PROGRESS" && (
        <div className="modal-overlay">
          <div className="modal" role="dialog" aria-modal="true">
            <h2>{gameStatus === "WON" ? "You Won!" : "Game Over"}</h2>
            <p>
              {gameStatus === "WON"
                ? "Excellent work. You found the hidden word."
                : "You used all six attempts."}
            </p>
            <p className="solution">
              The word was <strong>{solutionWord}</strong>.
            </p>
            <button className="play-again" onClick={restartGame}>
              Play Again
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;