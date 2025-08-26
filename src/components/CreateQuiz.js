import React, { useState } from "react";
import "./CreateQuiz.css";

const CreateQuiz = () => {
  const [questions, setQuestions] = useState([
    { question: "", options: ["", "", "", ""], answer: "" },
  ]);

  const handleQuestionChange = (index, value) => {
    const updated = [...questions];
    updated[index].question = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    setQuestions(updated);
  };

  const handleAnswerChange = (index, value) => {
    const updated = [...questions];
    updated[index].answer = value;
    setQuestions(updated);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { question: "", options: ["", "", "", ""], answer: "" },
    ]);
  };

  const handleSave = () => {
    console.log("Quiz Saved ✅", questions);
    alert("Quiz Saved Successfully!");

    // Clear quiz after 1 second
    setTimeout(() => {
      setQuestions([{ question: "", options: ["", "", "", ""], answer: "" }]);
    }, 1000);
  };

  return (
    <div className="quiz-wrapper">
      <div className="quiz-container">
        <h1 className="quiz-title">📝 Create Your Quiz</h1>
        <div className="quiz-form">
          {questions.map((q, qIndex) => (
            <div key={qIndex} className="question-card">
              <input
                type="text"
                className="question-input"
                placeholder={`Enter Question ${qIndex + 1}`}
                value={q.question}
                onChange={(e) =>
                  handleQuestionChange(qIndex, e.target.value)
                }
              />
              <div className="options-grid">
                {q.options.map((opt, oIndex) => (
                  <input
                    key={oIndex}
                    type="text"
                    className="option-input"
                    placeholder={`Option ${oIndex + 1}`}
                    value={opt}
                    onChange={(e) =>
                      handleOptionChange(qIndex, oIndex, e.target.value)
                    }
                  />
                ))}
              </div>
              <input
                type="text"
                className="answer-input"
                placeholder="Correct Answer"
                value={q.answer}
                onChange={(e) =>
                  handleAnswerChange(qIndex, e.target.value)
                }
              />
            </div>
          ))}
        </div>
        <div className="button-row">
          <button className="btn add-btn" onClick={addQuestion}>
            ➕ Add Question
          </button>
          <button className="btn save-btn" onClick={handleSave}>
            💾 Save Quiz
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateQuiz;
