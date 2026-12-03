import { useEffect, useState } from "react";

export default function Timer() {
  const [start, setStart] = useState(false);
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (start) {
      const id = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);

      return () => clearInterval(id);
    }
  }, [start]);

  function startStop() {
    setStart((prev) => !prev);
  }

  function reset() {
    setStart(false);
    setTime(0);
  }

  return (
    <main>
      <h1>Timer</h1>
      <p>{time}</p>
      <div>
        <button className="btn" onClick={startStop} type="button">
          {!start ? "Start" : "Stop"}
        </button>
        <button className="btn" onClick={reset}>
          Reset
        </button>
      </div>
    </main>
  );
}
