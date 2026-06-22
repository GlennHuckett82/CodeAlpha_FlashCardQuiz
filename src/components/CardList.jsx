import './CardList.css';

function CardList({ cards, onEdit, onDelete }) {
  if (cards.length === 0) {
    return (
      <div className="card-list">
        <p className="empty-state">No flashcards yet. Add one below!</p>
      </div>
    );
  }

  return (
    <div className="card-list">
      {cards.map((card) => (
        <div key={card.id} className="card-list-item">
          <div className="card-preview">{card.question}</div>
          <div className="card-list-actions">
            <button className="btn-edit" onClick={() => onEdit(card)}>
              Edit
            </button>
            <button className="btn-delete" onClick={() => onDelete(card.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CardList;
