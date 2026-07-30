import React from 'react'
import {createBrowserRouter,RouterProvider} from "react-router"
import Home from '../components/Home'
import About from '../components/About'
import Dashboard from '../components/Dashboard'
import Course from '../components/Course'
import Report from '../components/Report'
import NotFound from '../components/NotFound'
import Student from '../components/Student'
import { BrowserRouter,Routes,Route } from 'react-router-dom'

// const router = createBrowserRouter([
//   {
//     path:'/',
//     element:<Home/>
//   },
//   {
//     path:'/about',
//     element:<About/>
//   },
//   {
//     path:'/dashboard',
//     element:<Dashboard/>,
//     children:([
//       {
//         path:'course',
//         element:<Course/>
//       },
//       {
//         path:'report',
//         element:<Report/>
//       },
//     ])
//   },
//   {
//     path:'/student/:id',
//     element:<Student/>
//   },
//    {
//         path:'*',
//         element:<NotFound/>
//    }
// ])

// const Routes = () => {
//   return (
//     <div>
//       <RouterProvider router={router}></RouterProvider>
//     </div>
//   )
// }

// export default Routes


const RoutesProvide = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/dashboard' element={<Dashboard/>}>
            <Route path='course' element={<Course/>}/>
            <Route path='report' element={<Report/>}/>
        </Route>
        <Route path='student/:id' element={<Student/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
    </div>
  )
}

export default RoutesProvide
