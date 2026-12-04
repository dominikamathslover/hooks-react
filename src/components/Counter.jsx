import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const isCountZero = count === 0;

  function add() {
    setCount((prev) => prev + 1);
  }

  function subtract() {
    setCount((prev) => Math.max(0, prev - 1));
  }

  function reset() {
    setCount(0);
  }

  return (
    <main>
      <section>
        <p>Counter {count}</p>
        <div className="counter-btns-container">
          <button
            className="btn counter-btn"
            onClick={subtract}
            type="button"
            disabled={isCountZero}
          >
            less
          </button>
          <button
            className="btn counter-btn"
            onClick={reset}
            type="button"
            disabled={isCountZero}
          >
            reset
          </button>
          <button className="btn counter-btn" onClick={add} type="button">
            more
          </button>
        </div>
      </section>
    </main>
  );
}
