const keyboardRows = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"],
];

function Keyboard({ onKeyPress, keyStatuses }) {
  return (
    <section className="keyboard" aria-label="On-screen keyboard">
      {keyboardRows.map((row, rowIndex) => (
        <div className="keyboard-row" key={rowIndex}>
          {row.map((key) => (
            <button
              type="button"
              key={key}
              className={`key ${keyStatuses[key] || ""} ${
                key === "ENTER" || key === "BACKSPACE" ? "wide-key" : ""
              }`}
              onClick={() => onKeyPress(key)}
              aria-label={key === "BACKSPACE" ? "Backspace" : key}
            >
              {key === "BACKSPACE" ? "⌫" : key}
            </button>
          ))}
        </div>
      ))}
    </section>
  );
}

export default Keyboard;