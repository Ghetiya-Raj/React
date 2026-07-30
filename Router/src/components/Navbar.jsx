import React from 'react'
import { Link,NavLink } from 'react-router'

const Navbar = () => {
  return (
    <div>
      <NavLink to='/' style={({isActive})=>({
        color: isActive ? "red" : "black",
                    fontWeight: isActive ? "bold" : "normal",
                    textDecoration: "none",
                    marginRight: "15px",
      })}>Home</NavLink> |  
      <NavLink to='/about' style={({isActive})=>({
        color: isActive ? "red" : "black",
                    fontWeight: isActive ? "bold" : "normal",
                    textDecoration: "none",
                    marginRight: "15px",
      })}>About</NavLink> | 
      <NavLink to='/dashboard' style={({isActive})=>({
        color: isActive ? "red" : "black",
                    fontWeight: isActive ? "bold" : "normal",
                    textDecoration: "none",
                    marginRight: "15px",
      })}>DashBoard</NavLink> |
      <NavLink to='/student/999' style={({isActive})=>({
        color: isActive ? "red" : "black",
                    fontWeight: isActive ? "bold" : "normal",
                    textDecoration: "none",
                    marginRight: "15px",
      })}>Student</NavLink> |
    </div>
  )
}

export default Navbar
