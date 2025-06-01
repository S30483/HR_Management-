// import React from "react";
// import UnControlledFBC from "./formassign/UnControlledFBC";
// import ControlledFBC from "./formassign/ControlledFBC";
// import FormsHw from "./formassign/FormsHw";
// import Navbar from "./routing/Navbar";

// class App extends React.Component{
//      render(){
//         return(
//             <div>
//                  {/* <UnControlledFBC/>   */}
//                  {/* <ControlledFBC/> */}
//                  {/* <FormsHw/> */}
//                  {/* <Navbar/> */}
//             </div>
//         )
//      }

//Rounting

// import React from "react"
// import Navbar from "./routing/Navbar"
// import {BrowserRouter , Routes , Route } from "react-router-dom"

// const App = () => {
//   return (
//     <div>
//       <BrowserRouter>
//       <Navbar/>
//       <Routes>
       
//       </Routes>
//       </BrowserRouter>
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import {BrowserRouter , Routes , Route} from "react-router-dom"
// import Home from './crudoperation/Home'
// import Create from './crudoperation/Create'
// import Update from './crudoperation/Update'
// import Read from './crudoperation/Read'

// const App = () => {
//   return (
//     <div>
//       <BrowserRouter>
//       <Routes>
//         <Route path='/' element={<Home/>}/>
//         <Route path='/create' element={<Create/>}/>
//         <Route path='/update/:userid' element={<Update/>}/>
//         <Route path='/read/:userid' element={<Read/>}/>
//       </Routes>
//       </BrowserRouter>
//     </div>
//   )
// }

// export default App


import React from 'react';
import './App.css';
import { BrowserRouter as Router , Routes , Route } from 'react-router-dom';
import HomePage from './HRMS/Pages/HomePage';
import Login from './HRMS/Pages/Login';
import Registration from './HRMS/Pages/Registration';


const App = () => {
  return (
  
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Registration />} />
      </Routes>
    

  )
}

export default App;





