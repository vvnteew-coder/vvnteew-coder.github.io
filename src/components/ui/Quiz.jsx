import { useState, useCallback } from 'react';
import './Quiz.css';

export function Quiz({ questions, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentIndex];
  const selectedAnswer = answers[currentQuestion.id];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  const handleAnswer = useCallback((optionId) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: optionId }));
    setShowFeedback(true);
  }, [currentQuestion.id]);

  const handleNext = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setShowFeedback(false);
    } else {
      // Calcular puntuación final
      const correctCount = questions.filter(q => answers[q.id] === q.correctAnswer).length;
      setScore(correctCount);
      setCompleted(true);
      onComplete?.(correctCount, questions.length);
    }
  }, [currentIndex, questions, answers, onComplete]);

  const handleRestart = useCallback(() => {
    setCurrentIndex(0);
    setAnswers({});
    setShowFeedback(false);
    setCompleted(false);
    setScore(0);
  }, []);

  if (completed) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="quiz quiz--completed" role="region" aria-label="Resultado del cuestionario">
        <div className="quiz__result">
          <div className="quiz__score-circle" style={{ '--score': `${percentage}%` }} aria-label={`Puntuación: ${percentage}%`}>
            <span className="quiz__score-value">{percentage}%</span>
          </div>
          <h3 className="quiz__result-title">
            {percentage >= 70 ? '¡Bien hecho!' : 'Sigue aprendiendo'}
          </h3>
          <p className="quiz__result-text">
            Has acertado <strong>{score} de {questions.length}</strong> preguntas.
            {percentage >= 70
              ? ' Tienes un buen entendimiento de los temas tratados en la revista.'
              : ' Te recomendamos revisar los artículos y el glosario para afianzar los conceptos.'}
          </p>
          <button
            className="btn btn--primary quiz__restart-btn"
            onClick={handleRestart}
          >
            Volver a intentarlo
          </button>
        </div>
      </div>
    );
  }

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="quiz" role="region" aria-label={`Pregunta ${currentIndex + 1} de ${questions.length}`}>
      <div className="quiz__progress" role="progressbar" aria-valuenow={currentIndex + 1} aria-valuemin={1} aria-valuemax={questions.length} aria-label="Progreso del cuestionario">
        <div className="quiz__progress-bar" style={{ width: `${progress}%` }} />
        <span className="quiz__progress-text">Pregunta {currentIndex + 1} de {questions.length}</span>
      </div>

      <div className="quiz__question-card">
        <h3 className="quiz__question">{currentQuestion.question}</h3>

        <fieldset className="quiz__options" aria-describedby={showFeedback ? `feedback-${currentQuestion.id}` : undefined}>
          {currentQuestion.options.map((option) => (
            <label
              key={option.id}
              className={`quiz__option ${showFeedback && (option.id === currentQuestion.correctAnswer ? 'quiz__option--correct' : option.id === selectedAnswer && !isCorrect ? 'quiz__option--incorrect' : '')}`}
            >
              <input
                type="radio"
                name={`quiz-${currentQuestion.id}`}
                value={option.id}
                checked={selectedAnswer === option.id}
                onChange={() => handleAnswer(option.id)}
                disabled={showFeedback}
                className="quiz__input"
                aria-label={option.text}
              />
              <span className="quiz__option-text">{option.text}</span>
              {showFeedback && option.id === currentQuestion.correctAnswer && (
                <span className="quiz__option-badge quiz__option-badge--correct" aria-hidden="true">✓</span>
              )}
              {showFeedback && option.id === selectedAnswer && !isCorrect && (
                <span className="quiz__option-badge quiz__option-badge--incorrect" aria-hidden="true">✗</span>
              )}
            </label>
          ))}
        </fieldset>

        {showFeedback && (
          <div
            id={`feedback-${currentQuestion.id}`}
            className={`quiz__feedback ${isCorrect ? 'quiz__feedback--correct' : 'quiz__feedback--incorrect'}`}
            role="alert"
            aria-live="polite"
          >
            <div className="quiz__feedback-icon" aria-hidden="true">
              {isCorrect ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
              )}
            </div>
            <div className="quiz__feedback-content">
              <strong>{isCorrect ? '¡Correcto!' : 'Incorrecto'}</strong>
              <p>{currentQuestion.explanation}</p>
            </div>
          </div>
        )}

        <div className="quiz__actions">
          {showFeedback ? (
            <button
              className="btn btn--primary"
              onClick={handleNext}
              disabled={currentIndex === questions.length - 1 && !completed}
            >
              {currentIndex === questions.length - 1 ? 'Ver resultados' : 'Siguiente pregunta'}
            </button>
          ) : (
            <button
              className="btn btn--primary"
              onClick={() => handleAnswer('')}
              disabled={!selectedAnswer}
            >
              Confirmar respuesta
            </button>
          )}
        </div>
      </div>
    </div>
  );
}