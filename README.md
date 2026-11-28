# React Wordle Clone

A Wordle-inspired five-letter guessing game built with React and Vite.

## Features

- Six attempts and five letters per guess
- Physical keyboard and on-screen keyboard
- Backspace and Enter support
- Green, yellow, and gray letter feedback
- Correct handling of repeated letters
- Keyboard color synchronization
- Win and loss messages with the solution word
- New Game / Play Again functionality

## Requirements

Install Node.js (LTS version recommended).

## Run the project

1. Extract the ZIP file.
2. Open the extracted `react-wordle-project` folder in Visual Studio Code.
3. Open the terminal in that folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local address shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

The production-ready files will be created in the `dist` folder.

## Project structure

```text
react-wordle-project/
├── src/
│   ├── components/
│   │   ├── GameBoard.jsx
│   │   ├── Keyboard.jsx
│   │   ├── Row.jsx
│   │   └── Tile.jsx
│   ├── App.jsx
│   ├── gameLogic.js
│   ├── main.jsx
│   ├── styles.css
│   └── words.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

The solution word is selected randomly from the list in `src/words.js`. This is a learning project and does not use an external dictionary or word-validation service.
