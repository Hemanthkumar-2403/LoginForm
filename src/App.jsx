import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './Pages/Login'
import { Route,Routes } from 'react-router-dom'
import Order from './Pages/order'
import DashBoard from './Pages/dashboard'
import Protected from './protectedroutes'
function App() {
  
 
  return (
    <>
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route element={<Protected/>}>
      <Route path="dashboard" element={<DashBoard/>}/>
      <Route path="order" element={<Order/>}/>

      </Route>
      <Route path="*" element={<h1>404 error</h1>}/>
    </Routes>
      
    </>
  )
}

export default App
