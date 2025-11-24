import React from "react";
import "./index.css"; 
import { Routes, Route, Navigate } from "react-router-dom";
import AuthForm from "./components/AuthForm";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/" element={<AuthForm />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>
        <Route path="/home" element={<Home/>}/>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
