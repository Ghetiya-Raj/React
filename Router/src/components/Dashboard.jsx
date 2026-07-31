import React from 'react'
import { Outlet, useLocation } from 'react-router'
import { Link,NavLink } from 'react-router'

const Dashboard = () => {

 const location = useLocation();
  return (
    <div>
      <h1>Dashboard</h1>
      <Link to='course'>Course</Link> |
      <Link to='report'>Report</Link>
      <p>{location.pathname}</p>
      <Outlet/>
    </div>
  )
}

export default Dashboard
