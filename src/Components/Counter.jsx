
import useCounter from "../Hooks/useCounter";

function Counter() {
  const { count, increment, decrement, reset } = useCounter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">

      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg border border-slate-200 p-8 text-center">

        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Counter App
        </h2>

        {/* COUNTER DISPLAY */}
        <div className="bg-slate-50 rounded-xl py-8 mb-6">
          <p className="text-sm text-slate-500 mb-2">
            Current Count
          </p>

          <h1 className="text-5xl font-bold text-blue-600 tabular-nums">
            {count}
          </h1>
        </div>

        {/* BUTTONS */}
        <div className="flex gap-3 mb-4">

          <button
            onClick={decrement}
            className="flex-1 bg-red-500 hover:bg-red-600 active:scale-95 text-white text-xl font-bold py-3 rounded-xl transition"
          >
            −
          </button>

          <button
            onClick={increment}
            className="flex-1 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xl font-bold py-3 rounded-xl transition"
          >
            +
          </button>

        </div>

        {/* RESET */}
        <button
          onClick={reset}
          className="w-full bg-slate-800 hover:bg-slate-900 text-white font-medium py-3 rounded-xl transition"
        >
          Reset Counter
        </button>

      </div>
    </div>
  );
}

export default Counter;
