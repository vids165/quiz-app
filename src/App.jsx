import { useState } from "react";

import quizData  from "./data/quizData";

import QuestionCard from "./components/QuestionCard";
import Result from "./components/Result";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [score, setScore] = useState(0);

  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (selectedAnswer) => {
    const correctAnswer = quizData[currentQuestion].answer;

    if (
      selectedAnswer === correctAnswer
    ) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;

    if (
      nextQuestion < quizData.length
    ) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="container">
      <h1>Quiz App</h1>

      {showResult ? (
          <Result score={score}
                  totalQuestions={quizData.length}
                  restartQuiz={restartQuiz}
          />
        ) : (
          <QuestionCard question={quizData[currentQuestion].question}
                        options={quizData[currentQuestion].options}
                        handleAnswer={handleAnswer}
          />
        )}
    </div>
  );
}

export default App;