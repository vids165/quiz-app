function Result({
    score, totalQuestions, restartQuiz
}) {
    return (
        <div className="card">
            <h2>Quiz Finished!</h2>

            <h1>
                {score} / {totalQuestions}
            </h1>

            <button className="restart-btn" onClick={restartQuiz}>
                Restart Quiz
            </button>
        </div>
    );
}

export default Result;