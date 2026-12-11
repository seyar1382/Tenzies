import { useEffect, useRef, useState } from "react";
import Die from "./component/Die";
import Confetti from "react-confetti";

function App() {
  const [dice, setDice] = useState(() => generateAllNewDice());

  const gameWon =
    dice.every((obj) => obj.isHeld) &&
    dice.every((obj) => obj.value === dice[0].value);

  const newGameButton = useRef(null);

  useEffect(() => {
    gameWon && newGameButton.current.focus();
  }, [gameWon]);

  function generateAllNewDice() {
    return new Array(10).fill(0).map(() => ({
      value: Math.ceil(Math.random() * 6),
      isHeld: false,
      id: crypto.randomUUID(),
    }));
  }

  const diceElements = dice.map((obj) => (
    <Die
      key={obj.id}
      holdNumber={() => holdNumber(obj.id)}
      value={obj.value}
      isHeld={obj.isHeld}
    />
  ));

  function rollDice() {
    gameWon
      ? setDice(generateAllNewDice())
      : setDice((oldDice) => {
          return oldDice.map((obj) =>
            obj.isHeld ? obj : { ...obj, value: Math.ceil(Math.random() * 6) },
          );
        });
  }

  function holdNumber(id) {
    setDice((prev) =>
      prev.map((obj) => {
        return obj.id === id ? { ...obj, isHeld: !obj.isHeld } : obj;
      }),
    );
  }

  return (
    <main className="bg-cyan-100 rounded-lg w-6/7 h-100 flex flex-col justify-evenly items-center min-w-130">
      {gameWon && <Confetti />}
      <div aria-live="polite" className="sr-only">
        {gameWon && (
          <p>Congratulations! You won! press "New Game" to start again.</p>
        )}
      </div>
      <h1 className="text-4xl">Tenzies</h1>
      <p className="w-120">
        Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.
      </p>
      <div className="grid grid-cols-5 grid-rows-2 gap-5">{diceElements}</div>
      <button
        onClick={rollDice}
        ref={newGameButton}
        className="px-5 py-2.5 bg-emerald-700 rounded-md text-white"
      >
        {gameWon ? "New Game" : "Roll Dice"}
      </button>
    </main>
  );
}

export default App;
