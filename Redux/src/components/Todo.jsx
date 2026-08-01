import React from "react";
import { removeTodo } from "../features/todo/todoSlice";
import { useDispatch, useSelector } from "react-redux";

const Todo = () => {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  function handledelete(id) {
    dispatch(removeTodo(id));
  }

  return (
    <div>
      <ul>
        {todos.map((todo) => {
          return (
            <li key={todo.id}>
              {todo.name}{" "}
              <button onClick={() => handledelete(todo.id)}>Delete</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Todo;
