import React from 'react'
import { useNavigate } from 'react-router'

const Home = () => {

    const navigate = useNavigate();
  return (
    <div>
      <h3>Home</h3>
      <button onClick={()=>navigate(+1)}>About</button>
    </div>
  )
}

export default Home
