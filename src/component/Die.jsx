function Die({ value, isHeld, holdNumber }) {
  return (
    <button
      onClick={holdNumber}
      className={`px-7 py-5 text-2xl font-bold rounded-md shadow-lg/20 ${isHeld ? "bg-emerald-400" : "bg-cyan-300"}`}
    >
      {value}
    </button>
  );
}
export default Die;
