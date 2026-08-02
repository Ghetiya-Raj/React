import React, { useReducer } from "react";

const initialState = {
  name: "",
  email: "",
  password: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

const Form = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  function handleChange(e) {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log(state);

    dispatch({
      type: "RESET",
    });
  }

  return (
    <div style={{ width: "300px", margin: "30px auto" }}>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={state.name}
          onChange={handleChange}
        />

        <br />
        <br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={state.email}
          onChange={handleChange}
        />

        <br />
        <br />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={state.password}
          onChange={handleChange}
        />

        <br />
        <br />

        <button type="submit">Submit</button>

        <button
          type="button"
          onClick={() => dispatch({ type: "RESET" })}
          style={{ marginLeft: "10px" }}
        >
          Reset
        </button>
      </form>

      <hr />

      <h3>Preview</h3>

      <p>Name : {state.name}</p>
      <p>Email : {state.email}</p>
      <p>Password : {state.password}</p>
    </div>
  );
};

export default Form;
