import { useEffect, useRef, useState } from 'react';
import { CalendarIcon, DotsIcon } from './Icons.jsx';
import { PRIORITY_LABELS, STATUS_LABELS } from '../constants.js';
import { formatDate, isOverdue } from '../lib/dates.js';
import { originFromElement } from '../lib/confetti.js';

export default function TaskItem({ task, onOpen, onStatusChange, onDelete }) {
  const [menu, setMenu] = useState(false);
  const menuRef = useRef(null);
  const overdue = isOverdue(task);

  useEffect(() => {
    if (!menu) return;
    const close = (e) => !menuRef.current?.contains(e.target) && setMenu(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [menu]);

  return (
    <li className={`task status-${task.status}`}>
      <label className={`status-pill s-${task.status}`} onClick={(e) => e.stopPropagation()}>
        <span className="status-ring" aria-hidden />
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value, originFromElement(e.target))}
          aria-label="שינוי סטטוס"
        >
          {Object.entries(STATUS_LABELS).map(([k, l]) => (
            <option key={k} value={k}>{l}</option>
          ))}
        </select>
      </label>

      <span className={`prio-pill p-${task.priority}`}>
        <span className="prio-mark">!</span>
        {PRIORITY_LABELS[task.priority]}
      </span>

      <button className="task-main" onClick={() => onOpen(task)}>
        <span className="task-title">{task.title}</span>
        {task.description && <span className="task-desc">{task.description}</span>}
      </button>

      <span className={`task-date ${overdue ? 'is-overdue' : ''} ${task.dueDate ? '' : 'is-empty'}`}>
        <CalendarIcon />
        <span className="date-text">{task.dueDate ? formatDate(task.dueDate) : 'ללא תאריך'}</span>
      </span>

      <div className="kebab" ref={menuRef}>
        <button className="icon-btn" aria-label="פעולות" onClick={() => setMenu((m) => !m)}>
          <DotsIcon />
        </button>
        {menu && (
          <div className="popover menu">
            <button onClick={() => { setMenu(false); onOpen(task); }}>עריכה</button>
            <button
              className="danger"
              onClick={() => {
                setMenu(false);
                if (confirm(`למחוק את "${task.title}"?`)) onDelete(task.id);
              }}
            >
              מחיקה
            </button>
          </div>
        )}
      </div>
    </li>
  );
}
