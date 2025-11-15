import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";
import SignUp from "./components/SignUp";

function App() {
  return (
    <Routes>
      <Route path="/Dashboard" element={<Dashboard />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/" element={<Login />} />
      <Route path="/analytics" element={<Dashboard />} />
      <Route path="/messages" element={<Dashboard />} />
      <Route path="/users" element={<Dashboard />} />
      <Route path="/notifications" element={<Dashboard />} />
      <Route path="/profile" element={<Dashboard />} />
      <Route path="/settings" element={<Dashboard />} />
    </Routes>
  );
}

export default App;
