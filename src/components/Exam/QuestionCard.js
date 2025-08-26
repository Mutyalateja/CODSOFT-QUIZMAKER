import React from "react";

export default function QuestionCard({ question, onAnswer, selected }) {
  return (
    <div className="question-card">
      <h3>{question.question}</h3>
      {question.options.map((opt, idx) => (
        <label key={idx}>
          <input
            type="radio"
            name={question._id}
            value={opt}
            checked={selected === opt}
            onChange={() => onAnswer(question._id, opt)}
          />
          {opt}
        </label>
      ))}
    </div>
  );
}
