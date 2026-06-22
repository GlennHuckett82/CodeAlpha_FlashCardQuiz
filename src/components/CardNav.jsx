import './CardNav.css';

function CardNav({ currentIndex, total, onPrev, onNext }) {
  return (
    <div className="card-nav-wrapper">
      <div className="card-nav">
        <button
          className="nav-btn"
          onClick={onPrev}
          disabled={currentIndex === 0}
        >
          ← Previous
        </button>
        <button
          className="nav-btn"
          onClick={onNext}
          disabled={currentIndex === total - 1}
        >
          Next →
        </button>
      </div>
      <div className="card-number">
        {currentIndex + 1}
      </div>
    </div>
  );
}

export default CardNav;
