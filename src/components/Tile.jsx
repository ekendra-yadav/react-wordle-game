function Tile({ letter = "", status = "" }) {
  return (
    <div className={`tile ${status}`} aria-label={`${letter || "empty"} ${status}`}>
      {letter}
    </div>
  );
}

export default Tile;