import { useState } from "react";
import Die from "./component/Die";

function App() {
  const [dice, setDice] = useState(generateAllNewDice());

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
    setDice(generateAllNewDice());
  }

  function holdNumber(id) {
    setDice((prev) =>
      prev.map((obj) => {
        return obj.id === id ? { ...obj, isHeld: !obj.isHeld } : obj;
      }),
    );
  }

  return (
    <main className="bg-cyan-100 rounded-lg w-6/7 h-100 flex flex-col justify-evenly items-center">
      <div className="grid grid-cols-5 grid-rows-2 gap-5">{diceElements}</div>
      <button
        onClick={rollDice}
        className="px-5 py-2.5 bg-emerald-700 rounded-md text-white"
      >
        Roll Dice
      </button>
    </main>
  );
}

export default App;
