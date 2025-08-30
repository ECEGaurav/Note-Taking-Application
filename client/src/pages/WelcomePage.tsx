

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './WelcomePage.css';

const api = axios.create({ baseURL: 'http://localhost:4000/api' });

export default function WelcomePage() {
  const [notes, setNotes] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) return;
    api
      .get('/notes', { headers: { Authorization: 'Bearer ' + token } })
      .then((r) => setNotes(r.data.notes))
      .catch(() => {});
  }, [token]);

  async function createNote() {
    if (!token) return;
    try {
      const r = await api.post(
        '/notes',
        { title, content: '' },
        { headers: { Authorization: 'Bearer ' + token } }
      );
      setNotes((prev) => [r.data.note, ...prev]);
      setTitle('');
    } catch (err: any) {
      alert(err.response?.data?.error || err.message);
    }
  }

  async function deleteNote(id: string) {
    if (!token) return;
    try {
      await api.delete('/notes/' + id, {
        headers: { Authorization: 'Bearer ' + token },
      });
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (err: any) {
      alert(err.response?.data?.error || err.message);
    }
  }

  return (
    <div className="welcome-page">
      <header className="welcome-header">
        <h1>Welcome 🎉</h1>
        <p>Create and manage your notes easily</p>
      </header>

      <section className="note-input-bar">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter note title..."
          className="note-input"
        />
        <button onClick={createNote} className="add-btn">
          + Add
        </button>
      </section>

      <section className="notes-section">
        {notes.length === 0 && (
          <div className="empty">No notes yet. Create your first one!</div>
        )}
        {notes.map((n) => (
          <div key={n._id} className="note-item">
            <span className="note-text">{n.title}</span>
            <button
              onClick={() => deleteNote(n._id)}
              className="delete-btn"
            >
              ✕
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}
