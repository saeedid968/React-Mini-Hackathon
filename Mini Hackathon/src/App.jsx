import './App.css'
import { Route, Routes, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { useAuthListener } from './hooks/useAuthListener'
import { useSelector } from 'react-redux'
import Dashboard from './Screens/Dashboard'
import ProtectedRoute from './Components/routes/ProtectedRoute'
import Login from './Screens/Login'
import Signup from './Screens/Signup'
import Footer from './Components/Footer/Footer'

function App() {
  useAuthListener();
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" replace />}
        />
        <Route
          path="/signup"
          element={!isAuthenticated ? <Signup /> : <Navigate to="/dashboard" replace />}
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
              <Footer/>
            </ProtectedRoute>
          }
        />
      </Routes>
      <ToastContainer position="bottom-right" autoClose={3000} theme="colored" />
    </>
  )
}

export default App