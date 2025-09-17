import React from 'react'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import { BrowserRouter  as Router , Routes , Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import ProtectedRoute from './ProtectedRoute'

const App = () => {
  return (
    <Router>
      {/* <Toaster /> */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route 
          path='/dashboard' 
          element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } 
        />
      </Routes>
    </Router>
  )
}

export default App