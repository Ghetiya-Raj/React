import { useState } from 'react'
import './App.css'
import {createBrowserRouter,RouterProvider} from "react-router"
//import { BrowserRouter,Routes,Route } from 'react-router-dom'

// // import Home from './components/Home'
// // import About from './components/About'
// // import Dashboard from './components/Dashboard'
// // import Course from './components/Course'
// // import Report from './components/Report'
// // import NotFound from './components/NotFound'
// // import Student from './components/Student'
import RoutesProvide from './Routes/Routes'
import Navbar from './components/Navbar'

// // const router = createBrowserRouter([
// //   {
// //     path:'/',
// //     element:<Home/>
// //   },
// //   {
// //     path:'/about',
// //     element:<About/>
// //   },
// //   {
// //     path:'/dashboard',
// //     element:<Dashboard/>,
// //     children:([
// //       {
// //         path:'course',
// //         element:<Course/>
// //       },
// //       {
// //         path:'report',
// //         element:<Report/>
// //       },
// //     ])
// //   },
// //   {
// //     path:'/student/:id',
// //     element:<Student/>
// //   },
// //    {
// //         path:'*',
// //         element:<NotFound/>
// //    }
// // ])
 
// function App() {
//   return (
//     <>
//       <Routes/>
//     </>
//   )
// }

function App() {
  return(
    <>
      {/* <Routes>
        <Route path='/' element={<Home/>}/>
      </Routes> */}
      <Navbar/>
      <RoutesProvide/>
    </>
  )
}

export default App
