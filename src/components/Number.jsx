import { useMemo, useState } from "react";

export default function Number() {
  const [number, setNumber] = useState(172);
  const [visible, setVisible] = useState(false);

  const list = useMemo(() => {
    const list5000 = Array.from({ length: 5000 }, (item, index) => index + 1);
    return list5000.filter((item) =>
      item.toString().includes(number.toString()),
    );
  }, [number]);

  function foundSimilar() {
    return list.map((item, index) => <li key={index}>{item}</li>);
  }

  function addOne() {
    setNumber((prev) => prev + 1);
  }

  function show() {
    setVisible((prev) => !prev);
  }

  return (
    <main>
      <h2>{number}</h2>
      <button className="btn" onClick={addOne}>
        +1
      </button>
      <button className="btn" onClick={show}>
        {!visible ? "Find" : "Hide"}
      </button>
      {visible && (
        <>
          <p>{foundSimilar()}</p>
          <p>Found {list.length} times</p>
        </>
      )}
    </main>
  );
}
