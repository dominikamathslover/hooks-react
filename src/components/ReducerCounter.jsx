import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "add":
      return state + action.value;
    case "subtract":
      return Math.max(0, state - action.value);
    case "reset":
      return 0;
    default:
      return state;
  }
}

export default function ReducerCounter() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <main>
      <h2>Counter</h2>
      <p>{count}</p>
      <button
        className="btn"
        type="button"
        onClick={() => dispatch({ type: "add", value: 1 })}
      >
        +1
      </button>
      <button
        className="btn"
        type="button"
        onClick={() => dispatch({ type: "subtract", value: 1 })}
      >
        -1
      </button>
      <button
        className="btn"
        type="button"
        onClick={() => dispatch({ type: "add", value: 5 })}
      >
        +5
      </button>
      <button
        className="btn"
        type="button"
        onClick={() => dispatch({ type: "reset" })}
      >
        Reset
      </button>
    </main>
  );
}
