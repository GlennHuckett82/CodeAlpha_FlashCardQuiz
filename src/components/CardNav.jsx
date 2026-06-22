import './CardNav.css';

function CardNav({ currentIndex, total, onPrev, onNext }) {
  return (
    <div className="card-nav">
      <button
        className="nav-btn"
        onClick={onPrev}
        disabled={currentIndex === 0}
      >
        ← Previous
      </button>
      <span className="card-counter">
        Card {currentIndex + 1} of {total}
      </span>
      <button
        className="nav-btn"
        onClick={onNext}
        disabled={currentIndex === total - 1}
      >
        Next →
      </button>
    </div>
  );
}

export default CardNav;
