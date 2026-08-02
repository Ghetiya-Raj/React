import React, { useMemo, useState } from "react";

const UseMemoExample = () => {

  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(0);

  const square = useMemo(() => {

    console.log("Calculating...");

    return number * number;

  }, [number]);

  return (
    <div>

      <h2>useMemo Example</h2>

      <h3>Square : {square}</h3>

      <button onClick={() => setNumber(number + 1)}>
        Increase Number
      </button>

      <br /><br />

      <button onClick={() => setCount(count + 1)}>
        Count : {count}
      </button>

    </div>
  );
};

export default UseMemoExample;