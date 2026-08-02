import React, { memo } from "react";

const Child = ({ handleClick }) => {
  console.log("Child Rendered");

  return <button onClick={handleClick}>Child Button</button>;
};

export default memo(Child);
