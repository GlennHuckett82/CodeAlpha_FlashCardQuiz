import { useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import Flashcard from './components/Flashcard';
import CardNav from './components/CardNav';
import CardForm from './components/CardForm';
import CardList from './components/CardList';
import './App.css';

const DEFAULT_CARDS = [
  { id: 1, question: 'What is the capital of France?', answer: 'Paris' },
  { id: 2, question: 'What is the chemical symbol for water?', answer: 'H₂O' },
  { id: 3, question: 'How many continents are there on Earth?', answer: 'Seven' },
  { id: 4, question: 'Who wrote the play "Romeo and Juliet"?', answer: 'William Shakespeare' },
  { id: 5, question: 'What is the largest planet in our solar system?', answer: 'Jupiter' },
];

function App() {
  const [cards, setCards] = useLocalStorage('flashcards', DEFAULT_CARDS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [mode, setMode] = useState('quiz');
  const [editingCard, setEditingCard] = useState(null);

  function handleNext() {
    setCurrentIndex((i) => Math.min(i + 1, cards.length - 1));
    setIsFlipped(false);
  }

  function handlePrev() {
    setCurrentIndex((i) => Math.max(i - 1, 0));
    setIsFlipped(false);
  }

  function handleFlip() {
    setIsFlipped((f) => !f);
  }

  function handleAdd(q, a) {
    setCards((prev) => [...prev, { id: Date.now(), question: q, answer: a }]);
  }

  function handleEdit(card) {
    setEditingCard(card);
  }

  function handleSave(q, a) {
    setCards((prev) =>
      prev.map((c) =>
        c.id === editingCard.id ? { ...c, question: q, answer: a } : c
      )
    );
    setEditingCard(null);
  }

  function handleDelete(id) {
    const updated = cards.filter((c) => c.id !== id);
    setCards(updated);
    setCurrentIndex((i) => Math.min(i, Math.max(updated.length - 1, 0)));
  }

  function handleModeToggle() {
    setMode((m) => (m === 'quiz' ? 'manage' : 'quiz'));
    setEditingCard(null);
    setIsFlipped(false);
  }

  const currentCard = cards[currentIndex];

  return (
    <div className="app">
      <header className="app-header">
        <h1>Flashcard Quiz</h1>
        <button className="toggle-btn" onClick={handleModeToggle}>
          {mode === 'quiz' ? 'Manage Cards' : '← Back to Quiz'}
        </button>
      </header>

      <main>
        {mode === 'quiz' ? (
          cards.length > 0 ? (
            <>
              <Flashcard
                question={currentCard.question}
                answer={currentCard.answer}
                isFlipped={isFlipped}
                onFlip={handleFlip}
              />
              <CardNav
                currentIndex={currentIndex}
                total={cards.length}
                onPrev={handlePrev}
                onNext={handleNext}
              />
            </>
          ) : (
            <p className="empty-quiz">
              No cards yet! Go to <strong>Manage Cards</strong> to add some.
            </p>
          )
        ) : (
          <div className="manage-view">
            <CardList
              cards={cards}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
            <CardForm
              initialData={editingCard}
              onSubmit={editingCard ? handleSave : handleAdd}
              onCancel={editingCard ? () => setEditingCard(null) : undefined}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
