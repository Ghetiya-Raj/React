import React, { memo } from "react";

const Child = () => {

  console.log("Child Rendered");

  return (
    <h3>I am Child Component</h3>
  );
};

export default memo(Child);