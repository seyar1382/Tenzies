// import { useState } from "react";
import Die from "./component/Die";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <main className="bg-cyan-100 rounded-lg w-6/7 h-100 flex justify-center items-center">
      <div className="grid grid-cols-5 grid-rows-2 gap-5">
        <Die value={1} />
        <Die value={2} />
        <Die value={3} />
        <Die value={4} />
        <Die value={5} />
        <Die value={6} />
        <Die value={5} />
        <Die value={4} />
        <Die value={3} />
        <Die value={2} />
      </div>
    </main>
  );
}

export default App;
