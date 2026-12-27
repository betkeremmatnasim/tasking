import { useEffect, useRef, useState } from 'react';
import { CONTEXT_LABELS, PRIORITY_LABELS, STATUS_LABELS } from '../constants.js';

const EMPTY = { title: '', description: '', priority: 'medium', status: 'todo', dueDate: '' };

export default function TaskModal({ task, defaultContext, onSave, onDelete, onClose }) {
  const isEdit = Boolean(task);
  const [form, setForm] = useState(() =>
    task
      ? { ...task, dueDate: task.dueDate || '' }
      : { ...EMPTY, context: defaultContext }
  );
  const [error, setError] = useState('');
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    if (!title) {
      setError('צריך כותרת למשימה');
      titleRef.current?.focus();
      return;
    }
    onSave({
      title,
      description: form.description.trim(),
      context: form.context,
      priority: form.priority,
      status: form.status,
      dueDate: form.dueDate || null,
    });
  };

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-tape" aria-hidden />
        <h2 id="modal-title">{isEdit ? 'עריכת משימה' : 'משימה חדשה'}</h2>

        <label className="field">
          <span>כותרת *</span>
          <input ref={titleRef} value={form.title} onChange={set('title')} maxLength={120} placeholder="מה צריך לעשות?" />
          {error && <em className="field-error">{error}</em>}
        </label>

        <label className="field">
          <span>תיאור</span>
          <textarea rows={3} value={form.description} onChange={set('description')} placeholder="פרטים נוספים (לא חובה)" />
        </label>

        <div className="field-row">
          <label className="field">
            <span>הקשר</span>
            <select value={form.context} onChange={set('context')}>
              {Object.entries(CONTEXT_LABELS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
            </select>
          </label>
          <label className="field">
            <span>עדיפות</span>
            <select value={form.priority} onChange={set('priority')}>
              {Object.entries(PRIORITY_LABELS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
            </select>
          </label>
        </div>

        <div className="field-row">
          <label className="field">
            <span>סטטוס</span>
            <select value={form.status} onChange={set('status')}>
              {Object.entries(STATUS_LABELS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
            </select>
          </label>
          <label className="field">
            <span>תאריך יעד</span>
            <input type="date" value={form.dueDate} onChange={set('dueDate')} />
          </label>
        </div>

        <div className="modal-actions">
          <button type="submit" className="btn btn-primary">שמירה</button>
          <button type="button" className="btn btn-ghost" onClick={onClose}>ביטול</button>
          {isEdit && (
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => confirm(`למחוק את "${task.title}"?`) && onDelete(task.id)}
            >
              מחיקה
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
