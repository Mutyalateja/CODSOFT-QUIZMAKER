import React, { useEffect, useState } from "react";
import API from "../../utils/api";
import "./Result.css";

export default function Result() {
  const [examData, setExamData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    API.get("/exam/result")
      .then(res => {
        if (res.data && (res.data.score !== null || res.data.examDetails)) {
          setExamData(res.data);
        } else {
          setError("No exam results found");
        }
      })
      .catch(err => {
        console.error("Error fetching result:", err);
        setError("Failed to load results");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="result-page"><div className="result-container">Loading results...</div></div>;
  if (error) return <div className="result-page"><div className="result-container">{error}</div></div>;
  if (!examData) return <div className="result-page"><div className="result-container">No results available</div></div>;

  return (
    <div className="result-page">
      <div className="result-container">
        <h2>Exam Results</h2>
        <div className="result-summary">
          <p className="score">Final Score: {examData.score?.toFixed(2)}%</p>
          {examData.examDetails && (
            <>
              <p>Total Questions: {examData.examDetails.totalQuestions}</p>
              <p className="correct">Correct Answers: {examData.examDetails.correctAnswers}</p>
              <p className="wrong">Wrong Answers: {examData.examDetails.wrongAnswers}</p>
            </>
          )}
        </div>

        {examData.examDetails?.answers && (
          <div className="detailed-results">
            <h3>Question Analysis</h3>
            {examData.examDetails.answers.map((answer, index) => (
              <div key={answer.questionId} 
                   className={`question-result ${answer.isCorrect ? 'correct' : 'wrong'}`}>
                <p className="question"><strong>Q{index + 1}:</strong> {answer.question}</p>
                <p className="user-answer">Your Answer: {answer.userAnswer}</p>
                <p className="correct-answer">Correct Answer: {answer.correctAnswer}</p>
                <p className="status">
                  {answer.isCorrect ? 
                    '✅ Correct' : 
                    '❌ Incorrect'}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
