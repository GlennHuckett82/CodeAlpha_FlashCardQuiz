import './Flashcard.css';

function Flashcard({ question, answer, isFlipped, onFlip }) {
  return (
    <div className="card-container">
      <div className={`card-inner${isFlipped ? ' flipped' : ''}`}>
        <div className="card-face card-front">
          <p className="card-text">{question}</p>
          <button className="flip-btn" onClick={onFlip}>
            Show Answer
          </button>
        </div>
        <div className="card-face card-back">
          <p className="card-text">{answer}</p>
          <button className="flip-btn" onClick={onFlip}>
            Hide Answer
          </button>
        </div>
      </div>
    </div>
  );
}

export default Flashcard;
