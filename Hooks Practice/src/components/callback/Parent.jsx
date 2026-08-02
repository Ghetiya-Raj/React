import React, { useCallback, useState } from "react";
import Child from "./Child";

const Parent = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  const handleClick = useCallback(() => {
    console.log("Child Button Clicked");
  }, []);

  return (
    <div>
      <h2>useCallback Example</h2>

      <h3>Count : {count}</h3>

      <button onClick={() => setCount(count + 1)}>Increment</button>

      <br />
      <br />

      <input
        type="text"
        value={name}
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <Child handleClick={handleClick} />
    </div>
  );
};

export default Parent;
