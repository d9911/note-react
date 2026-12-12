import React, { useState } from 'react';
import './postForm.css';

// Одна форма для новой заметки и для редактирования
function PostForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial || { title: '', body: '' }); // то что прокинеттся на сервер
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();// отменяет дефолтное поведение браузера
    setError('');
    setBusy(true);
    try {
      await onSubmit({ title: form.title, body: form.body });
      if (!initial) setForm({ title: '', body: '' });// очищяет state
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <h2>{initial ? 'Edit note' : 'New note'}</h2>
      <input type="text" value={form.title} name="title" onChange={handleChange} placeholder="Title" aria-label="Title" maxLength={255} required />
      <textarea value={form.body} name="body" onChange={handleChange} placeholder="What is on your mind?" aria-label="Text" rows={6} maxLength={10000} required />
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" className="primary" disabled={busy}>{initial ? 'Save changes' : 'Add note'}</button>
      {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}

export default PostForm;
