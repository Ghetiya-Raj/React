import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlice';

const AddTodo = () => {
    const [name,setName] = useState("");
    const dispatch = useDispatch();

    function handleClick(){
        dispatch(addTodo(name));
    }


  return (
    <div>
      <input type="text" name="" id="" onChange={(e)=>setName(e.target.value)} />
      <button onClick={handleClick}>Add</button>
    </div>
  )
}

export default AddTodo
