import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Register from "./components/Auth/Register";
import Login from "./components/Auth/Login";
import StartExam from "./components/Exam/StartExam";
import Result from "./components/Result/Result";
import CreateQuiz from "./components/CreateQuiz";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-quiz" element={<CreateQuiz />} />
        <Route path="/exam" element={
          <PrivateRoute>
            <StartExam />
          </PrivateRoute>
        } />
        <Route path="/result" element={
          <PrivateRoute>
            <Result />
          </PrivateRoute>
        } />
      </Routes>
    </Router>
  );
}
