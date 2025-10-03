// hooks working fine
import React from "react";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import Dashboard from "./components/Dashboard";
import { Navigate } from "react-router-dom";

const App = () => {
  return (
  
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    
  )
}

export default App