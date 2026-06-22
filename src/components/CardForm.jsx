import { useState, useEffect } from 'react';
import './CardForm.css';

function CardForm({ initialData, onSubmit, onCancel }) {
  const isEditMode = Boolean(initialData);
  const [question, setQuestion] = useState(initialData?.question ?? '');
  const [answer, setAnswer] = useState(initialData?.answer ?? '');

  useEffect(() => {
    setQuestion(initialData?.question ?? '');
    setAnswer(initialData?.answer ?? '');
  }, [initialData]);

  function handleSubmit(e) {
    e.preventDefault();
    const q = question.trim();
    const a = answer.trim();
    if (!q || !a) return;
    onSubmit(q, a);
    setQuestion('');
    setAnswer('');
  }

  return (
    <form className="card-form" onSubmit={handleSubmit}>
      <h2 className="form-heading">{isEditMode ? 'Edit Card' : 'Add New Card'}</h2>

      <div className="form-field">
        <label htmlFor="cf-question">Question</label>
        <textarea
          id="cf-question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          rows={3}
          placeholder="Enter the question…"
        />
      </div>

      <div className="form-field">
        <label htmlFor="cf-answer">Answer</label>
        <textarea
          id="cf-answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          rows={3}
          placeholder="Enter the answer…"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {isEditMode ? 'Save Changes' : 'Add Card'}
        </button>
        {onCancel && (
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default CardForm;
