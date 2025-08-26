import React, { useEffect, useState } from "react";
import API from "../../utils/api";
import QuestionCard from "./QuestionCard";
import "./Exam.css";

export default function StartExam() {
  const EXAM_DURATION = 600; // 10 minutes
  const [stackChoice, setStackChoice] = useState("");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timer, setTimer] = useState(EXAM_DURATION);
  const [examStarted, setExamStarted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Start exam and fetch questions based on stack choice
  const startExam = async () => {
    if (!stackChoice) {
      alert("Please select a technology stack first");
      return;
    }
    try {
      const res = await API.get(`/exam/questions/${stackChoice}`);
      if (res.data && Array.isArray(res.data) && res.data.length > 0) {
        setQuestions(res.data);
        setExamStarted(true);
        setTimer(EXAM_DURATION); // Reset timer when exam starts
      } else {
        alert("No questions available for this stack. Please try again later.");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Error fetching questions. Please try again.");
    }
  };

  // Timer countdown only after exam starts
  useEffect(() => {
    if (!examStarted) return;
    const countdown = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(countdown);
          autoSubmitExam(); // Auto submit when time is up
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(countdown);
    // eslint-disable-next-line
  }, [examStarted]);

  // Store selected answer
  const handleAnswer = (qid, ans) => setAnswers({ ...answers, [qid]: ans });

  // Manual submit
  const handleSubmit = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await API.post("/exam/submit", { answers, stackChoice });
      if (res.data && res.data.success) {
        window.location.href = "/result";
      } else {
        alert("Error saving results. Please try again.");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Error submitting exam");
    } finally {
      setSubmitting(false);
    }
  };

  // Auto submit on timer end
  const autoSubmitExam = async () => {
    try {
      await API.post("/exam/submit", { answers, stackChoice });
      window.location.href = "/result";
    } catch (err) {
      console.error("Auto submit failed:", err);
      window.location.href = "/result"; // still go to result page
    }
  };

  if (!examStarted) {
    return (
      <div className="exam-container">
        <h2>Select Technology Stack</h2>
        <select value={stackChoice} onChange={(e) => setStackChoice(e.target.value)} className="stack-select">
          <option value="">-- Select Stack --</option>
          <option value="MERN">MERN Stack (React.js + Node.js + MongoDB)</option>
          <option value="PYTHON">Python Stack (React.js + Python + PostgreSQL/MySQL)</option>
        </select>
        <br /><br />
        <button onClick={startExam} className="start-button">Start Exam</button>
      </div>
    );
  }

  if (!questions.length) return <h3>Loading Questions...</h3>;

  return (
    <div className="exam-container">
      <h2>Exam ({stackChoice} Stack)</h2>
      <p>Time left: {Math.floor(timer / 60)}:{("0" + (timer % 60)).slice(-2)}</p>

      <QuestionCard
        question={questions[current]}
        onAnswer={handleAnswer}
        selected={answers[questions[current]._id]}
      />

      <div className="nav-buttons">
        <button disabled={current === 0} onClick={() => setCurrent(current - 1)}>Previous</button>
        <button disabled={current === questions.length - 1} onClick={() => setCurrent(current + 1)}>Next</button>
        <button onClick={handleSubmit} disabled={submitting}>
          {submitting ? "Submitting..." : "Submit"}
        </button>
      </div>
    </div>
  );
}
