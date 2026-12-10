import React, { useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AddFood from './pages/AddFood/AddFood'
import ListFood from './pages/ListFood/ListFood'
import Orders from './pages/Orders/Orders'
import Login from './pages/Login/Login'
import Sidebar from './components/Sidebar/Sidebar'
import Menubar from './components/Menubar/Menubar'
import { ToastContainer } from 'react-toastify'

// Only lets you in if a token exists, otherwise goes to the login page
const RequireAuth = ({ children }) => {
  return localStorage.getItem('token') ? children : <Navigate to="/login" replace />
}

const App = () => {
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const location = useLocation();

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible)
  }

  // The login page has no sidebar or top bar
  if (location.pathname === '/login') {
    return (
      <>
        <ToastContainer />
        <Routes>
          <Route path='/login' element={<Login />} />
        </Routes>
      </>
    )
  }

  return (
    <div className="d-flex" id="wrapper">

      <Sidebar sidebarVisible={sidebarVisible} />

      <div id="page-content-wrapper">

        <Menubar toggleSidebar={toggleSidebar} />
        <ToastContainer />

        <div className="container-fluid">
          <Routes>
            <Route path='/add' element={<RequireAuth><AddFood /></RequireAuth>} />
            <Route path='/list' element={<RequireAuth><ListFood /></RequireAuth>} />
            <Route path='/orders' element={<RequireAuth><Orders /></RequireAuth>} />
            <Route path='/' element={<RequireAuth><ListFood /></RequireAuth>} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App