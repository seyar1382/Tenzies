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
    // const randomNumsArr = [];
    // for (let i = 0; i < 10; i++) {
    //   const randomNums = Math.ceil(Math.random() * 6);
    //   randomNumsArr.push(randomNums);
    // }
    // return randomNumsArr;
  }
  const diceElements = dice.map((n) => <Die key={n.id} value={n.value} />);

  function rollDice() {
    setDice(generateAllNewDice());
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
