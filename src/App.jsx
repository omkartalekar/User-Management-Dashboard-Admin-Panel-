import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userEmail');
    setIsLoggedIn(false);
  };

  const userEmail = localStorage.getItem('userEmail');

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={
            isLoggedIn ? 
              <Navigate to="/dashboard" replace /> : 
              <Login onLogin={handleLogin} />
          } 
        />
        <Route 
          path="/dashboard" 
          element={
            isLoggedIn ? 
              <Dashboard onLogout={handleLogout} userEmail={userEmail} /> : 
              <Navigate to="/login" replace />
          } 
        />
        <Route 
          path="/users" 
          element={
            isLoggedIn ? 
              <Dashboard onLogout={handleLogout} userEmail={userEmail} initialPage="users" /> : 
              <Navigate to="/login" replace />
          } 
        />
        <Route 
          path="/reports" 
          element={
            isLoggedIn ? 
              <Dashboard onLogout={handleLogout} userEmail={userEmail} initialPage="reports" /> : 
              <Navigate to="/login" replace />
          } 
        />
        <Route 
          path="/settings" 
          element={
            isLoggedIn ? 
              <Dashboard onLogout={handleLogout} userEmail={userEmail} initialPage="settings" /> : 
              <Navigate to="/login" replace />
          } 
        />
        <Route 
          path="/" 
          element={
            isLoggedIn ? 
              <Navigate to="/dashboard" replace /> : 
              <Navigate to="/login" replace />
          } 
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
