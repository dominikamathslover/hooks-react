import { useState } from "react";

export default function Greeting() {
  const [name, setName] = useState("");

  function clear() {
    setName("");
  }

  return (
    <main>
      <div className="greeting-input-container">
        <label htmlFor="name-input">Enter your name</label>
        <input
          className="input-text"
          type="text"
          placeholder="Anna"
          id="name-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button className="btn btn-greeting" onClick={clear} type="button">
          Clear
        </button>
      </div>
      <h2>Hello, {name || "stranger"}!</h2>
      <h3>Letter count {name.length}</h3>
    </main>
  );
}
