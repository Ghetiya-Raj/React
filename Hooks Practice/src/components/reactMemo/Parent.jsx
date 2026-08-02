import React, { useState } from "react";
import Child from "./Child";

const Parent = () => {

  const [count, setCount] = useState(0);

  return (
    <div>

      <h2>React.memo Example</h2>

      <h3>{count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <Child />

    </div>
  );
};

export default Parent;